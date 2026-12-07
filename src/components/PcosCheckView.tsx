import React from 'react';
import { ShieldCheck } from 'lucide-react';
import type {
  CycleSummary,
  DayLog,
  QuizHistoryEntry,
} from '../types/cycle';
import { formatShortDate } from '../utils/cycleMath';
import { PcosQuizCard } from './PcosQuizCard';

interface PcosCheckViewProps {
  logs: Record<string, DayLog>;
  summary: CycleSummary;
  quizHistory: QuizHistoryEntry[];
  onQuizCompleted: (entry: QuizHistoryEntry) => void;
  onJumpToCalendar: () => void;
}

export const PcosCheckView: React.FC<PcosCheckViewProps> = ({
  logs,
  summary,
  quizHistory,
  onQuizCompleted,
  onJumpToCalendar,
}) => {
  const allLogs = Object.values(logs);
  const acneDays = allLogs.filter((l) => l.symptoms.includes('acne')).length;
  const fatigueDays = allLogs.filter((l) => l.symptoms.includes('fatigue')).length;
  const completedLengths = summary.episodes
    .map((e) => e.cycleLength)
    .filter((len): len is number => len !== null);

  const cycleVariance =
    completedLengths.length >= 2
      ? Math.max(...completedLengths) - Math.min(...completedLengths)
      : 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left: Guided Quiz */}
      <section className="lg:col-span-6 flex flex-col gap-6">
        <PcosQuizCard onQuizCompleted={onQuizCompleted} />

        {/* Past Check-Ins */}
        <article className="rounded-[24px] bg-surface-container-lowest border border-outline-variant p-6 flex flex-col gap-4">
          <header className="flex items-center justify-between gap-2">
            <div className="flex flex-col gap-0.5">
              <span className="font-label text-[12px] font-bold tracking-[0.3px] text-primary">
                Saved assessments
              </span>
              <h2 className="font-title font-bold text-[20px] leading-7 text-on-surface">
                Recent check-ins
              </h2>
            </div>
            <span className="font-mono text-[13px] font-medium text-on-surface-variant tabular-nums">
              {quizHistory.length} saved
            </span>
          </header>

          {quizHistory.length === 0 ? (
            <p className="font-body text-[14px] text-on-surface-variant">
              Complete the 5-question check above to save your first baseline indicator snapshot.
            </p>
          ) : (
            <div className="flex flex-col divide-y divide-outline-variant">
              {quizHistory.slice(0, 5).map((item) => {
                const dateLabel = formatShortDate(item.completedAt.slice(0, 10));
                const levelText =
                  item.level === 'low'
                    ? 'Low indicators'
                    : item.level === 'moderate'
                    ? 'Moderate indicators'
                    : 'Elevated indicators';
                const badgeClass =
                  item.level === 'low'
                    ? 'bg-tertiary-container text-on-tertiary-container'
                    : item.level === 'moderate'
                    ? 'bg-secondary-container text-on-secondary-container'
                    : 'bg-blood-red-container text-on-blood-red-container';

                return (
                  <div
                    key={item.id}
                    className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
                  >
                    <div className="flex flex-col gap-0.5">
                      <span className="font-mono text-[13px] font-medium text-on-surface tabular-nums">
                        {dateLabel}
                      </span>
                      <span className="font-body text-[13px] text-on-surface-variant">
                        {item.hasVaginalFlag
                          ? 'Vaginal discomfort noted'
                          : 'Discharge comfort normal'}
                      </span>
                    </div>
                    <span
                      className={`rounded-full px-3 py-1 font-label text-[12px] font-bold whitespace-nowrap ${badgeClass}`}
                    >
                      {levelText}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </article>
      </section>

      {/* Right: Pattern Insights from Logged Data */}
      <aside className="lg:col-span-6 flex flex-col gap-6">
        <article className="rounded-[24px] bg-surface-container-lowest border border-outline-variant p-6 flex flex-col gap-5">
          <header className="flex items-start justify-between gap-3">
            <div className="flex flex-col gap-1">
              <span className="font-label text-[12px] font-bold tracking-[0.3px] text-primary">
                From your calendar logs
              </span>
              <h2 className="font-headline font-semibold text-[26px] leading-8 text-on-surface">
                PCOS &amp; PCOD pattern signals
              </h2>
            </div>
            <div className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </div>
          </header>

          <p className="font-body text-[14px] leading-5 text-on-surface-variant text-pretty">
            Doctors typically evaluate PCOS across cycle regularity, androgen signs (like recurring jawline acne), and ovarian health. Here is what your logs currently show.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-outline-variant">
            <div className="flex flex-col gap-1">
              <span className="font-label text-[12px] font-bold tracking-[0.3px] text-on-surface-variant">
                Cycle regularity
              </span>
              <span className="font-mono text-[16px] font-medium text-on-surface tabular-nums">
                {summary.averageCycleLength} days avg
              </span>
              <span className="font-body text-[13px] text-on-surface-variant">
                {completedLengths.length >= 2
                  ? `${cycleVariance} day variation`
                  : 'Within 21–35 day target'}
              </span>
            </div>

            <div className="flex flex-col gap-1">
              <span className="font-label text-[12px] font-bold tracking-[0.3px] text-on-surface-variant">
                Hormonal acne
              </span>
              <span className="font-mono text-[16px] font-medium text-on-surface tabular-nums">
                {acneDays} {acneDays === 1 ? 'day' : 'days'}
              </span>
              <span className="font-body text-[13px] text-on-surface-variant">
                Logged across history
              </span>
            </div>

            <div className="flex flex-col gap-1">
              <span className="font-label text-[12px] font-bold tracking-[0.3px] text-on-surface-variant">
                Fatigue days
              </span>
              <span className="font-mono text-[16px] font-medium text-on-surface tabular-nums">
                {fatigueDays} {fatigueDays === 1 ? 'day' : 'days'}
              </span>
              <span className="font-body text-[13px] text-on-surface-variant">
                Energy shift logs
              </span>
            </div>
          </div>

          <div className="rounded-[16px] bg-surface-container-low border border-outline-variant p-4 flex flex-col gap-2">
            <h3 className="font-title font-bold text-[15px] text-on-surface">
              When to talk with a clinician
            </h3>
            <ul className="flex flex-col gap-1.5 font-body text-[14px] leading-5 text-on-surface-variant">
              <li>Cycles consistently shorter than 21 days or longer than 35 days.</li>
              <li>Skipped periods for 2+ months when not pregnant.</li>
              <li>Persistent cystic chin/jawline acne, excess facial hair, or sudden waist weight gain.</li>
            </ul>
          </div>

          <div className="pt-1">
            <button
              type="button"
              onClick={onJumpToCalendar}
              className="inline-flex items-center justify-center rounded-full bg-secondary-container text-on-secondary-container px-6 py-2 font-label text-[14px] font-bold tracking-[0.25px] transition-colors duration-150 hover:bg-surface-variant"
            >
              Log symptoms on calendar
            </button>
          </div>
        </article>
      </aside>
    </div>
  );
};
