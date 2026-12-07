import React from 'react';
import { Heart, Stethoscope } from 'lucide-react';
import { DISCHARGE_OPTIONS } from '../data/quizData';
import type { CycleSummary, DayLog, DischargeType } from '../types/cycle';
import { formatShortDate } from '../utils/cycleMath';

interface VaginalHealthViewProps {
  logs: Record<string, DayLog>;
  summary: CycleSummary;
  onQuickLogDischarge: (dateKey: string, discharge: DischargeType) => void;
  onOpenDateOnCalendar: (dateKey: string) => void;
}

export const VaginalHealthView: React.FC<VaginalHealthViewProps> = ({
  logs,
  summary,
  onQuickLogDischarge,
  onOpenDateOnCalendar,
}) => {
  const dischargeLogs = Object.values(logs)
    .filter((l) => l.discharge !== null)
    .sort((a, b) => (a.date < b.date ? 1 : -1));

  const todayLog = logs[summary.todayKey];
  const todayDischarge = todayLog?.discharge || null;

  const flaggedLogs = dischargeLogs.filter(
    (l) => l.discharge === 'itch' || l.discharge === 'odor'
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left: Quick Log & Recent Discharge Timeline */}
      <section className="lg:col-span-7 flex flex-col gap-6">
        <article className="rounded-[24px] bg-surface-container-lowest border border-outline-variant p-6 flex flex-col gap-4">
          <header className="flex items-start justify-between gap-3">
            <div className="flex flex-col gap-1">
              <span className="font-label text-[12px] font-bold tracking-[0.3px] text-primary">
                Today&apos;s comfort check
              </span>
              <h2 className="font-headline font-semibold text-[26px] leading-8 text-on-surface">
                Vaginal discharge &amp; balance
              </h2>
            </div>
            <div className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
              <Heart className="w-5 h-5" aria-hidden="true" />
            </div>
          </header>

          <p className="font-body text-[14px] leading-5 text-on-surface-variant text-pretty">
            Discharge naturally changes across your cycle—from clear and stretchy around ovulation to creamy in the luteal phase. Tap below to record today ({formatShortDate(summary.todayKey)}).
          </p>

          <div className="flex flex-wrap gap-2">
            {DISCHARGE_OPTIONS.map((opt) => {
              const active = todayDischarge === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onQuickLogDischarge(summary.todayKey, opt.id)}
                  className={`min-h-[40px] inline-flex items-center rounded-full border px-4 py-1.5 font-label text-[13px] font-bold transition-colors duration-150 ${
                    active
                      ? 'border-primary bg-secondary-container text-on-secondary-container'
                      : 'border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {flaggedLogs.length > 0 && (
            <div className="rounded-[16px] bg-blood-red-container/50 border border-outline-variant p-4 flex flex-col gap-1">
              <span className="font-label text-[12px] font-bold tracking-[0.3px] text-on-blood-red-container">
                Discomfort noted recently
              </span>
              <p className="font-body text-[14px] leading-5 text-on-surface">
                You logged itching or unusual odor on{' '}
                {flaggedLogs
                  .slice(0, 3)
                  .map((l) => formatShortDate(l.date))
                  .join(', ')}
                . Avoid scented washes and consider checking in with a healthcare clinic if symptoms persist past 3 days.
              </p>
            </div>
          )}
        </article>

        {/* Recent Discharge Logs */}
        <article className="rounded-[24px] bg-surface-container-lowest border border-outline-variant p-6 flex flex-col gap-4">
          <header className="flex items-center justify-between gap-2">
            <h2 className="font-title font-bold text-[20px] leading-7 text-on-surface">
              Logged discharge history
            </h2>
            <span className="font-mono text-[13px] font-medium text-on-surface-variant tabular-nums">
              {dischargeLogs.length} {dischargeLogs.length === 1 ? 'entry' : 'entries'}
            </span>
          </header>

          {dischargeLogs.length === 0 ? (
            <p className="font-body text-[14px] text-on-surface-variant">
              No discharge entries logged yet. Tap any option above or select a date on the calendar.
            </p>
          ) : (
            <div className="flex flex-col divide-y divide-outline-variant">
              {dischargeLogs.slice(0, 8).map((entry) => {
                const def = DISCHARGE_OPTIONS.find((d) => d.id === entry.discharge);
                const isMonitor = def?.status === 'monitor';
                return (
                  <div
                    key={entry.date}
                    className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
                  >
                    <div className="flex flex-col gap-0.5 min-w-0">
                      <span className="font-mono text-[13px] font-medium text-on-surface tabular-nums">
                        {formatShortDate(entry.date)}
                      </span>
                      <span className="font-body text-[14px] text-on-surface-variant">
                        {def?.label || entry.discharge}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className={`rounded-full px-3 py-1 font-label text-[12px] font-bold ${
                          isMonitor
                            ? 'bg-blood-red-container text-on-blood-red-container'
                            : 'bg-tertiary-container text-on-tertiary-container'
                        }`}
                      >
                        {isMonitor ? 'Monitor' : 'Healthy pattern'}
                      </span>
                      <button
                        type="button"
                        onClick={() => onOpenDateOnCalendar(entry.date)}
                        className="font-label text-[12px] font-bold text-primary hover:underline px-2 py-1"
                      >
                        Edit
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </article>
      </section>

      {/* Right: Body Literacy Guide */}
      <aside className="lg:col-span-5 flex flex-col gap-6">
        <article className="rounded-[24px] bg-surface-container-lowest border border-outline-variant p-6 flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-label text-[12px] font-bold tracking-[0.3px] text-primary">
              Cycle guide
            </span>
            <h2 className="font-title font-bold text-[20px] leading-7 text-on-surface">
              What discharge tells you
            </h2>
          </div>

          <div className="flex flex-col gap-3">
            {DISCHARGE_OPTIONS.map((opt) => (
              <div
                key={opt.id}
                className="rounded-[16px] bg-surface-container-low border border-outline-variant p-4 flex flex-col gap-1"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-title font-bold text-[15px] text-on-surface">
                    {opt.label}
                  </span>
                  <span className="font-label text-[12px] font-bold text-on-surface-variant">
                    {opt.status === 'healthy' ? 'Typical' : 'Check-in'}
                  </span>
                </div>
                <p className="font-body text-[14px] leading-5 text-on-surface-variant">
                  {opt.guidance}
                </p>
              </div>
            ))}
          </div>
        </article>

        <article className="rounded-[24px] bg-surface-container-lowest border border-outline-variant p-6 flex flex-col gap-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex flex-col gap-1">
              <span className="font-label text-[12px] font-bold tracking-[0.3px] text-blood-red">
                When to see a doctor
              </span>
              <h2 className="font-title font-bold text-[20px] leading-7 text-on-surface">
                Symptoms needing medical care
              </h2>
            </div>
            <div className="w-9 h-9 rounded-full bg-blood-red-container text-on-blood-red-container flex items-center justify-center shrink-0">
              <Stethoscope className="w-4 h-4" aria-hidden="true" />
            </div>
          </div>

          <p className="font-body text-[14px] leading-5 text-on-surface-variant">
            BloomCycle does not diagnose infections. Book a gynecologist or clinic visit if you notice any of these signs:
          </p>

          <ul className="flex flex-col gap-2 font-body text-[14px] leading-5 text-on-surface list-disc pl-5">
            <li>Itching, burning, or unusual odor lasting more than 2–3 days.</li>
            <li>Green, yellow, frothy, or foul-smelling discharge.</li>
            <li>Pain or burning while urinating, or pelvic pressure with fever.</li>
            <li>Unexpected bleeding between periods or after intimacy.</li>
          </ul>
        </article>
      </aside>
    </div>
  );
};
