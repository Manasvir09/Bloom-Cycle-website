import type {
  CycleEpisode,
  CycleSummary,
  DayLog,
  DischargeType,
  FlowLevel,
  NavSection,
  QuizHistoryEntry,
  SymptomType,
  UserProfile,
} from '../types/cycle';

export const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export const SHORT_MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

export const WEEKDAY_NAMES = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

export function pad2(n: number): string {
  return n < 10 ? `0${n}` : `${n}`;
}

export function formatDateKey(date: Date): string {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

export function parseDateKey(key: string): Date {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

export function addDays(key: string, days: number): string {
  const d = parseDateKey(key);
  d.setDate(d.getDate() + days);
  return formatDateKey(d);
}

export function diffDays(fromKey: string, toKey: string): number {
  const a = parseDateKey(fromKey);
  const b = parseDateKey(toKey);
  const utcA = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
  const utcB = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());
  return Math.round((utcB - utcA) / (1000 * 60 * 60 * 24));
}

export function formatShortDate(key: string): string {
  const d = parseDateKey(key);
  return `${SHORT_MONTHS[d.getMonth()]} ${d.getDate()}`;
}

export function formatDateRange(startKey: string, endKey: string): string {
  const s = parseDateKey(startKey);
  const e = parseDateKey(endKey);
  if (s.getMonth() === e.getMonth() && s.getFullYear() === e.getFullYear()) {
    return `${SHORT_MONTHS[s.getMonth()]} ${s.getDate()} – ${e.getDate()}`;
  }
  return `${SHORT_MONTHS[s.getMonth()]} ${s.getDate()} – ${SHORT_MONTHS[e.getMonth()]} ${e.getDate()}`;
}

export function formatLongWeekdayDate(key: string): string {
  const d = parseDateKey(key);
  return `${WEEKDAY_NAMES[d.getDay()]}, ${SHORT_MONTHS[d.getMonth()]} ${d.getDate()}`;
}

export function getGreetingPrefix(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

const FLOW_RANK: Record<FlowLevel, number> = {
  none: 0,
  light: 1,
  medium: 2,
  heavy: 3,
};

export function extractPeriodEpisodes(
  logs: Record<string, DayLog>,
  fallbackStart: string,
  fallbackDuration: number
): CycleEpisode[] {
  const periodKeys = Object.values(logs)
    .filter((l) => l.flow && l.flow !== 'none')
    .map((l) => l.date)
    .sort();

  const rawGroups: string[][] = [];
  for (const key of periodKeys) {
    if (rawGroups.length === 0) {
      rawGroups.push([key]);
    } else {
      const prevGroup = rawGroups[rawGroups.length - 1];
      const lastKey = prevGroup[prevGroup.length - 1];
      if (diffDays(lastKey, key) <= 2) {
        prevGroup.push(key);
      } else {
        rawGroups.push([key]);
      }
    }
  }

  if (rawGroups.length === 0) {
    const end = addDays(fallbackStart, Math.max(0, fallbackDuration - 1));
    return [
      {
        startDate: fallbackStart,
        endDate: end,
        periodLength: fallbackDuration,
        cycleLength: null,
        peakFlow: 'medium',
        symptoms: [],
        discharges: [],
      },
    ];
  }

  const episodes: CycleEpisode[] = rawGroups.map((group, idx) => {
    const startDate = group[0];
    const endDate = group[group.length - 1];
    const periodLength = diffDays(startDate, endDate) + 1;
    const nextGroup = rawGroups[idx + 1];
    const cycleLength = nextGroup ? diffDays(startDate, nextGroup[0]) : null;

    let peakFlow: FlowLevel = 'light';
    const symptomSet = new Set<SymptomType>();
    const dischargeSet = new Set<DischargeType>();

    // Collect symptoms during the full cycle window if next episode exists, or period days
    const windowEnd = nextGroup ? addDays(nextGroup[0], -1) : addDays(endDate, 28);
    for (const log of Object.values(logs)) {
      if (log.date >= startDate && log.date <= windowEnd) {
        if (log.date <= endDate && FLOW_RANK[log.flow] > FLOW_RANK[peakFlow]) {
          peakFlow = log.flow;
        }
        for (const s of log.symptoms || []) symptomSet.add(s);
        if (log.discharge) dischargeSet.add(log.discharge);
      }
    }

    return {
      startDate,
      endDate,
      periodLength,
      cycleLength,
      peakFlow,
      symptoms: Array.from(symptomSet),
      discharges: Array.from(dischargeSet),
    };
  });

  return episodes;
}

export function computeCycleSummary(
  profile: UserProfile,
  logs: Record<string, DayLog>,
  referenceTodayKey?: string
): CycleSummary {
  const todayKey = referenceTodayKey || formatDateKey(new Date());
  const episodes = extractPeriodEpisodes(
    logs,
    profile.lastPeriodStart,
    profile.periodDuration || 5
  );

  // Average cycle length from completed historical cycles if >= 1 valid cycle (21-45 days)
  const completedCycleLengths = episodes
    .map((e) => e.cycleLength)
    .filter((len): len is number => len !== null && len >= 18 && len <= 60);

  const averageCycleLength =
    completedCycleLengths.length > 0
      ? Math.round(
          completedCycleLengths.reduce((sum, n) => sum + n, 0) /
            completedCycleLengths.length
        )
      : profile.cycleLength || 29;

  const averagePeriodLength = Math.max(
    3,
    Math.min(
      8,
      Math.round(
        episodes.reduce((sum, e) => sum + e.periodLength, 0) / episodes.length
      )
    )
  );

  const latestEpisode = episodes[episodes.length - 1];
  const lastPeriodStart = latestEpisode.startDate;
  const lastPeriodEnd = latestEpisode.endDate;

  // Advance predicted cycles if today is past predicted period start
  let cycleAnchorStart = lastPeriodStart;
  while (diffDays(cycleAnchorStart, todayKey) >= averageCycleLength + 7) {
    cycleAnchorStart = addDays(cycleAnchorStart, averageCycleLength);
  }

  const nextPeriodStart = addDays(cycleAnchorStart, averageCycleLength);
  const nextPeriodEnd = addDays(nextPeriodStart, averagePeriodLength - 1);

  // Ovulation typically occurs ~14 days before next period
  const ovulationOffset = Math.max(10, averageCycleLength - 14);
  const ovulationDay = addDays(cycleAnchorStart, ovulationOffset);
  const fertileStart = addDays(ovulationDay, -2);
  const fertileEnd = addDays(ovulationDay, 3);

  const daysUntilNextPeriod = Math.max(0, diffDays(todayKey, nextPeriodStart));
  const rawCycleDay = diffDays(cycleAnchorStart, todayKey) + 1;
  const currentCycleDay = rawCycleDay >= 1 ? rawCycleDay : 1;

  const todayLog = logs[todayKey];
  let currentPhase = 'Follicular phase';
  if (
    (todayLog && todayLog.flow !== 'none') ||
    (todayKey >= lastPeriodStart && todayKey <= lastPeriodEnd)
  ) {
    currentPhase = 'Menstrual phase';
  } else if (todayKey >= fertileStart && todayKey <= fertileEnd) {
    currentPhase = 'Fertile window';
  } else if (todayKey > fertileEnd) {
    currentPhase = 'Luteal phase';
  }

  const fertileDaysSet = new Set<string>();
  const predictedPeriodDaysSet = new Set<string>();

  // Populate current + next 2 future cycles so navigating calendar months shows predictions cleanly
  for (let cycleIdx = 0; cycleIdx < 3; cycleIdx++) {
    const baseStart = addDays(cycleAnchorStart, cycleIdx * averageCycleLength);
    const predStart = addDays(baseStart, averageCycleLength);
    for (let p = 0; p < averagePeriodLength; p++) {
      predictedPeriodDaysSet.add(addDays(predStart, p));
    }
    const ov = addDays(baseStart, ovulationOffset);
    for (let f = -2; f <= 3; f++) {
      fertileDaysSet.add(addDays(ov, f));
    }
  }

  return {
    todayKey,
    currentCycleDay,
    currentPhase,
    averageCycleLength,
    averagePeriodLength,
    lastPeriodStart,
    lastPeriodEnd,
    fertileStart,
    fertileEnd,
    nextPeriodStart,
    nextPeriodEnd,
    daysUntilNextPeriod,
    fertileDaysSet,
    predictedPeriodDaysSet,
    episodes,
  };
}

export interface ConsultationAlert {
  id: 'vaginal-consult' | 'pcos-consult' | 'cycle-consult';
  title: string;
  reason: string;
  actionLabel: string;
  actionSection: NavSection;
}

export function detectConsultationAlerts(
  logs: Record<string, DayLog>,
  summary: CycleSummary,
  quizHistory: QuizHistoryEntry[]
): ConsultationAlert[] {
  const alerts: ConsultationAlert[] = [];

  const vaginalFlagDates = Object.values(logs)
    .filter((l) => l.discharge === 'itch' || l.discharge === 'odor')
    .map((l) => l.date)
    .sort()
    .reverse();

  const latestQuiz = quizHistory[0] || null;

  if (vaginalFlagDates.length > 0 || latestQuiz?.hasVaginalFlag) {
    const recentStr =
      vaginalFlagDates.length > 0
        ? `logged on ${vaginalFlagDates.slice(0, 2).map(formatShortDate).join(' & ')}`
        : 'noted in your guided health check';
    alerts.push({
      id: 'vaginal-consult',
      title: 'Clinic check recommended for vaginal comfort',
      reason: `Itching, irritation, or unusual odor was ${recentStr}. A quick clinician visit or swab test can rule out yeast, BV, UTI, or other treatable infections.`,
      actionLabel: 'Open vaginal care',
      actionSection: 'vaginal',
    });
  }

  if (latestQuiz && latestQuiz.level === 'elevated') {
    alerts.push({
      id: 'pcos-consult',
      title: 'Gynecologist review suggested for PCOS indicators',
      reason:
        'Your recent PCOS & vaginal check showed elevated hormone or cycle-pattern indicators. Sharing your logged dates with a gynecologist is recommended.',
      actionLabel: 'Review PCOS insights',
      actionSection: 'quiz',
    });
  }

  const irregularCycle = summary.episodes.some(
    (ep) => ep.cycleLength !== null && (ep.cycleLength < 21 || ep.cycleLength > 35)
  );
  const prolongedPeriod = summary.episodes.some((ep) => ep.periodLength >= 8);
  const heavyFlowDays = Object.values(logs).filter(
    (l) => l.flow === 'heavy'
  ).length;

  if (irregularCycle || prolongedPeriod || heavyFlowDays >= 4) {
    alerts.push({
      id: 'cycle-consult',
      title: 'Doctor check advised for cycle or flow pattern',
      reason:
        prolongedPeriod || heavyFlowDays >= 4
          ? 'You logged prolonged bleeding or multiple heavy flow days. A clinician can check iron/ferritin levels and underlying causes.'
          : 'A completed cycle outside 21–35 days was recorded. Consider discussing cycle regularity with a doctor.',
      actionLabel: 'View cycle history',
      actionSection: 'history',
    });
  }

  return alerts;
}

