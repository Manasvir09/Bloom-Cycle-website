export type AgeGroup = '13-17' | '18-21' | '22-25' | '26+';

export type FlowLevel = 'none' | 'light' | 'medium' | 'heavy';

export type DischargeType = 'clear' | 'creamy' | 'dry' | 'itch' | 'odor';

export type SymptomType = 'cramps' | 'bloating' | 'acne' | 'fatigue';

export type AuthProvider = 'email' | 'google' | 'apple' | 'phone' | 'demo';

export type NavSection =
  | 'calendar'
  | 'quiz'
  | 'vaginal'
  | 'history'
  | 'articles'
  | 'yogasana';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phoneNumber?: string;
  ageGroup: AgeGroup;
  lastPeriodStart: string; // YYYY-MM-DD
  cycleLength: number; // e.g. 28, 29, 30, 32
  cycleLengthUnknown?: boolean;
  periodDuration: number; // default 5
  authProvider: AuthProvider;
  passwordHash?: string;
  createdAt: string;
}

export interface DayLog {
  date: string; // YYYY-MM-DD
  flow: FlowLevel;
  discharge: DischargeType | null;
  symptoms: SymptomType[];
  note?: string;
}

export interface QuizAnswerRecord {
  questionIndex: number;
  optionIndex: number;
  score: number;
  vaginalFlag: boolean;
}

export interface QuizHistoryEntry {
  id: string;
  completedAt: string;
  totalScore: number;
  level: 'low' | 'moderate' | 'elevated';
  hasVaginalFlag: boolean;
  answers: QuizAnswerRecord[];
}

export interface CycleEpisode {
  startDate: string;
  endDate: string;
  periodLength: number;
  cycleLength: number | null; // days until next period start, null for ongoing/latest
  peakFlow: FlowLevel;
  symptoms: SymptomType[];
  discharges: DischargeType[];
}

export interface CycleSummary {
  todayKey: string;
  currentCycleDay: number;
  currentPhase: string;
  averageCycleLength: number;
  averagePeriodLength: number;
  lastPeriodStart: string;
  lastPeriodEnd: string;
  fertileStart: string;
  fertileEnd: string;
  nextPeriodStart: string;
  nextPeriodEnd: string;
  daysUntilNextPeriod: number;
  fertileDaysSet: Set<string>;
  predictedPeriodDaysSet: Set<string>;
  episodes: CycleEpisode[];
}
