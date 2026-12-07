import {
  collection,
  doc,
  getDoc,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import type {
  AgeGroup,
  AuthProvider,
  DayLog,
  DischargeType,
  FlowLevel,
  QuizHistoryEntry,
  SymptomType,
  UserProfile,
} from '../types/cycle';

const VALID_AGE_GROUPS: AgeGroup[] = ['13-17', '18-21', '22-25', '26+'];
const VALID_FLOWS: FlowLevel[] = ['none', 'light', 'medium', 'heavy'];
const VALID_DISCHARGES: DischargeType[] = ['clear', 'creamy', 'dry', 'itch', 'odor'];
const VALID_SYMPTOMS: SymptomType[] = ['cramps', 'bloating', 'acne', 'fatigue'];

function clampInt(n: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, Math.round(n)));
}

function sanitizeDateKey(key: string): string {
  return /^\d{4}-\d{2}-\d{2}$/.test(key) ? key : '2026-11-15';
}

export async function fetchUserProfile(uid: string): Promise<UserProfile | null> {
  const path = `users/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'users', uid));
    if (!snap.exists()) return null;
    const data = snap.data();
    return {
      id: uid,
      name: String(data.name || 'User'),
      email: String(data.email || ''),
      phoneNumber:
        typeof data.phoneNumber === 'string' && data.phoneNumber
          ? data.phoneNumber
          : undefined,
      ageGroup: VALID_AGE_GROUPS.includes(data.ageGroup) ? data.ageGroup : '18-21',
      lastPeriodStart: String(data.lastPeriodStart || '2026-11-15'),
      cycleLength: Number(data.cycleLength || 29),
      cycleLengthUnknown: Boolean(data.cycleLengthUnknown),
      periodDuration: Number(data.periodDuration || 5),
      authProvider: (data.authProvider as AuthProvider) || 'email',
      createdAt:
        data.createdAt instanceof Timestamp
          ? data.createdAt.toDate().toISOString()
          : new Date().toISOString(),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export function subscribeToUserProfile(
  uid: string,
  onProfile: (profile: UserProfile | null) => void,
  onError: (err: Error) => void
): () => void {
  const path = `users/${uid}`;
  return onSnapshot(
    doc(db, 'users', uid),
    (snap) => {
      if (!snap.exists()) {
        onProfile(null);
        return;
      }
      const data = snap.data();
      onProfile({
        id: uid,
        name: String(data.name || 'User'),
        email: String(data.email || ''),
        phoneNumber:
          typeof data.phoneNumber === 'string' && data.phoneNumber
            ? data.phoneNumber
            : undefined,
        ageGroup: VALID_AGE_GROUPS.includes(data.ageGroup) ? data.ageGroup : '18-21',
        lastPeriodStart: String(data.lastPeriodStart || '2026-11-15'),
        cycleLength: Number(data.cycleLength || 29),
        cycleLengthUnknown: Boolean(data.cycleLengthUnknown),
        periodDuration: Number(data.periodDuration || 5),
        authProvider: (data.authProvider as AuthProvider) || 'email',
        createdAt:
          data.createdAt instanceof Timestamp
            ? data.createdAt.toDate().toISOString()
            : new Date().toISOString(),
      });
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.GET, path);
      } catch (wrapped) {
        onError(wrapped as Error);
      }
    }
  );
}

export async function createUserProfileInFirestore(
  uid: string,
  profile: UserProfile
): Promise<void> {
  const path = `users/${uid}`;
  const provider: 'email' | 'google' | 'apple' | 'phone' =
    profile.authProvider === 'google' ||
    profile.authProvider === 'apple' ||
    profile.authProvider === 'phone'
      ? profile.authProvider
      : 'email';

  const payload: Record<string, unknown> = {
    uid,
    name: profile.name.trim().slice(0, 80) || 'User',
    email: profile.email.trim().slice(0, 160),
    ageGroup: VALID_AGE_GROUPS.includes(profile.ageGroup)
      ? profile.ageGroup
      : '18-21',
    lastPeriodStart: sanitizeDateKey(profile.lastPeriodStart),
    cycleLength: clampInt(profile.cycleLength || 29, 18, 60),
    cycleLengthUnknown: Boolean(profile.cycleLengthUnknown),
    periodDuration: clampInt(profile.periodDuration || 5, 2, 14),
    authProvider: provider,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  if (profile.phoneNumber && profile.phoneNumber.trim()) {
    payload.phoneNumber = profile.phoneNumber.trim().slice(0, 32);
  }

  try {
    await setDoc(doc(db, 'users', uid), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateUserProfileInFirestore(
  uid: string,
  profile: UserProfile
): Promise<void> {
  const path = `users/${uid}`;
  const payload: Record<string, unknown> = {
    name: profile.name.trim().slice(0, 80) || 'User',
    email: profile.email.trim().slice(0, 160),
    ageGroup: VALID_AGE_GROUPS.includes(profile.ageGroup)
      ? profile.ageGroup
      : '18-21',
    lastPeriodStart: sanitizeDateKey(profile.lastPeriodStart),
    cycleLength: clampInt(profile.cycleLength || 29, 18, 60),
    cycleLengthUnknown: Boolean(profile.cycleLengthUnknown),
    periodDuration: clampInt(profile.periodDuration || 5, 2, 14),
    updatedAt: serverTimestamp(),
  };

  if (profile.phoneNumber && profile.phoneNumber.trim()) {
    payload.phoneNumber = profile.phoneNumber.trim().slice(0, 32);
  }

  try {
    await updateDoc(doc(db, 'users', uid), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export function subscribeToUserLogs(
  uid: string,
  onLogs: (logs: Record<string, DayLog>) => void,
  onError: (err: Error) => void
): () => void {
  const path = `users/${uid}/logs`;
  const q = query(collection(db, 'users', uid, 'logs'), where('uid', '==', uid));

  return onSnapshot(
    q,
    (snapshot) => {
      const nextLogs: Record<string, DayLog> = {};
      snapshot.forEach((docSnap) => {
        const d = docSnap.data();
        const dateKey = String(d.date || docSnap.id);
        nextLogs[dateKey] = {
          date: dateKey,
          flow: VALID_FLOWS.includes(d.flow) ? d.flow : 'none',
          discharge:
            d.discharge && VALID_DISCHARGES.includes(d.discharge)
              ? d.discharge
              : null,
          symptoms: Array.isArray(d.symptoms)
            ? d.symptoms.filter((s: unknown): s is SymptomType =>
                typeof s === 'string' && VALID_SYMPTOMS.includes(s as SymptomType)
              )
            : [],
          note: typeof d.note === 'string' ? d.note : undefined,
        };
      });
      onLogs(nextLogs);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        onError(wrapped as Error);
      }
    }
  );
}

export async function upsertDayLogInFirestore(
  uid: string,
  dateKey: string,
  log: DayLog,
  alreadyExists: boolean
): Promise<void> {
  const cleanDate = sanitizeDateKey(dateKey);
  const path = `users/${uid}/logs/${cleanDate}`;
  const cleanSymptoms = (log.symptoms || [])
    .filter((s) => VALID_SYMPTOMS.includes(s))
    .slice(0, 4);
  const cleanFlow: FlowLevel = VALID_FLOWS.includes(log.flow) ? log.flow : 'none';
  const cleanDischarge: DischargeType | null =
    log.discharge && VALID_DISCHARGES.includes(log.discharge)
      ? log.discharge
      : null;

  try {
    if (alreadyExists) {
      const updatePayload: Record<string, unknown> = {
        flow: cleanFlow,
        discharge: cleanDischarge,
        symptoms: cleanSymptoms,
        updatedAt: serverTimestamp(),
      };
      if (typeof log.note === 'string') {
        updatePayload.note = log.note.slice(0, 500);
      }
      await updateDoc(doc(db, 'users', uid, 'logs', cleanDate), updatePayload);
    } else {
      const createPayload: Record<string, unknown> = {
        uid,
        date: cleanDate,
        flow: cleanFlow,
        discharge: cleanDischarge,
        symptoms: cleanSymptoms,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      if (typeof log.note === 'string') {
        createPayload.note = log.note.slice(0, 500);
      }
      await setDoc(doc(db, 'users', uid, 'logs', cleanDate), createPayload);
    }
  } catch (error) {
    handleFirestoreError(
      error,
      alreadyExists ? OperationType.UPDATE : OperationType.CREATE,
      path
    );
  }
}

export async function seedInitialLogsInFirestore(
  uid: string,
  logsMap: Record<string, DayLog>
): Promise<void> {
  const path = `users/${uid}/logs`;
  try {
    const batch = writeBatch(db);
    for (const [key, log] of Object.entries(logsMap)) {
      const cleanDate = sanitizeDateKey(key);
      const ref = doc(db, 'users', uid, 'logs', cleanDate);
      batch.set(ref, {
        uid,
        date: cleanDate,
        flow: VALID_FLOWS.includes(log.flow) ? log.flow : 'none',
        discharge:
          log.discharge && VALID_DISCHARGES.includes(log.discharge)
            ? log.discharge
            : null,
        symptoms: (log.symptoms || [])
          .filter((s) => VALID_SYMPTOMS.includes(s))
          .slice(0, 4),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export function subscribeToQuizHistory(
  uid: string,
  onHistory: (entries: QuizHistoryEntry[]) => void,
  onError: (err: Error) => void
): () => void {
  const path = `users/${uid}/quizHistory`;
  const q = query(
    collection(db, 'users', uid, 'quizHistory'),
    where('uid', '==', uid)
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const list: QuizHistoryEntry[] = [];
      snapshot.forEach((docSnap) => {
        const d = docSnap.data();
        const completedIso =
          d.completedAt instanceof Timestamp
            ? d.completedAt.toDate().toISOString()
            : new Date().toISOString();

        const answerCodes = Array.isArray(d.answerCodes) ? d.answerCodes : [];
        const answers = answerCodes.map((code: unknown, idx: number) => {
          const parts = String(code).split(':');
          return {
            questionIndex: Number(parts[0]?.replace('q', '')) || idx,
            optionIndex: Number(parts[1]) || 0,
            score: Number(parts[2]) || 0,
            vaginalFlag: parts[3] === '1',
          };
        });

        list.push({
          id: docSnap.id,
          completedAt: completedIso,
          totalScore: Number(d.totalScore || 0),
          level:
            d.level === 'moderate' || d.level === 'elevated' ? d.level : 'low',
          hasVaginalFlag: Boolean(d.hasVaginalFlag),
          answers,
        });
      });

      list.sort((a, b) => (a.completedAt < b.completedAt ? 1 : -1));
      onHistory(list);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        onError(wrapped as Error);
      }
    }
  );
}

export async function addQuizHistoryInFirestore(
  uid: string,
  entry: QuizHistoryEntry
): Promise<void> {
  const cleanId = entry.id.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 128) || `quiz-${Date.now()}`;
  const path = `users/${uid}/quizHistory/${cleanId}`;

  const answerCodes: string[] = [];
  for (let i = 0; i < 5; i++) {
    const a = entry.answers[i];
    if (a) {
      answerCodes.push(
        `q${i}:${a.optionIndex}:${a.score}:${a.vaginalFlag ? '1' : '0'}`.slice(0, 16)
      );
    } else {
      answerCodes.push(`q${i}:0:0:0`);
    }
  }

  try {
    await setDoc(doc(db, 'users', uid, 'quizHistory', cleanId), {
      uid,
      totalScore: clampInt(entry.totalScore, 0, 20),
      level:
        entry.level === 'moderate' || entry.level === 'elevated'
          ? entry.level
          : 'low',
      hasVaginalFlag: Boolean(entry.hasVaginalFlag),
      answerCodes,
      completedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}
