import { useEffect, useState } from 'react';
import { onAuthStateChanged, signOut, type User as FirebaseUser } from 'firebase/auth';
import { AuthScreen } from './components/AuthScreen';
import { DashboardShell } from './components/DashboardShell';
import { auth } from './firebase';
import type { DayLog, QuizHistoryEntry, UserProfile } from './types/cycle';
import {
  addQuizHistoryInFirestore,
  createUserProfileInFirestore,
  fetchUserProfile,
  seedInitialLogsInFirestore,
  subscribeToQuizHistory,
  subscribeToUserLogs,
  subscribeToUserProfile,
  updateUserProfileInFirestore,
  upsertDayLogInFirestore,
} from './utils/firestoreService';
import { addDays } from './utils/cycleMath';
import {
  createDemoLogs,
  createDemoProfile,
  createInitialLogsForStart,
} from './utils/storage';

function isUserVerified(user: FirebaseUser | null): boolean {
  if (!user) return false;
  if (user.emailVerified) return true;
  return (
    Boolean(user.phoneNumber) ||
    user.providerData.some((p) => p.providerId === 'phone')
  );
}

export default function App() {
  const [authReady, setAuthReady] = useState(false);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [isDemoMode, setIsDemoMode] = useState(false);

  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [profileChecked, setProfileChecked] = useState(false);
  const [logs, setLogs] = useState<Record<string, DayLog>>({});
  const [quizHistory, setQuizHistory] = useState<QuizHistoryEntry[]>([]);
  const [asyncError, setAsyncError] = useState<Error | null>(null);

  // Throw async Firestore errors into ErrorBoundary cleanly
  if (asyncError) {
    throw asyncError;
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setFirebaseUser(user);
      setAuthReady(true);
      if (!user) {
        setProfile(null);
        setProfileChecked(true);
        setLogs({});
        setQuizHistory([]);
      } else {
        setProfileChecked(false);
      }
    });
    return () => unsubscribe();
  }, []);

  // Only attach Firestore onSnapshot listeners when auth is ready, user is authenticated & verified
  useEffect(() => {
    const verified = isUserVerified(firebaseUser);
    if (!authReady || !firebaseUser || !verified || isDemoMode) {
      if (authReady && firebaseUser && !verified) {
        setProfileChecked(true);
      }
      return;
    }

    const uid = firebaseUser.uid;
    let active = true;

    const unsubProfile = subscribeToUserProfile(
      uid,
      (loadedProfile) => {
        if (!active) return;
        setProfile(loadedProfile);
        setProfileChecked(true);
      },
      (err) => {
        if (active) setAsyncError(err);
      }
    );

    const unsubLogs = subscribeToUserLogs(
      uid,
      (loadedLogs) => {
        if (active) setLogs(loadedLogs);
      },
      (err) => {
        if (active) setAsyncError(err);
      }
    );

    const unsubQuiz = subscribeToQuizHistory(
      uid,
      (loadedHistory) => {
        if (active) setQuizHistory(loadedHistory);
      },
      (err) => {
        if (active) setAsyncError(err);
      }
    );

    return () => {
      active = false;
      unsubProfile();
      unsubLogs();
      unsubQuiz();
    };
  }, [authReady, firebaseUser, isDemoMode]);

  const handleRefreshVerifiedStatus = async () => {
    if (!auth.currentUser) return;
    await auth.currentUser.reload();
    const refreshed = auth.currentUser;
    if (refreshed.emailVerified) {
      await refreshed.getIdToken(true);
      setFirebaseUser({ ...refreshed } as FirebaseUser);
      // Re-check profile existence
      const existing = await fetchUserProfile(refreshed.uid);
      setProfile(existing);
      setProfileChecked(true);
    }
  };

  const handleSaveNewFirebaseProfile = async (newProfile: UserProfile) => {
    if (!firebaseUser) return;
    await createUserProfileInFirestore(firebaseUser.uid, newProfile);
    const initialLogs = createInitialLogsForStart(newProfile.lastPeriodStart);
    await seedInitialLogsInFirestore(firebaseUser.uid, initialLogs);
    setProfile(newProfile);
    setLogs(initialLogs);
  };

  const handleEnterDemo = () => {
    setIsDemoMode(true);
    setProfile(createDemoProfile());
    setLogs(createDemoLogs());
    setQuizHistory([]);
  };

  const handleUpdateLog = (dateKey: string, nextLog: DayLog) => {
    const prevLog = logs[dateKey];
    const prevFlow = prevLog?.flow || 'none';
    const nextFlow = nextLog.flow || 'none';

    const isNewPeriodDay = prevFlow === 'none' && nextFlow !== 'none';
    const hasPrecedingFlow =
      (logs[addDays(dateKey, -1)]?.flow || 'none') !== 'none' ||
      (logs[addDays(dateKey, -2)]?.flow || 'none') !== 'none';

    const updates: { dateKey: string; log: DayLog; alreadyExists: boolean }[] = [
      { dateKey, log: nextLog, alreadyExists: Boolean(prevLog) },
    ];

    if (isNewPeriodDay && !hasPrecedingFlow) {
      for (let offset = 1; offset <= 3; offset++) {
        const followKey = addDays(dateKey, offset);
        const existingFollow = logs[followKey];
        const existingFollowFlow = existingFollow?.flow || 'none';
        if (existingFollowFlow === 'none') {
          const followLog: DayLog = {
            date: followKey,
            flow: nextFlow,
            discharge: existingFollow?.discharge ?? null,
            symptoms: existingFollow?.symptoms ?? [],
            ...(existingFollow?.note ? { note: existingFollow.note } : {}),
          };
          updates.push({
            dateKey: followKey,
            log: followLog,
            alreadyExists: Boolean(existingFollow),
          });
        }
      }
    }

    setLogs((prev) => {
      const next = { ...prev };
      for (const u of updates) {
        next[u.dateKey] = u.log;
      }
      return next;
    });

    if (!isDemoMode && firebaseUser) {
      for (const u of updates) {
        void upsertDayLogInFirestore(
          firebaseUser.uid,
          u.dateKey,
          u.log,
          u.alreadyExists
        ).catch((err) => setAsyncError(err as Error));
      }
    }
  };

  const handleSaveProfile = (updated: UserProfile) => {
    setProfile(updated);
    if (!isDemoMode && firebaseUser) {
      void updateUserProfileInFirestore(firebaseUser.uid, updated).catch(
        (err) => setAsyncError(err as Error)
      );
    }
  };

  const handleAddQuizHistory = (entry: QuizHistoryEntry) => {
    setQuizHistory((prev) => [entry, ...prev]);
    if (!isDemoMode && firebaseUser) {
      void addQuizHistoryInFirestore(firebaseUser.uid, entry).catch((err) =>
        setAsyncError(err as Error)
      );
    }
  };

  const handleSignOut = async () => {
    if (isDemoMode) {
      setIsDemoMode(false);
      setProfile(null);
      setLogs({});
      setQuizHistory([]);
      return;
    }
    await signOut(auth);
  };

  const verifiedUser = isUserVerified(firebaseUser);

  if (!authReady || (firebaseUser && verifiedUser && !profileChecked)) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center p-6">
        <div className="rounded-[24px] bg-surface-container-lowest border border-outline-variant px-8 py-6 flex flex-col items-center gap-2">
          <span className="font-headline font-semibold text-[26px] text-on-surface">
            BloomCycle
          </span>
          <span className="font-body text-[14px] text-on-surface-variant">
            Loading your private tracker...
          </span>
        </div>
      </div>
    );
  }

  if (isDemoMode && profile) {
    return (
      <DashboardShell
        profile={profile}
        logs={logs}
        quizHistory={quizHistory}
        onUpdateLog={handleUpdateLog}
        onSaveProfile={handleSaveProfile}
        onAddQuizHistory={handleAddQuizHistory}
        onSignOut={handleSignOut}
      />
    );
  }

  if (!firebaseUser || !verifiedUser || !profile) {
    const needsOnboarding = Boolean(firebaseUser && verifiedUser && !profile);
    return (
      <AuthScreen
        firebaseUser={firebaseUser}
        needsProfileOnboarding={needsOnboarding}
        onSaveNewFirebaseProfile={handleSaveNewFirebaseProfile}
        onEnterDemo={handleEnterDemo}
        onRefreshVerifiedStatus={handleRefreshVerifiedStatus}
      />
    );
  }

  return (
    <DashboardShell
      profile={profile}
      logs={logs}
      quizHistory={quizHistory}
      onUpdateLog={handleUpdateLog}
      onSaveProfile={handleSaveProfile}
      onAddQuizHistory={handleAddQuizHistory}
      onSignOut={handleSignOut}
    />
  );
}
