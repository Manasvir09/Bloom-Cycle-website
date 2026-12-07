import React, { useMemo, useState } from 'react';
import {
  Activity,
  BookOpen,
  CalendarDays,
  Droplet,
  Heart,
  ShieldCheck,
  Stethoscope,
  User,
  X,
} from 'lucide-react';
import { BODY_LITERACY_NOTES } from '../data/quizData';
import type {
  DayLog,
  DischargeType,
  NavSection,
  QuizHistoryEntry,
  UserProfile,
} from '../types/cycle';
import {
  computeCycleSummary,
  detectConsultationAlerts,
  formatDateKey,
  formatLongWeekdayDate,
  getGreetingPrefix,
  parseDateKey,
} from '../utils/cycleMath';
import { BrandMark } from './BrandMark';
import { CalendarView } from './CalendarView';
import { CycleHistoryView } from './CycleHistoryView';
import { PcosCheckView } from './PcosCheckView';
import { ProfileModal } from './ProfileModal';
import { VaginalHealthView } from './VaginalHealthView';
import { WellnessArticlesSection } from './WellnessArticlesSection';
import { YogasanaIcon } from './YogasanaIcon';
import { YogasanaView } from './YogasanaView';

interface DashboardShellProps {
  profile: UserProfile;
  logs: Record<string, DayLog>;
  quizHistory: QuizHistoryEntry[];
  onUpdateLog: (dateKey: string, nextLog: DayLog) => void;
  onSaveProfile: (updated: UserProfile) => void;
  onAddQuizHistory: (entry: QuizHistoryEntry) => void;
  onSignOut: () => void;
}

const NAV_ITEMS: {
  id: NavSection;
  label: string;
  Icon: React.FC<{ className?: string }>;
}[] = [
  { id: 'calendar', label: 'Cycle calendar', Icon: CalendarDays },
  { id: 'quiz', label: 'PCOS check', Icon: ShieldCheck },
  { id: 'vaginal', label: 'Vaginal health', Icon: Heart },
  { id: 'history', label: 'Cycle history', Icon: Activity },
  { id: 'articles', label: 'Health articles', Icon: BookOpen },
  { id: 'yogasana', label: 'Yogasana', Icon: YogasanaIcon },
];

export const DashboardShell: React.FC<DashboardShellProps> = ({
  profile,
  logs,
  quizHistory,
  onUpdateLog,
  onSaveProfile,
  onAddQuizHistory,
  onSignOut,
}) => {
  const todayKey = formatDateKey(new Date());
  const todayDate = parseDateKey(todayKey);

  const [activeSection, setActiveSection] = useState<NavSection>('calendar');
  const [currentYear, setCurrentYear] = useState(todayDate.getFullYear());
  const [currentMonth, setCurrentMonth] = useState(todayDate.getMonth());
  const [selectedDateKey, setSelectedDateKey] = useState(todayKey);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [dismissedAlertSig, setDismissedAlertSig] = useState<string | null>(null);

  const summary = useMemo(
    () => computeCycleSummary(profile, logs, todayKey),
    [profile, logs, todayKey]
  );

  const consultationAlerts = useMemo(
    () => detectConsultationAlerts(logs, summary, quizHistory),
    [logs, summary, quizHistory]
  );

  const alertSignature = useMemo(
    () => consultationAlerts.map((a) => `${a.id}:${a.reason}`).join('|'),
    [consultationAlerts]
  );

  const showConsultationBanner =
    consultationAlerts.length > 0 && dismissedAlertSig !== alertSignature;

  const literacyNote = useMemo(() => {
    const idx =
      activeSection === 'calendar'
        ? 0
        : activeSection === 'vaginal'
        ? 1
        : activeSection === 'quiz'
        ? 2
        : activeSection === 'yogasana'
        ? 4
        : 3;
    return BODY_LITERACY_NOTES[idx] || BODY_LITERACY_NOTES[0];
  }, [activeSection]);

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((y) => y - 1);
    } else {
      setCurrentMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((y) => y + 1);
    } else {
      setCurrentMonth((m) => m + 1);
    }
  };

  const handleQuickLogToday = () => {
    const d = parseDateKey(todayKey);
    setCurrentYear(d.getFullYear());
    setCurrentMonth(d.getMonth());
    setSelectedDateKey(todayKey);
    setActiveSection('calendar');
    setTimeout(() => {
      document
        .getElementById('daily-log-card')
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 60);
  };

  const handleOpenDateOnCalendar = (dateKey: string) => {
    const d = parseDateKey(dateKey);
    setCurrentYear(d.getFullYear());
    setCurrentMonth(d.getMonth());
    setSelectedDateKey(dateKey);
    setActiveSection('calendar');
  };

  const handleQuickLogDischarge = (dateKey: string, discharge: DischargeType) => {
    const existing = logs[dateKey] || {
      date: dateKey,
      flow: 'none',
      discharge: null,
      symptoms: [],
    };
    const nextDischarge = existing.discharge === discharge ? null : discharge;
    onUpdateLog(dateKey, { ...existing, discharge: nextDischarge });
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-surface">
      {/* Slim Left Navigation Rail */}
      <aside className="w-full lg:w-[236px] lg:min-h-screen shrink-0 bg-surface-container-low border-b lg:border-b-0 lg:border-r border-outline-variant p-5 lg:p-6 flex flex-col justify-between gap-4 lg:gap-6">
        <div className="flex flex-col gap-4 lg:gap-6 w-full min-w-0">
          {/* Top Brand + Mobile Profile Button */}
          <div className="flex items-center justify-between gap-3">
            <BrandMark />
            <button
              type="button"
              onClick={() => setShowProfileModal(true)}
              aria-label="Open profile settings"
              className="lg:hidden inline-flex items-center gap-1.5 rounded-full border border-outline-variant bg-surface-container-lowest px-3 py-1.5 font-label text-[13px] font-bold text-on-surface"
            >
              <User className="w-4 h-4 text-primary" aria-hidden="true" />
              <span>{profile.name}</span>
            </button>
          </div>

          {/* Primary Navigation (Desktop Vertical / Mobile Scrollable Tabs) */}
          <nav
            aria-label="Primary navigation"
            className="flex flex-row lg:flex-col gap-1.5 overflow-x-auto pb-1 lg:pb-0"
          >
            {NAV_ITEMS.map(({ id, label, Icon }) => {
              const active = activeSection === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveSection(id)}
                  className={`flex items-center gap-2.5 rounded-full px-4 py-2 font-label text-[14px] font-bold tracking-[0.25px] text-left transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-secondary-container text-on-secondary-container'
                      : 'text-on-surface-variant hover:bg-surface-container'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Coming-of-Age Gentle Tip & Profile Action */}
        <div className="hidden lg:flex flex-col gap-3">
          <div className="flex flex-col gap-1 rounded-[16px] bg-surface-container-lowest border border-outline-variant p-4">
            <span className="font-label text-[12px] font-bold tracking-[0.3px] text-primary">
              Body literacy note
            </span>
            <p className="font-body text-[14px] leading-5 text-on-surface-variant text-pretty">
              {literacyNote}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowProfileModal(true)}
            className="flex items-center justify-between gap-2 rounded-full border border-outline-variant bg-surface-container-lowest px-4 py-2 font-label text-[13px] font-bold text-on-surface hover:bg-surface-container transition-colors"
          >
            <span className="flex items-center gap-2 min-w-0">
              <User className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
              <span className="truncate">{profile.name}</span>
            </span>
            <span className="text-on-surface-variant text-[12px] shrink-0">
              Settings
            </span>
          </button>
        </div>
      </aside>

      {/* Main Workspace */}
      <main className="flex-1 p-6 lg:p-7 max-w-[1200px] mx-auto w-full flex flex-col gap-6">
        {/* Top Header */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-headline font-semibold text-[26px] lg:text-[34px] leading-[1.2] tracking-[-0.25px] text-on-surface text-balance">
                {getGreetingPrefix()}, {profile.name}
              </h1>
              <span
                role="status"
                className="inline-flex items-center gap-1 rounded-full bg-secondary-container text-on-secondary-container px-4 py-1 font-label text-[12px] font-bold tracking-[0.3px]"
              >
                <span>
                  Day {summary.currentCycleDay} • {summary.currentPhase}
                </span>
              </span>
            </div>
            <p className="font-body text-[14px] text-on-surface-variant text-balance">
              {formatLongWeekdayDate(summary.todayKey)} •{' '}
              {summary.averageCycleLength}-day average cycle
            </p>
          </div>

          <button
            type="button"
            onClick={handleQuickLogToday}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-6 py-2.5 font-label text-[14px] font-bold tracking-[0.25px] transition-colors duration-150 hover:bg-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary shrink-0 self-start sm:self-auto whitespace-nowrap"
          >
            <Droplet className="w-4 h-4" aria-hidden="true" />
            <span>Log today&apos;s flow</span>
          </button>
        </header>

        {/* Doctor Consultation Notification Banner */}
        {showConsultationBanner && (
          <div
            role="alert"
            aria-live="polite"
            className="rounded-[20px] bg-blood-red-container/70 border border-blood-red/30 p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
          >
            <div className="flex items-start gap-3.5 min-w-0">
              <div className="w-10 h-10 rounded-full bg-blood-red text-on-blood-red flex items-center justify-center shrink-0 mt-0.5">
                <Stethoscope className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-label text-[12px] font-bold tracking-[0.3px] text-on-blood-red-container">
                    Health alert • Doctor consultation recommended
                  </span>
                </div>
                <p className="font-title font-bold text-[16px] leading-6 text-on-blood-red-container">
                  {consultationAlerts[0].title}
                </p>
                <p className="font-body text-[14px] leading-5 text-on-surface text-pretty">
                  {consultationAlerts[0].reason}
                  {consultationAlerts.length > 1
                    ? ` (+${consultationAlerts.length - 1} more note in your tracker)`
                    : ''}
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveSection(consultationAlerts[0].actionSection)
                    }
                    className="rounded-full bg-blood-red text-on-blood-red px-4 py-1.5 font-label text-[13px] font-bold hover:opacity-90 transition-opacity"
                  >
                    {consultationAlerts[0].actionLabel}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDismissedAlertSig(alertSignature)}
                    className="font-label text-[13px] font-bold text-on-blood-red-container hover:underline px-2 py-1"
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            </div>

            <button
              type="button"
              aria-label="Dismiss doctor consultation notification"
              onClick={() => setDismissedAlertSig(alertSignature)}
              className="hidden sm:inline-flex items-center justify-center w-8 h-8 rounded-full text-on-blood-red-container hover:bg-blood-red/10 shrink-0"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Active View Content */}
        {activeSection === 'calendar' && (
          <CalendarView
            currentYear={currentYear}
            currentMonth={currentMonth}
            selectedDateKey={selectedDateKey}
            logs={logs}
            summary={summary}
            onSelectDate={setSelectedDateKey}
            onPrevMonth={handlePrevMonth}
            onNextMonth={handleNextMonth}
            onUpdateLog={onUpdateLog}
            onQuizCompleted={onAddQuizHistory}
            onBrowseArticles={() => setActiveSection('articles')}
          />
        )}

        {activeSection === 'quiz' && (
          <PcosCheckView
            logs={logs}
            summary={summary}
            quizHistory={quizHistory}
            onQuizCompleted={onAddQuizHistory}
            onJumpToCalendar={() => setActiveSection('calendar')}
          />
        )}

        {activeSection === 'vaginal' && (
          <VaginalHealthView
            logs={logs}
            summary={summary}
            onQuickLogDischarge={handleQuickLogDischarge}
            onOpenDateOnCalendar={handleOpenDateOnCalendar}
          />
        )}

        {activeSection === 'history' && (
          <CycleHistoryView
            profile={profile}
            logs={logs}
            summary={summary}
            onOpenDateOnCalendar={handleOpenDateOnCalendar}
          />
        )}

        {activeSection === 'articles' && <WellnessArticlesSection />}

        {activeSection === 'yogasana' && <YogasanaView />}
      </main>

      {showProfileModal && (
        <ProfileModal
          profile={profile}
          onSaveProfile={(updated) => {
            onSaveProfile(updated);
            setShowProfileModal(false);
          }}
          onClose={() => setShowProfileModal(false)}
          onSignOut={() => {
            setShowProfileModal(false);
            onSignOut();
          }}
        />
      )}
    </div>
  );
};
