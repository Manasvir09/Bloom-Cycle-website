import React from 'react';
import { Download } from 'lucide-react';
import { SYMPTOM_OPTIONS } from '../data/quizData';
import type { CycleSummary, DayLog, UserProfile } from '../types/cycle';
import { formatDateRange, formatShortDate } from '../utils/cycleMath';

interface CycleHistoryViewProps {
  profile: UserProfile;
  logs: Record<string, DayLog>;
  summary: CycleSummary;
  onOpenDateOnCalendar: (dateKey: string) => void;
}

export const CycleHistoryView: React.FC<CycleHistoryViewProps> = ({
  profile,
  logs,
  summary,
  onOpenDateOnCalendar,
}) => {
  const episodesDesc = [...summary.episodes].reverse();

  // Compute top symptoms across all logs
  const symptomCounts: Record<string, number> = {};
  for (const log of Object.values(logs)) {
    for (const s of log.symptoms || []) {
      symptomCounts[s] = (symptomCounts[s] || 0) + 1;
    }
  }
  const topSymptomEntry = Object.entries(symptomCounts).sort(
    (a, b) => b[1] - a[1]
  )[0];
  const topSymptomLabel = topSymptomEntry
    ? SYMPTOM_OPTIONS.find((s) => s.id === topSymptomEntry[0])?.label ||
      topSymptomEntry[0]
    : 'None logged';

  const handleExportCsv = () => {
    const rows = [
      ['Date', 'Flow', 'Discharge', 'Symptoms'],
      ...Object.values(logs)
        .sort((a, b) => a.date.localeCompare(b.date))
        .map((l) => [
          l.date,
          l.flow || 'none',
          l.discharge || '',
          (l.symptoms || []).join('; '),
        ]),
    ];
    const csv = rows.map((r) => r.map((v) => `"${v}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `bloomcycle-${profile.name.toLowerCase()}-history.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Summary Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <article className="rounded-[20px] bg-surface-container-lowest border border-outline-variant p-5 flex flex-col gap-1">
          <span className="font-label text-[12px] font-bold tracking-[0.3px] text-on-surface-variant">
            Average cycle
          </span>
          <span className="font-mono text-[22px] font-medium text-on-surface tabular-nums">
            {summary.averageCycleLength} days
          </span>
          <span className="font-body text-[13px] text-on-surface-variant">
            Normal range: 21–35 days
          </span>
        </article>

        <article className="rounded-[20px] bg-surface-container-lowest border border-outline-variant p-5 flex flex-col gap-1">
          <span className="font-label text-[12px] font-bold tracking-[0.3px] text-on-surface-variant">
            Average period
          </span>
          <span className="font-mono text-[22px] font-medium text-on-surface tabular-nums">
            {summary.averagePeriodLength} days
          </span>
          <span className="font-body text-[13px] text-on-surface-variant">
            Typical: 3–7 days
          </span>
        </article>

        <article className="rounded-[20px] bg-surface-container-lowest border border-outline-variant p-5 flex flex-col gap-1">
          <span className="font-label text-[12px] font-bold tracking-[0.3px] text-on-surface-variant">
            Logged cycles
          </span>
          <span className="font-mono text-[22px] font-medium text-on-surface tabular-nums">
            {summary.episodes.length}
          </span>
          <span className="font-body text-[13px] text-on-surface-variant">
            Since {formatShortDate(summary.episodes[0]?.startDate || profile.lastPeriodStart)}
          </span>
        </article>

        <article className="rounded-[20px] bg-surface-container-lowest border border-outline-variant p-5 flex flex-col gap-1">
          <span className="font-label text-[12px] font-bold tracking-[0.3px] text-on-surface-variant">
            Most common symptom
          </span>
          <span className="font-title font-bold text-[18px] leading-7 text-on-surface">
            {topSymptomLabel}
          </span>
          <span className="font-body text-[13px] text-on-surface-variant">
            Across logged days
          </span>
        </article>
      </section>

      {/* Past Cycles Table / List */}
      <article className="rounded-[24px] bg-surface-container-lowest border border-outline-variant p-6 flex flex-col gap-4">
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-col gap-0.5">
            <span className="font-label text-[12px] font-bold tracking-[0.3px] text-primary">
              Doctor-ready timeline
            </span>
            <h2 className="font-headline font-semibold text-[26px] leading-8 text-on-surface">
              Past &amp; current cycles
            </h2>
          </div>

          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-outline-variant bg-surface-container-low text-on-surface px-5 py-2 font-label text-[13px] font-bold transition-colors duration-150 hover:bg-surface-container self-start sm:self-auto"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Export CSV</span>
          </button>
        </header>

        <div className="flex flex-col divide-y divide-outline-variant">
          {episodesDesc.map((ep, idx) => {
            const isLatest = idx === 0;
            const barWidthPct = ep.cycleLength
              ? Math.min(100, Math.round((ep.cycleLength / 40) * 100))
              : Math.min(100, Math.round((summary.currentCycleDay / 40) * 100));

            return (
              <div
                key={ep.startDate}
                className="py-4 first:pt-2 last:pb-2 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="flex flex-col gap-1 min-w-[200px]">
                  <div className="flex items-center gap-2">
                    <span className="font-title font-bold text-[16px] text-on-surface">
                      {formatDateRange(ep.startDate, ep.endDate)}
                    </span>
                    {isLatest && (
                      <span className="rounded-full bg-secondary-container text-on-secondary-container px-2.5 py-0.5 font-label text-[11px] font-bold">
                        Current cycle
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-[13px] text-on-surface-variant tabular-nums">
                    {ep.periodLength}d period · peak {ep.peakFlow} flow
                    {ep.symptoms.length > 0
                      ? ` · ${ep.symptoms
                          .map(
                            (s) =>
                              SYMPTOM_OPTIONS.find((opt) => opt.id === s)
                                ?.label || s
                          )
                          .join(', ')}`
                      : ''}
                  </span>
                </div>

                {/* Cycle length visual bar */}
                <div className="flex items-center gap-4 flex-1 max-w-[340px]">
                  <div className="flex-1 h-2.5 rounded-full bg-surface-container overflow-hidden">
                    <div
                      className="h-full rounded-full bg-primary"
                      style={{ width: `${barWidthPct}%` }}
                    />
                  </div>
                  <span className="font-mono text-[13px] font-medium text-on-surface tabular-nums w-24 text-right shrink-0">
                    {ep.cycleLength
                      ? `${ep.cycleLength} days`
                      : `Day ${summary.currentCycleDay}`}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenDateOnCalendar(ep.startDate)}
                  className="font-label text-[13px] font-bold text-primary hover:underline self-start md:self-center shrink-0"
                >
                  View on calendar
                </button>
              </div>
            );
          })}
        </div>
      </article>
    </div>
  );
};
