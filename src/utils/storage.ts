import type { DayLog, QuizHistoryEntry, UserProfile } from '../types/cycle';
import { addDays } from './cycleMath';

const ACCOUNTS_KEY = 'bloomcycle_accounts_v1';
const ACTIVE_ACCOUNT_KEY = 'bloomcycle_active_email_v1';
const LOGS_PREFIX = 'bloomcycle_logs_v1_';
const QUIZ_PREFIX = 'bloomcycle_quiz_v1_';

export async function hashPassword(password: string): Promise<string> {
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const msgBuffer = new TextEncoder().encode(password);
    const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
  }
  return btoa(password);
}

export function createDemoProfile(): UserProfile {
  return {
    id: 'demo-maya',
    name: 'Maya',
    email: 'maya@example.com',
    ageGroup: '18-21',
    lastPeriodStart: '2026-11-15',
    cycleLength: 29,
    periodDuration: 5,
    authProvider: 'demo',
    createdAt: '2026-10-17T08:00:00.000Z',
  };
}

export function createDemoLogs(): Record<string, DayLog> {
  return {
    '2026-10-17': { date: '2026-10-17', flow: 'medium', discharge: null, symptoms: ['cramps'] },
    '2026-10-18': { date: '2026-10-18', flow: 'heavy', discharge: null, symptoms: ['cramps', 'fatigue'] },
    '2026-10-19': { date: '2026-10-19', flow: 'medium', discharge: null, symptoms: ['bloating'] },
    '2026-10-20': { date: '2026-10-20', flow: 'light', discharge: null, symptoms: [] },
    '2026-10-21': { date: '2026-10-21', flow: 'light', discharge: null, symptoms: [] },
    '2026-10-31': { date: '2026-10-31', flow: 'none', discharge: 'clear', symptoms: [] },
    '2026-11-10': { date: '2026-11-10', flow: 'none', discharge: 'creamy', symptoms: ['acne'] },
    '2026-11-15': { date: '2026-11-15', flow: 'medium', discharge: null, symptoms: ['cramps'] },
    '2026-11-16': { date: '2026-11-16', flow: 'heavy', discharge: null, symptoms: ['cramps', 'fatigue'] },
    '2026-11-17': { date: '2026-11-17', flow: 'medium', discharge: null, symptoms: ['bloating'] },
    '2026-11-18': { date: '2026-11-18', flow: 'light', discharge: null, symptoms: [] },
    '2026-11-19': { date: '2026-11-19', flow: 'light', discharge: null, symptoms: [] },
    '2026-11-27': { date: '2026-11-27', flow: 'none', discharge: 'clear', symptoms: [] },
    '2026-11-30': { date: '2026-11-30', flow: 'none', discharge: 'clear', symptoms: [] },
  };
}

export function createInitialLogsForStart(lastPeriodStart: string): Record<string, DayLog> {
  return {
    [lastPeriodStart]: { date: lastPeriodStart, flow: 'medium', discharge: null, symptoms: ['cramps'] },
    [addDays(lastPeriodStart, 1)]: { date: addDays(lastPeriodStart, 1), flow: 'heavy', discharge: null, symptoms: ['cramps'] },
    [addDays(lastPeriodStart, 2)]: { date: addDays(lastPeriodStart, 2), flow: 'medium', discharge: null, symptoms: [] },
    [addDays(lastPeriodStart, 3)]: { date: addDays(lastPeriodStart, 3), flow: 'light', discharge: null, symptoms: [] },
    [addDays(lastPeriodStart, 4)]: { date: addDays(lastPeriodStart, 4), flow: 'light', discharge: null, symptoms: [] },
  };
}

export function getStoredAccounts(): Record<string, UserProfile> {
  try {
    const raw = localStorage.getItem(ACCOUNTS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function saveAccount(profile: UserProfile): void {
  const accounts = getStoredAccounts();
  accounts[profile.email.toLowerCase()] = profile;
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
  localStorage.setItem(ACTIVE_ACCOUNT_KEY, profile.email.toLowerCase());
}

export function getActiveProfile(): UserProfile | null {
  try {
    const email = localStorage.getItem(ACTIVE_ACCOUNT_KEY);
    if (!email) return null;
    const accounts = getStoredAccounts();
    return accounts[email.toLowerCase()] || null;
  } catch {
    return null;
  }
}

export function clearActiveSession(): void {
  localStorage.removeItem(ACTIVE_ACCOUNT_KEY);
}

export function getLogsForUser(email: string): Record<string, DayLog> {
  try {
    const raw = localStorage.getItem(LOGS_PREFIX + email.toLowerCase());
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore parse failure
  }
  return {};
}

export function saveLogsForUser(email: string, logs: Record<string, DayLog>): void {
  localStorage.setItem(LOGS_PREFIX + email.toLowerCase(), JSON.stringify(logs));
}

export function getQuizHistoryForUser(email: string): QuizHistoryEntry[] {
  try {
    const raw = localStorage.getItem(QUIZ_PREFIX + email.toLowerCase());
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveQuizHistoryForUser(email: string, history: QuizHistoryEntry[]): void {
  localStorage.setItem(QUIZ_PREFIX + email.toLowerCase(), JSON.stringify(history));
}
