import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type {
  CycleSummary,
  DayLog,
  QuizHistoryEntry,
} from '../types/cycle';
import {
  formatDateRange,
  MONTH_NAMES,
  pad2,
} from '../utils/cycleMath';
import { DailyLogCard } from './DailyLogCard';
import { PcosQuizCard } from './PcosQuizCard';
import { WellnessArticlesSection } from './WellnessArticlesSection';

interface CalendarViewProps {
  currentYear: number;
  currentMonth: number;
  selectedDateKey: string;
  logs: Record<string, DayLog>;
  summary: CycleSummary;
  onSelectDate: (dateKey: string) => void;
  onPrevMonth: () => void;
  onNextMonth: () => void;
  onUpdateLog: (dateKey: string, nextLog: DayLog) => void;
  onQuizCompleted: (entry: QuizHistoryEntry) => void;
  onBrowseArticles?: () => void;
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const CalendarView: React.FC<CalendarViewProps> = ({
  currentYear,
  currentMonth,
  selectedDateKey,
  logs,
  summary,
  onSelectDate,
  onPrevMonth,
  onNextMonth,
  onUpdateLog,
  onQuizCompleted,
  onBrowseArticles,
}) => {
  const firstDayOfWeek = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  const selectedLog: DayLog = logs[selectedDateKey] || {
    date: selectedDateKey,
    flow: 'none',
    discharge: null,
    symptoms: [],
  };

  const makeKey = (day: number) =>
    `${currentYear}-${pad2(currentMonth + 1)}-${pad2(day)}`;

  return (
    <div className="flex flex-col gap-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Center Column (7 cols): Prediction Card + Interactive Calendar */}
      <section className="lg:col-span-7 flex flex-col gap-6">
        {/* Next Month Prediction Card */}
        <article className="rounded-[24px] bg-surface-container-lowest border border-outline-variant p-6 flex flex-col gap-4">
          <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex flex-col gap-1">
              <span className="font-label text-[12px] font-bold tracking-[0.3px] text-primary">
                Next month prediction
              </span>
              <h2 className="font-title font-bold text-[20px] leading-7 text-on-surface text-balance">
                Next period:{' '}
                {formatDateRange(summary.nextPeriodStart, summary.nextPeriodEnd)}
              </h2>
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-blood-red-container text-on-blood-red-container px-4 py-1 shrink-0 self-start sm:self-auto">
              <span
                className="w-2 h-2 rounded-full bg-blood-red"
                aria-hidden="true"
              />
              <span className="font-mono text-[13px] font-medium tabular-nums">
                {summary.daysUntilNextPeriod === 0
                  ? 'Expected today'
                  : `${summary.daysUntilNextPeriod} ${
                      summary.daysUntilNextPeriod === 1 ? 'day' : 'days'
                    } away`}
              </span>
            </div>
          </header>

          {/* Cycle Timeline Bar */}
          <div className="flex flex-col gap-2">
            <div className="w-full h-3 rounded-full bg-surface-container overflow-hidden grid grid-cols-12 gap-0.5">
              <div
                className="col-span-2 bg-blood-red rounded-l-full"
                title={`Last period (${formatDateRange(
                  summary.lastPeriodStart,
                  summary.lastPeriodEnd
                )})`}
              />
              <div
                className="col-span-3 bg-surface-variant"
                title="Follicular phase"
              />
              <div
                className="col-span-3 bg-secondary-container"
                title={`Fertile window (${formatDateRange(
                  summary.fertileStart,
                  summary.fertileEnd
                )})`}
              />
              <div
                className="col-span-3 bg-surface-container-high"
                title="Luteal phase"
              />
              <div
                className="col-span-1 bg-blood-red opacity-60 rounded-r-full"
                title={`Predicted next period (${formatDateRange(
                  summary.nextPeriodStart,
                  summary.nextPeriodEnd
                )})`}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-on-surface-variant">
              <div className="flex flex-col">
                <span className="font-label text-[12px] font-bold tracking-[0.3px] text-on-surface-variant">
                  Last period
                </span>
                <span className="font-mono text-[13px] font-medium text-on-surface tabular-nums">
                  {formatDateRange(summary.lastPeriodStart, summary.lastPeriodEnd)}
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-label text-[12px] font-bold tracking-[0.3px] text-on-surface-variant">
                  Fertile window
                </span>
                <span className="font-mono text-[13px] font-medium text-on-surface tabular-nums">
                  {formatDateRange(summary.fertileStart, summary.fertileEnd)}
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-label text-[12px] font-bold tracking-[0.3px] text-on-surface-variant">
                  Cycle length
                </span>
                <span className="font-mono text-[13px] font-medium text-on-surface tabular-nums">
                  {summary.averageCycleLength} days avg
                </span>
              </div>
            </div>
          </div>
        </article>

        {/* Interactive Monthly Calendar Card */}
        <article className="rounded-[24px] bg-surface-container-lowest border border-outline-variant p-6 flex flex-col gap-4">
          <header className="flex items-center justify-between gap-4">
            <div className="flex flex-col gap-1">
              <h2
                id="calendar-month-title"
                className="font-headline font-semibold text-[26px] leading-8 text-on-surface"
              >
                {MONTH_NAMES[currentMonth]} {currentYear}
              </h2>
              <p className="font-body text-[14px] text-on-surface-variant">
                Tap a date to log flow, discharge, or symptoms
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                aria-label="Previous month"
                onClick={onPrevMonth}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface transition-colors duration-150 hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-primary"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next month"
                onClick={onNextMonth}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface transition-colors duration-150 hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-primary"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </header>

          {/* Weekday Headers */}
          <div className="grid grid-cols-7 gap-1 text-center pt-1">
            {WEEKDAYS.map((day) => (
              <span
                key={day}
                className="font-label text-[12px] font-bold tracking-[0.3px] text-on-surface-variant py-1"
              >
                {day}
              </span>
            ))}
          </div>

          {/* Calendar Days Grid */}
          <div
            className="grid grid-cols-7 gap-1"
            role="grid"
            aria-label="Monthly cycle calendar"
          >
            {Array.from({ length: firstDayOfWeek }).map((_, idx) => (
              <div key={`empty-${idx}`} className="h-12" />
            ))}

            {Array.from({ length: daysInMonth }).map((_, idx) => {
              const d = idx + 1;
              const key = makeKey(d);
              const log = logs[key];
              const isPeriod = Boolean(log && log.flow && log.flow !== 'none');
              const isPredicted =
                !isPeriod && summary.predictedPeriodDaysSet.has(key);
              const isFertile =
                !isPeriod && !isPredicted && summary.fertileDaysSet.has(key);
              const isToday = key === summary.todayKey;
              const isSelected = key === selectedDateKey;
              const hasSymptomOrDischarge = Boolean(
                log && (log.discharge || (log.symptoms && log.symptoms.length > 0))
              );

              let cellStyle =
                'bg-surface-container-lowest hover:bg-surface-container-low text-on-surface border border-transparent';
              if (isPeriod) {
                cellStyle =
                  'bg-blood-red-container text-on-blood-red-container border border-transparent';
              } else if (isPredicted) {
                cellStyle =
                  'bg-surface-container-low text-on-surface border border-dashed border-blood-red';
              } else if (isFertile) {
                cellStyle =
                  'bg-secondary-container text-on-secondary-container border border-transparent';
              }

              if (isSelected) {
                cellStyle += ' ring-2 ring-primary';
              } else if (isToday) {
                cellStyle += ' ring-1 ring-primary';
              }

              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => onSelectDate(key)}
                  aria-label={`${MONTH_NAMES[currentMonth]} ${d}, ${currentYear}${
                    isPeriod
                      ? ', logged period'
                      : isPredicted
                      ? ', predicted period'
                      : isFertile
                      ? ', fertile window'
                      : ''
                  }`}
                  aria-pressed={isSelected}
                  className={`relative h-12 rounded-[12px] flex flex-col items-center justify-center gap-0.5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-primary ${cellStyle}`}
                >
                  <span className="font-mono text-[13px] font-medium tabular-nums">
                    {d}
                  </span>
                  {isPeriod ? (
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-blood-red"
                      aria-hidden="true"
                    />
                  ) : hasSymptomOrDischarge ? (
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-primary"
                      aria-hidden="true"
                    />
                  ) : null}
                </button>
              );
            })}
          </div>

          {/* Calendar Legend */}
          <footer className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 border-t border-outline-variant">
            <div className="flex items-center gap-1.5">
              <span
                className="w-2.5 h-2.5 rounded-full bg-blood-red"
                aria-hidden="true"
              />
              <span className="font-label text-[12px] font-bold tracking-[0.3px] text-on-surface-variant">
                Logged period
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span
                className="w-3 h-3 rounded-full border border-dashed border-blood-red bg-blood-red-container"
                aria-hidden="true"
              />
              <span className="font-label text-[12px] font-bold tracking-[0.3px] text-on-surface-variant">
                Predicted period
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span
                className="w-3 h-3 rounded-full bg-secondary-container"
                aria-hidden="true"
              />
              <span className="font-label text-[12px] font-bold tracking-[0.3px] text-on-surface-variant">
                Fertile window
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span
                className="w-3 h-3 rounded-full border-2 border-primary"
                aria-hidden="true"
              />
              <span className="font-label text-[12px] font-bold tracking-[0.3px] text-on-surface-variant">
                Today / Selected
              </span>
            </div>
          </footer>
        </article>
      </section>

      {/* Right Column (5 cols): Guided PCOS/PCOD Quiz + Selected Day Log */}
      <aside className="lg:col-span-5 flex flex-col gap-6">
        <PcosQuizCard onQuizCompleted={onQuizCompleted} />
        <DailyLogCard
          selectedDateKey={selectedDateKey}
          log={selectedLog}
          onUpdateLog={onUpdateLog}
        />
      </aside>
      </div>

      {/* Categorized Women's Health & Wellness Articles on Dashboard */}
      <div className="pt-2 border-t border-outline-variant">
        <WellnessArticlesSection compact onBrowseAll={onBrowseArticles} />
      </div>
    </div>
  );
};
