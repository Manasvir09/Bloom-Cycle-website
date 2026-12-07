import React, { useEffect, useRef, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  RecaptchaVerifier,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPhoneNumber,
  signInWithPopup,
  signOut,
  updateProfile,
  type ConfirmationResult,
  type User as FirebaseUser,
} from 'firebase/auth';
import {
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Lock,
  MailCheck,
  Smartphone,
  X,
} from 'lucide-react';
import { appleProvider, auth, googleProvider } from '../firebase';
import type { AgeGroup, AuthProvider, UserProfile } from '../types/cycle';
import { BrandMark } from './BrandMark';

interface AuthScreenProps {
  firebaseUser: FirebaseUser | null;
  needsProfileOnboarding: boolean;
  onSaveNewFirebaseProfile: (profile: UserProfile) => Promise<void>;
  onEnterDemo: () => void;
  onRefreshVerifiedStatus: () => Promise<void>;
}

const AGE_GROUPS: { id: AgeGroup; label: string }[] = [
  { id: '13-17', label: '13–17' },
  { id: '18-21', label: '18–21' },
  { id: '22-25', label: '22–25' },
  { id: '26+', label: '26+' },
];

function formatAuthError(err: unknown): string {
  const code =
    typeof err === 'object' && err !== null && 'code' in err
      ? String((err as { code: string }).code)
      : '';
  switch (code) {
    case 'auth/popup-closed-by-user':
      return 'Sign-in window was closed before completing.';
    case 'auth/cancelled-popup-request':
      return 'Sign-in request was cancelled. Please try again.';
    case 'auth/popup-blocked':
      return 'Pop-up was blocked by your browser. Please allow pop-ups for this site.';
    case 'auth/operation-not-allowed':
      return 'This sign-in provider is not enabled in Firebase Console yet. Open Authentication → Sign-in method in your Firebase project to enable it, or use Continue with Google.';
    case 'auth/unauthorized-domain':
      return `This domain (${window.location.hostname}) needs to be added under Firebase Console → Authentication → Settings → Authorized domains.`;
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/invalid-phone-number':
      return 'Please enter a valid phone number with country code (e.g., +1 415 555 0199).';
    case 'auth/missing-phone-number':
      return 'Please enter your phone number including the country code.';
    case 'auth/invalid-verification-code':
      return 'The verification code is incorrect. Please check the SMS and try again.';
    case 'auth/code-expired':
      return 'That verification code expired. Please request a new SMS code.';
    case 'auth/captcha-check-failed':
      return 'Verification check failed. Please close and try again.';
    case 'auth/quota-exceeded':
      return 'SMS verification quota exceeded for today. Please try again later or use Google.';
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'Incorrect email or password. Please try again.';
    case 'auth/user-not-found':
      return 'No account found with that email. Switch to Create account to register.';
    case 'auth/weak-password':
      return 'Password must be at least 8 characters.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please wait a moment and try again.';
    default:
      return err instanceof Error ? err.message : 'Authentication failed. Please try again.';
  }
}

function formatDdMmYyyyInput(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 8);
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)}-${digits.slice(2)}`;
  return `${digits.slice(0, 2)}-${digits.slice(2, 4)}-${digits.slice(4)}`;
}

function parseDdMmYyyyToIso(value: string): string | null {
  const match = /^(\d{2})-(\d{2})-(\d{4})$/.exec(value.trim());
  if (!match) return null;
  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);
  if (month < 1 || month > 12 || year < 1950 || year > 2100) return null;
  const d = new Date(year, month - 1, day);
  if (
    d.getFullYear() !== year ||
    d.getMonth() !== month - 1 ||
    d.getDate() !== day
  ) {
    return null;
  }
  return `${String(year).padStart(4, '0')}-${String(month).padStart(
    2,
    '0'
  )}-${String(day).padStart(2, '0')}`;
}

export const AuthScreen: React.FC<AuthScreenProps> = ({
  firebaseUser,
  needsProfileOnboarding,
  onSaveNewFirebaseProfile,
  onEnterDemo,
  onRefreshVerifiedStatus,
}) => {
  const [mode, setMode] = useState<'login' | 'profile'>(
    needsProfileOnboarding ? 'profile' : 'login'
  );
  const [email, setEmail] = useState('');
  const [authStatus, setAuthStatus] = useState<string | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const [busyProvider, setBusyProvider] = useState<string | null>(null);

  // Email password modal state
  const [passwordModalMode, setPasswordModalMode] = useState<
    'signup' | 'signin' | null
  >(null);
  const [modalEmail, setModalEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [modalError, setModalError] = useState<string | null>(null);
  const [modalInfo, setModalInfo] = useState<string | null>(null);
  const [submittingAuth, setSubmittingAuth] = useState(false);

  // Create profile form state
  const todayRef = new Date();
  const [firstName, setFirstName] = useState('');
  const [ageGroup, setAgeGroup] = useState<AgeGroup>('18-21');
  const [lastPeriodStart, setLastPeriodStart] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [pickerYear, setPickerYear] = useState(todayRef.getFullYear());
  const [pickerMonth, setPickerMonth] = useState(todayRef.getMonth());
  const datePickerRef = useRef<HTMLDivElement | null>(null);
  const [cycleLengthVal, setCycleLengthVal] = useState('29');
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileError, setProfileError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Verification status state
  const [verificationBusy, setVerificationBusy] = useState(false);
  const [verificationNotice, setVerificationNotice] = useState<string | null>(null);
  const [showDisclaimer, setShowDisclaimer] = useState(false);

  // Phone sign-in modal state
  const [showPhoneModal, setShowPhoneModal] = useState(false);
  const [phoneInput, setPhoneInput] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [confirmationResult, setConfirmationResult] =
    useState<ConfirmationResult | null>(null);
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [phoneInfo, setPhoneInfo] = useState<string | null>(null);
  const [phoneBusy, setPhoneBusy] = useState(false);
  const recaptchaVerifierRef = useRef<RecaptchaVerifier | null>(null);

  const clearRecaptcha = () => {
    if (recaptchaVerifierRef.current) {
      try {
        recaptchaVerifierRef.current.clear();
      } catch {
        // ignore already-cleared verifier
      }
      recaptchaVerifierRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      clearRecaptcha();
    };
  }, []);

  useEffect(() => {
    if (needsProfileOnboarding && firebaseUser) {
      setMode('profile');
      if (!firstName && firebaseUser.displayName) {
        setFirstName(firebaseUser.displayName.split(' ')[0] || '');
      }
      if (firebaseUser.email) {
        setEmail(firebaseUser.email);
      }
    }
  }, [needsProfileOnboarding, firebaseUser, firstName]);

  useEffect(() => {
    if (!showDatePicker) return;
    const handleOutside = (e: MouseEvent) => {
      if (
        datePickerRef.current &&
        !datePickerRef.current.contains(e.target as Node)
      ) {
        setShowDatePicker(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowDatePicker(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [showDatePicker]);

  const openDatePicker = () => {
    const parsedIso = parseDdMmYyyyToIso(lastPeriodStart);
    if (parsedIso) {
      const [y, m] = parsedIso.split('-').map(Number);
      setPickerYear(y);
      setPickerMonth(m - 1);
    } else {
      const now = new Date();
      setPickerYear(now.getFullYear());
      setPickerMonth(now.getMonth());
    }
    setShowDatePicker(true);
  };

  const handleSelectPickerDate = (year: number, monthIndex: number, day: number) => {
    const formatted = `${String(day).padStart(2, '0')}-${String(
      monthIndex + 1
    ).padStart(2, '0')}-${String(year).padStart(4, '0')}`;
    setLastPeriodStart(formatted);
    setProfileError(null);
    setShowDatePicker(false);
  };

  const handleSocialClick = async (provider: 'Google' | 'Apple') => {
    setAuthError(null);
    setAuthStatus(null);
    setBusyProvider(provider);
    try {
      const authProviderObj =
        provider === 'Google' ? googleProvider : appleProvider;
      setAuthStatus(`Signing in with ${provider}...`);
      await signInWithPopup(auth, authProviderObj);
      setAuthStatus(null);
    } catch (err) {
      setAuthStatus(null);
      setAuthError(formatAuthError(err));
    } finally {
      setBusyProvider(null);
    }
  };

  const openPhoneModal = () => {
    setAuthError(null);
    setAuthStatus(null);
    setPhoneError(null);
    setPhoneInfo(null);
    setOtpCode('');
    setConfirmationResult(null);
    clearRecaptcha();
    setShowPhoneModal(true);
  };

  const closePhoneModal = () => {
    setShowPhoneModal(false);
    setConfirmationResult(null);
    setOtpCode('');
    setPhoneError(null);
    setPhoneInfo(null);
    clearRecaptcha();
  };

  const handleSendPhoneCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setPhoneError(null);
    setPhoneInfo(null);

    const normalized = phoneInput.replace(/[\s\-()]/g, '').trim();
    if (!/^\+[1-9]\d{6,14}$/.test(normalized)) {
      setPhoneError(
        'Enter your full phone number with country code starting with + (e.g., +14155550199 or +919876543210).'
      );
      return;
    }

    setPhoneBusy(true);
    try {
      clearRecaptcha();
      const verifier = new RecaptchaVerifier(auth, 'phone-recaptcha-container', {
        size: 'invisible',
      });
      recaptchaVerifierRef.current = verifier;
      const result = await signInWithPhoneNumber(auth, normalized, verifier);
      setConfirmationResult(result);
      setPhoneInfo(`We sent a 6-digit SMS code to ${normalized}.`);
    } catch (err) {
      clearRecaptcha();
      setPhoneError(formatAuthError(err));
    } finally {
      setPhoneBusy(false);
    }
  };

  const handleVerifyPhoneCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!confirmationResult) return;
    setPhoneError(null);

    const cleanCode = otpCode.replace(/\s+/g, '').trim();
    if (cleanCode.length < 4) {
      setPhoneError('Please enter the verification code sent to your phone.');
      return;
    }

    setPhoneBusy(true);
    try {
      await confirmationResult.confirm(cleanCode);
      closePhoneModal();
    } catch (err) {
      setPhoneError(formatAuthError(err));
    } finally {
      setPhoneBusy(false);
    }
  };

  const handleEmailFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    const trimmed = email.trim().toLowerCase();
    if (!trimmed) return;
    setModalEmail(trimmed);
    setPassword('');
    setConfirmPassword('');
    setShowPassword(false);
    setModalError(null);
    setModalInfo(null);
    setPasswordModalMode('signup');
  };

  const handlePasswordModalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setModalError(null);
    setModalInfo(null);

    if (passwordModalMode === 'signup') {
      if (password.length < 8) {
        setModalError('Password must be at least 8 characters.');
        return;
      }
      if (password !== confirmPassword) {
        setModalError('Passwords do not match. Please try again.');
        return;
      }
      setSubmittingAuth(true);
      try {
        const cred = await createUserWithEmailAndPassword(
          auth,
          modalEmail,
          password
        );
        try {
          await sendEmailVerification(cred.user);
        } catch {
          // non-fatal if rate limited
        }
        setPasswordModalMode(null);
      } catch (err) {
        const code =
          typeof err === 'object' && err !== null && 'code' in err
            ? String((err as { code: string }).code)
            : '';
        if (code === 'auth/email-already-in-use') {
          setPasswordModalMode('signin');
          setModalInfo(
            'This email already has an account. Enter your password to sign in.'
          );
        } else {
          setModalError(formatAuthError(err));
        }
      } finally {
        setSubmittingAuth(false);
      }
      return;
    }

    // Sign in mode
    setSubmittingAuth(true);
    try {
      await signInWithEmailAndPassword(auth, modalEmail, password);
      setPasswordModalMode(null);
    } catch (err) {
      setModalError(formatAuthError(err));
    } finally {
      setSubmittingAuth(false);
    }
  };

  const handleForgotPassword = async () => {
    setModalError(null);
    setModalInfo(null);
    try {
      await sendPasswordResetEmail(auth, modalEmail);
      setModalInfo(`Password reset link sent to ${modalEmail}.`);
    } catch (err) {
      setModalError(formatAuthError(err));
    }
  };

  const handleResendVerification = async () => {
    if (!firebaseUser) return;
    setVerificationBusy(true);
    setVerificationNotice(null);
    try {
      await sendEmailVerification(firebaseUser);
      setVerificationNotice(`Verification link re-sent to ${firebaseUser.email}.`);
    } catch (err) {
      setVerificationNotice(formatAuthError(err));
    } finally {
      setVerificationBusy(false);
    }
  };

  const handleCheckVerified = async () => {
    setVerificationBusy(true);
    setVerificationNotice(null);
    try {
      await onRefreshVerifiedStatus();
      if (auth.currentUser && !auth.currentUser.emailVerified) {
        setVerificationNotice(
          'Email is not verified yet. Please click the link in your inbox, then tap check again.'
        );
      }
    } catch (err) {
      setVerificationNotice(formatAuthError(err));
    } finally {
      setVerificationBusy(false);
    }
  };

  const handleCreateProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileError(null);

    if (!firebaseUser) {
      setMode('login');
      setAuthError('First sign in with Google, Apple, or Email to create your profile.');
      return;
    }

    const isoLastPeriod = parseDdMmYyyyToIso(lastPeriodStart);
    if (!isoLastPeriod) {
      setProfileError(
        'Please enter your last period start date in dd-mm-yyyy format.'
      );
      return;
    }

    const cleanName = firstName.trim() || 'Maya';
    const isUnknown = cycleLengthVal === 'unknown';
    const numericCycle = isUnknown ? 28 : Number(cycleLengthVal) || 29;
    const isPhoneProvider =
      Boolean(firebaseUser.phoneNumber) ||
      firebaseUser.providerData.some((p) => p.providerId === 'phone');
    const providerId = firebaseUser.providerData[0]?.providerId || 'password';
    const authProvider: AuthProvider = isPhoneProvider
      ? 'phone'
      : providerId === 'google.com'
      ? 'google'
      : providerId === 'apple.com'
      ? 'apple'
      : 'email';

    const newProfile: UserProfile = {
      id: firebaseUser.uid,
      name: cleanName,
      email: firebaseUser.email || (isPhoneProvider ? '' : email || 'user@example.com'),
      ...(firebaseUser.phoneNumber ? { phoneNumber: firebaseUser.phoneNumber } : {}),
      ageGroup,
      lastPeriodStart: isoLastPeriod,
      cycleLength: numericCycle,
      cycleLengthUnknown: isUnknown,
      periodDuration: 5,
      authProvider,
      createdAt: new Date().toISOString(),
    };

    setSavingProfile(true);
    try {
      if (!firebaseUser.displayName) {
        await updateProfile(firebaseUser, { displayName: cleanName }).catch(
          () => {}
        );
      }
      setSuccessMsg(
        `Welcome, ${cleanName}! Saving your ${numericCycle}-day cycle calendar...`
      );
      await onSaveNewFirebaseProfile(newProfile);
    } catch (err) {
      setSuccessMsg(null);
      setProfileError(
        err instanceof Error ? err.message : 'Unable to save profile.'
      );
    } finally {
      setSavingProfile(false);
    }
  };

  const isPhoneAccount =
    firebaseUser !== null &&
    (Boolean(firebaseUser.phoneNumber) ||
      firebaseUser.providerData.some((p) => p.providerId === 'phone'));

  const showEmailVerificationGate =
    firebaseUser !== null && !firebaseUser.emailVerified && !isPhoneAccount;

  return (
    <div className="min-h-screen flex flex-col justify-between bg-surface px-6 py-8">
      {/* Top Brand Header */}
      <header className="max-w-[1200px] w-full mx-auto flex items-center justify-between gap-4">
        <BrandMark />
        <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-container-low border border-outline-variant text-on-surface-variant px-4 py-1 shrink-0">
          <Lock className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
          <span className="font-label text-[12px] font-bold tracking-[0.3px]">
            Private
          </span>
        </span>
      </header>

      {/* Centered Auth & Profile Card */}
      <main className="w-full max-w-[460px] mx-auto my-8 flex flex-col gap-6">
        {showEmailVerificationGate ? (
          <section className="rounded-[24px] bg-surface-container-lowest border border-outline-variant p-8 flex flex-col gap-5 text-center">
            <div className="w-12 h-12 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center mx-auto">
              <MailCheck className="w-6 h-6" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-1.5">
              <h1 className="font-headline font-semibold text-[28px] leading-8 text-on-surface">
                Verify your email
              </h1>
              <p className="font-body text-[14px] leading-5 text-on-surface-variant text-pretty">
                We sent a verification link to{' '}
                <span className="font-mono text-on-surface">
                  {firebaseUser.email}
                </span>
                . Click the link in your inbox to protect and unlock your private cycle data.
              </p>
            </div>

            {verificationNotice && (
              <p
                className="font-body text-[13px] text-primary bg-surface-container-low rounded-[12px] p-3"
                role="status"
              >
                {verificationNotice}
              </p>
            )}

            <div className="flex flex-col gap-2">
              <button
                type="button"
                disabled={verificationBusy}
                onClick={handleCheckVerified}
                className="w-full min-h-[44px] rounded-full bg-primary text-on-primary px-6 py-2 font-label text-[14px] font-bold hover:bg-primary-container transition-colors disabled:opacity-60"
              >
                {verificationBusy
                  ? 'Checking...'
                  : "I've verified my email — Continue"}
              </button>
              <button
                type="button"
                disabled={verificationBusy}
                onClick={handleResendVerification}
                className="w-full min-h-[44px] rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface px-6 py-2 font-label text-[14px] font-bold hover:bg-surface-container-low transition-colors"
              >
                Resend verification email
              </button>
              <button
                type="button"
                onClick={() => signOut(auth)}
                className="font-label text-[13px] font-bold text-on-surface-variant hover:text-on-surface py-2"
              >
                Use another sign-in method
              </button>
            </div>
          </section>
        ) : (
          <>
            {/* Mode Switcher Pills */}
            <div
              className="grid grid-cols-2 gap-1 rounded-full bg-surface-container-low border border-outline-variant p-1"
              role="tablist"
              aria-label="Account mode"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'login'}
                onClick={() => setMode('login')}
                className={`rounded-full py-2 px-4 font-label text-[14px] font-bold tracking-[0.25px] transition-colors duration-150 whitespace-nowrap ${
                  mode === 'login'
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Sign in
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'profile'}
                onClick={() => setMode('profile')}
                className={`rounded-full py-2 px-4 font-label text-[14px] font-bold tracking-[0.25px] transition-colors duration-150 whitespace-nowrap ${
                  mode === 'profile'
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Create profile
              </button>
            </div>

            {/* STEP 1: Login Card */}
            {mode === 'login' && (
              <section className="rounded-[24px] bg-surface-container-lowest border border-outline-variant p-8 flex flex-col gap-6">
                <header className="flex flex-col gap-1 text-center">
                  <h1 className="font-headline font-semibold text-[26px] lg:text-[34px] leading-[1.2] tracking-[-0.25px] text-on-surface text-balance">
                    Welcome back
                  </h1>
                  <p className="font-body text-[14px] leading-5 text-on-surface-variant text-pretty">
                    Track your periods, predict next month, and check PCOS &amp; vaginal health.
                  </p>
                </header>

                {/* Social Sign-In Options: Google & Apple */}
                <div className="flex flex-col gap-2">
                  <button
                    type="button"
                    disabled={busyProvider !== null}
                    onClick={() => handleSocialClick('Google')}
                    className="w-full min-h-[44px] inline-flex items-center justify-center gap-2.5 rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface px-6 py-2 font-label text-[14px] font-bold tracking-[0.25px] transition-colors duration-150 hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-60"
                  >
                    <svg
                      className="w-5 h-5 shrink-0"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        fill="#4285F4"
                        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
                      />
                    </svg>
                    <span>
                      {busyProvider === 'Google'
                        ? 'Connecting Google...'
                        : 'Continue with Google'}
                    </span>
                  </button>

                  <button
                    type="button"
                    disabled={busyProvider !== null}
                    onClick={() => handleSocialClick('Apple')}
                    className="w-full min-h-[44px] inline-flex items-center justify-center gap-2.5 rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface px-6 py-2 font-label text-[14px] font-bold tracking-[0.25px] transition-colors duration-150 hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-60"
                  >
                    <svg
                      className="w-5 h-5 shrink-0 fill-current"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                    </svg>
                    <span>
                      {busyProvider === 'Apple'
                        ? 'Connecting Apple...'
                        : 'Continue with Apple'}
                    </span>
                  </button>

                  <button
                    type="button"
                    disabled={busyProvider !== null}
                    onClick={openPhoneModal}
                    className="w-full min-h-[44px] inline-flex items-center justify-center gap-2.5 rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface px-6 py-2 font-label text-[14px] font-bold tracking-[0.25px] transition-colors duration-150 hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-60"
                  >
                    <Smartphone className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                    <span>Continue with phone</span>
                  </button>
                </div>

                {/* Divider */}
                <div className="flex items-center gap-4">
                  <div className="flex-1 h-px bg-outline-variant" />
                  <span className="font-label text-[12px] font-bold tracking-[0.3px] text-on-surface-variant whitespace-nowrap">
                    or continue with email
                  </span>
                  <div className="flex-1 h-px bg-outline-variant" />
                </div>

                {/* Email Form */}
                <form
                  onSubmit={handleEmailFormSubmit}
                  className="flex flex-col gap-4"
                >
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="email-input"
                      className="font-label text-[12px] font-bold tracking-[0.3px] text-on-surface"
                    >
                      Email address
                    </label>
                    <input
                      id="email-input"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="maya@example.com"
                      className="w-full min-h-[44px] rounded-[12px] border border-outline-variant bg-surface-container-low px-4 py-2 font-body text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-6 py-2 font-label text-[14px] font-bold tracking-[0.25px] transition-colors duration-150 hover:bg-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <span>Continue with email</span>
                  </button>
                </form>

                {authStatus && (
                  <p
                    className="text-center font-body text-[14px] text-primary"
                    role="status"
                  >
                    {authStatus}
                  </p>
                )}

                {authError && (
                  <p
                    className="text-center font-body text-[13px] text-blood-red bg-blood-red-container/40 rounded-[12px] p-3"
                    role="alert"
                  >
                    {authError}
                  </p>
                )}

                <div className="pt-2 border-t border-outline-variant text-center">
                  <button
                    type="button"
                    onClick={onEnterDemo}
                    className="font-label text-[13px] font-bold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-primary rounded px-2 py-1"
                  >
                    Explore sample calendar as Maya
                  </button>
                </div>
              </section>
            )}

            {/* STEP 2: Create Profile Panel */}
            {mode === 'profile' && (
              <section className="rounded-[24px] bg-surface-container-lowest border border-outline-variant p-8 flex flex-col gap-6">
                <header className="flex flex-col gap-1">
                  <span className="font-label text-[12px] font-bold tracking-[0.3px] text-primary">
                    Personalize your tracker
                  </span>
                  <h1 className="font-headline font-semibold text-[26px] lg:text-[34px] leading-[1.2] tracking-[-0.25px] text-on-surface text-balance">
                    Create your profile
                  </h1>
                  <p className="font-body text-[14px] leading-5 text-on-surface-variant text-pretty">
                    We use this to predict next month&apos;s dates and tailor your PCOS &amp; cycle insights.
                  </p>
                </header>

                {!firebaseUser && (
                  <div className="rounded-[16px] bg-surface-container-low border border-outline-variant p-4 flex items-center justify-between gap-3">
                    <p className="font-body text-[13px] text-on-surface-variant">
                      Sign in with Google, Apple, or Email first to save your profile privately.
                    </p>
                    <button
                      type="button"
                      onClick={() => setMode('login')}
                      className="rounded-full bg-secondary-container text-on-secondary-container px-4 py-1.5 font-label text-[12px] font-bold whitespace-nowrap shrink-0"
                    >
                      Sign in
                    </button>
                  </div>
                )}

                <form
                  onSubmit={handleCreateProfileSubmit}
                  className="flex flex-col gap-4"
                >
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="profile-name"
                      className="font-label text-[12px] font-bold tracking-[0.3px] text-on-surface"
                    >
                      First name
                    </label>
                    <input
                      id="profile-name"
                      type="text"
                      required
                      maxLength={80}
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="Maya"
                      className="w-full min-h-[44px] rounded-[12px] border border-outline-variant bg-surface-container-low px-4 py-2 font-body text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <span className="font-label text-[12px] font-bold tracking-[0.3px] text-on-surface">
                      Age group
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {AGE_GROUPS.map((group) => {
                        const active = ageGroup === group.id;
                        return (
                          <button
                            key={group.id}
                            type="button"
                            onClick={() => setAgeGroup(group.id)}
                            className={`min-h-[36px] rounded-full border px-4 py-1 font-label text-[12px] font-bold tracking-[0.3px] transition-colors duration-150 whitespace-nowrap ${
                              active
                                ? 'border-primary bg-secondary-container text-on-secondary-container'
                                : 'border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low'
                            }`}
                          >
                            {group.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5 relative" ref={datePickerRef}>
                      <label
                        htmlFor="last-period-date"
                        className="font-label text-[12px] font-bold tracking-[0.3px] text-on-surface"
                      >
                        Last period start
                      </label>
                      <div className="relative flex items-center">
                        <input
                          id="last-period-date"
                          type="text"
                          inputMode="numeric"
                          required
                          maxLength={10}
                          pattern="\d{2}-\d{2}-\d{4}"
                          value={lastPeriodStart}
                          onFocus={openDatePicker}
                          onChange={(e) => {
                            const formatted = formatDdMmYyyyInput(e.target.value);
                            setLastPeriodStart(formatted);
                            const iso = parseDdMmYyyyToIso(formatted);
                            if (iso) {
                              const [y, m] = iso.split('-').map(Number);
                              setPickerYear(y);
                              setPickerMonth(m - 1);
                            }
                          }}
                          placeholder="dd-mm-yyyy"
                          className="w-full min-h-[44px] rounded-[12px] border border-outline-variant bg-surface-container-low pl-4 pr-10 py-2 font-mono text-[13px] text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                        />
                        <button
                          type="button"
                          aria-label={
                            showDatePicker
                              ? 'Close calendar picker'
                              : 'Open calendar picker'
                          }
                          aria-expanded={showDatePicker}
                          onClick={() => {
                            if (showDatePicker) {
                              setShowDatePicker(false);
                            } else {
                              openDatePicker();
                            }
                          }}
                          className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-[8px] inline-flex items-center justify-center text-on-surface-variant hover:bg-surface-container hover:text-primary transition-colors"
                        >
                          <Calendar className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>

                      {showDatePicker && (() => {
                        const monthNames = [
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
                        const currentYear = new Date().getFullYear();
                        const years = Array.from(
                          { length: 12 },
                          (_, i) => currentYear + 1 - i
                        );
                        const firstWeekday = new Date(
                          pickerYear,
                          pickerMonth,
                          1
                        ).getDay();
                        const daysInMonth = new Date(
                          pickerYear,
                          pickerMonth + 1,
                          0
                        ).getDate();
                        const selectedIso = parseDdMmYyyyToIso(lastPeriodStart);
                        const now = new Date();
                        const todayIso = `${String(now.getFullYear()).padStart(
                          4,
                          '0'
                        )}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
                          now.getDate()
                        ).padStart(2, '0')}`;

                        const goPrevMonth = () => {
                          if (pickerMonth === 0) {
                            setPickerMonth(11);
                            setPickerYear((y) => y - 1);
                          } else {
                            setPickerMonth((m) => m - 1);
                          }
                        };

                        const goNextMonth = () => {
                          if (pickerMonth === 11) {
                            setPickerMonth(0);
                            setPickerYear((y) => y + 1);
                          } else {
                            setPickerMonth((m) => m + 1);
                          }
                        };

                        return (
                          <div
                            role="dialog"
                            aria-label="Choose last period start date"
                            className="absolute left-0 top-[calc(100%+6px)] z-30 w-[288px] rounded-[20px] bg-surface-container-lowest border border-outline-variant p-3.5 shadow-lg flex flex-col gap-3"
                          >
                            <div className="flex items-center justify-between gap-1">
                              <button
                                type="button"
                                aria-label="Previous month"
                                onClick={goPrevMonth}
                                className="w-8 h-8 rounded-full inline-flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface"
                              >
                                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                              </button>

                              <div className="flex items-center gap-1.5">
                                <select
                                  aria-label="Month"
                                  value={pickerMonth}
                                  onChange={(e) =>
                                    setPickerMonth(Number(e.target.value))
                                  }
                                  className="rounded-[8px] border border-outline-variant bg-surface-container-low px-2 py-1 font-label text-[12px] font-bold text-on-surface focus:outline-none focus:border-primary"
                                >
                                  {monthNames.map((mName, idx) => (
                                    <option key={mName} value={idx}>
                                      {mName}
                                    </option>
                                  ))}
                                </select>
                                <select
                                  aria-label="Year"
                                  value={pickerYear}
                                  onChange={(e) =>
                                    setPickerYear(Number(e.target.value))
                                  }
                                  className="rounded-[8px] border border-outline-variant bg-surface-container-low px-2 py-1 font-mono text-[12px] text-on-surface focus:outline-none focus:border-primary"
                                >
                                  {years.map((yr) => (
                                    <option key={yr} value={yr}>
                                      {yr}
                                    </option>
                                  ))}
                                </select>
                              </div>

                              <button
                                type="button"
                                aria-label="Next month"
                                onClick={goNextMonth}
                                className="w-8 h-8 rounded-full inline-flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface"
                              >
                                <ChevronRight className="w-4 h-4" aria-hidden="true" />
                              </button>
                            </div>

                            <div className="grid grid-cols-7 gap-1 text-center">
                              {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(
                                (wd) => (
                                  <span
                                    key={wd}
                                    className="font-label text-[11px] font-bold text-on-surface-variant py-1"
                                  >
                                    {wd}
                                  </span>
                                )
                              )}
                              {Array.from({ length: firstWeekday }).map((_, i) => (
                                <span key={`empty-${i}`} />
                              ))}
                              {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(
                                (day) => {
                                  const cellIso = `${String(pickerYear).padStart(
                                    4,
                                    '0'
                                  )}-${String(pickerMonth + 1).padStart(
                                    2,
                                    '0'
                                  )}-${String(day).padStart(2, '0')}`;
                                  const isSelected = selectedIso === cellIso;
                                  const isToday = todayIso === cellIso;
                                  return (
                                    <button
                                      key={day}
                                      type="button"
                                      onClick={() =>
                                        handleSelectPickerDate(
                                          pickerYear,
                                          pickerMonth,
                                          day
                                        )
                                      }
                                      className={`h-8 w-full rounded-[10px] font-mono text-[12px] transition-colors ${
                                        isSelected
                                          ? 'bg-primary text-on-primary font-bold'
                                          : isToday
                                          ? 'border border-primary/50 text-primary font-bold hover:bg-secondary-container/60'
                                          : 'text-on-surface hover:bg-surface-container-low'
                                      }`}
                                    >
                                      {day}
                                    </button>
                                  );
                                }
                              )}
                            </div>

                            <div className="flex items-center justify-between pt-2 border-t border-outline-variant">
                              <button
                                type="button"
                                onClick={() => {
                                  setLastPeriodStart('');
                                  setShowDatePicker(false);
                                }}
                                className="font-label text-[12px] font-bold text-on-surface-variant hover:text-on-surface px-2 py-1"
                              >
                                Clear
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  handleSelectPickerDate(
                                    now.getFullYear(),
                                    now.getMonth(),
                                    now.getDate()
                                  )
                                }
                                className="font-label text-[12px] font-bold text-primary hover:underline px-2 py-1"
                              >
                                Today
                              </button>
                            </div>
                          </div>
                        );
                      })()}
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="cycle-length-select"
                        className="font-label text-[12px] font-bold tracking-[0.3px] text-on-surface"
                      >
                        Average cycle
                      </label>
                      <select
                        id="cycle-length-select"
                        value={cycleLengthVal}
                        onChange={(e) => setCycleLengthVal(e.target.value)}
                        className="w-full min-h-[44px] rounded-[12px] border border-outline-variant bg-surface-container-low px-4 py-2 font-body text-[14px] text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                      >
                        <option value="28">28 days</option>
                        <option value="29">29 days</option>
                        <option value="30">30 days</option>
                        <option value="32">32 days</option>
                        <option value="unknown">Not sure yet</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={savingProfile}
                    className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-6 py-2 font-label text-[14px] font-bold tracking-[0.25px] transition-colors duration-150 hover:bg-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary mt-1 disabled:opacity-60"
                  >
                    <span>
                      {savingProfile
                        ? 'Saving profile...'
                        : 'Save profile & open calendar'}
                    </span>
                  </button>
                </form>

                {profileError && (
                  <p
                    className="font-body text-[13px] text-blood-red bg-blood-red-container/40 rounded-[12px] p-3"
                    role="alert"
                  >
                    {profileError}
                  </p>
                )}

                {successMsg && (
                  <div
                    className="rounded-[16px] bg-tertiary-container text-on-tertiary-container p-4 flex items-center gap-2"
                    role="status"
                  >
                    <CheckCircle2
                      className="w-5 h-5 shrink-0"
                      aria-hidden="true"
                    />
                    <p className="font-body text-[14px]">{successMsg}</p>
                  </div>
                )}
              </section>
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="max-w-[1200px] w-full mx-auto text-center flex flex-col items-center gap-1">
        <p className="font-body text-[14px] text-on-surface-variant text-balance">
          BloomCycle • Private cycle &amp; PCOS care
        </p>
        <p className="font-body text-[11px] leading-4 text-on-surface-variant/70 text-balance">
          Estimates are not medical advice and no liability is assumed.{' '}
          <button
            type="button"
            onClick={() => setShowDisclaimer(true)}
            className="underline underline-offset-2 hover:text-on-surface focus-visible:outline-2 focus-visible:outline-primary rounded"
          >
            Legal disclaimer
          </button>
        </p>
      </footer>

      {/* Set Password / Sign In Password Modal */}
      {passwordModalMode && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-inverse-surface/40 p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="password-modal-title"
        >
          <div className="w-full max-w-[420px] rounded-[24px] bg-surface-container-lowest border border-outline-variant p-8 flex flex-col gap-4">
            <header className="flex items-start justify-between gap-2">
              <div className="flex flex-col gap-1.5">
                <span className="inline-flex items-center self-start rounded-full bg-secondary-container text-on-secondary-container px-4 py-1 font-mono text-[13px] font-medium">
                  {modalEmail}
                </span>
                <h2
                  id="password-modal-title"
                  className="font-headline font-semibold text-[26px] leading-8 text-on-surface"
                >
                  {passwordModalMode === 'signup'
                    ? 'Set your password'
                    : 'Sign in with password'}
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close password window"
                onClick={() => setPasswordModalMode(null)}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </header>

            <p className="font-body text-[14px] text-on-surface-variant">
              {passwordModalMode === 'signup'
                ? 'Create a password to keep your cycle dates and PCOS check private.'
                : 'Enter your password to unlock your private BloomCycle calendar.'}
            </p>

            {modalInfo && (
              <p
                className="font-body text-[13px] text-primary bg-surface-container-low rounded-[12px] p-3"
                role="status"
              >
                {modalInfo}
              </p>
            )}

            <form
              onSubmit={handlePasswordModalSubmit}
              className="flex flex-col gap-4"
            >
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="new-password"
                  className="font-label text-[12px] font-bold tracking-[0.3px] text-on-surface"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="new-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={8}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="At least 8 characters"
                    className="w-full min-h-[44px] rounded-[12px] border border-outline-variant bg-surface-container-low px-4 py-2 pr-10 font-body text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface p-1.5"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Eye className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              {passwordModalMode === 'signup' && (
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="confirm-password"
                    className="font-label text-[12px] font-bold tracking-[0.3px] text-on-surface"
                  >
                    Confirm password
                  </label>
                  <input
                    id="confirm-password"
                    type="password"
                    required
                    minLength={8}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter your password"
                    className="w-full min-h-[44px] rounded-[12px] border border-outline-variant bg-surface-container-low px-4 py-2 font-body text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </div>
              )}

              {modalError && (
                <p
                  className="font-label text-[12px] font-bold text-blood-red"
                  role="alert"
                >
                  {modalError}
                </p>
              )}

              <button
                type="submit"
                disabled={submittingAuth}
                className="w-full min-h-[44px] inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-6 py-2 font-label text-[14px] font-bold tracking-[0.25px] transition-colors duration-150 hover:bg-primary-container disabled:opacity-60"
              >
                <span>
                  {submittingAuth
                    ? 'Please wait...'
                    : passwordModalMode === 'signup'
                    ? 'Save password & create profile'
                    : 'Sign in'}
                </span>
              </button>

              <div className="flex items-center justify-between gap-2 text-[12px]">
                <button
                  type="button"
                  onClick={() => {
                    setModalError(null);
                    setModalInfo(null);
                    setPasswordModalMode(
                      passwordModalMode === 'signup' ? 'signin' : 'signup'
                    );
                  }}
                  className="font-label font-bold text-primary hover:underline"
                >
                  {passwordModalMode === 'signup'
                    ? 'Already have an account? Sign in'
                    : 'New here? Create account'}
                </button>
                {passwordModalMode === 'signin' && (
                  <button
                    type="button"
                    onClick={handleForgotPassword}
                    className="font-label font-bold text-on-surface-variant hover:text-on-surface"
                  >
                    Forgot password?
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Phone Number & SMS OTP Verification Modal */}
      {showPhoneModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-inverse-surface/40 p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="phone-modal-title"
        >
          <div className="w-full max-w-[420px] rounded-[24px] bg-surface-container-lowest border border-outline-variant p-8 flex flex-col gap-4">
            <header className="flex items-start justify-between gap-2">
              <div className="flex flex-col gap-1">
                <span className="font-label text-[12px] font-bold tracking-[0.3px] text-primary">
                  SMS Verification
                </span>
                <h2
                  id="phone-modal-title"
                  className="font-headline font-semibold text-[26px] leading-8 text-on-surface"
                >
                  {confirmationResult ? 'Enter SMS code' : 'Sign in with phone'}
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close phone sign-in window"
                onClick={closePhoneModal}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </header>

            <p className="font-body text-[14px] text-on-surface-variant">
              {confirmationResult
                ? 'Enter the 6-digit code sent to your mobile number to continue.'
                : 'Enter your mobile number with country code to receive a one-time SMS verification code.'}
            </p>

            {phoneInfo && (
              <p
                className="font-body text-[13px] text-primary bg-surface-container-low rounded-[12px] p-3"
                role="status"
              >
                {phoneInfo}
              </p>
            )}

            {!confirmationResult ? (
              <form
                onSubmit={handleSendPhoneCode}
                className="flex flex-col gap-4"
              >
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="phone-number-input"
                    className="font-label text-[12px] font-bold tracking-[0.3px] text-on-surface"
                  >
                    Phone number
                  </label>
                  <input
                    id="phone-number-input"
                    type="tel"
                    required
                    value={phoneInput}
                    onChange={(e) => setPhoneInput(e.target.value)}
                    placeholder="+1 415 555 0199"
                    className="w-full min-h-[44px] rounded-[12px] border border-outline-variant bg-surface-container-low px-4 py-2 font-mono text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                  <span className="font-body text-[12px] text-on-surface-variant">
                    Include your country code (for example, +1 or +91).
                  </span>
                </div>

                {phoneError && (
                  <p
                    className="font-label text-[12px] font-bold text-blood-red"
                    role="alert"
                  >
                    {phoneError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={phoneBusy}
                  className="w-full min-h-[44px] inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-6 py-2 font-label text-[14px] font-bold tracking-[0.25px] transition-colors duration-150 hover:bg-primary-container disabled:opacity-60"
                >
                  <span>{phoneBusy ? 'Sending SMS code...' : 'Send verification code'}</span>
                </button>
              </form>
            ) : (
              <form
                onSubmit={handleVerifyPhoneCode}
                className="flex flex-col gap-4"
              >
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="phone-otp-input"
                    className="font-label text-[12px] font-bold tracking-[0.3px] text-on-surface"
                  >
                    6-digit code
                  </label>
                  <input
                    id="phone-otp-input"
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    required
                    maxLength={8}
                    value={otpCode}
                    onChange={(e) =>
                      setOtpCode(e.target.value.replace(/\D/g, ''))
                    }
                    placeholder="123456"
                    className="w-full min-h-[44px] rounded-[12px] border border-outline-variant bg-surface-container-low px-4 py-2 font-mono text-[16px] tracking-[0.25em] text-center text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </div>

                {phoneError && (
                  <p
                    className="font-label text-[12px] font-bold text-blood-red"
                    role="alert"
                  >
                    {phoneError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={phoneBusy}
                  className="w-full min-h-[44px] inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-6 py-2 font-label text-[14px] font-bold tracking-[0.25px] transition-colors duration-150 hover:bg-primary-container disabled:opacity-60"
                >
                  <span>{phoneBusy ? 'Verifying...' : 'Verify & continue'}</span>
                </button>

                <button
                  type="button"
                  disabled={phoneBusy}
                  onClick={() => {
                    setConfirmationResult(null);
                    setOtpCode('');
                    setPhoneError(null);
                    setPhoneInfo(null);
                    clearRecaptcha();
                  }}
                  className="font-label text-[12px] font-bold text-primary hover:underline text-center"
                >
                  Change phone number or resend code
                </button>
              </form>
            )}

            <div id="phone-recaptcha-container" />
          </div>
        </div>
      )}

      {/* Legal & Portfolio Disclaimer Modal */}
      {showDisclaimer && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-inverse-surface/40 p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="disclaimer-modal-title"
        >
          <div className="w-full max-w-[460px] rounded-[24px] bg-surface-container-lowest border border-outline-variant p-8 flex flex-col gap-4">
            <header className="flex items-start justify-between gap-2">
              <div className="flex flex-col gap-1">
                <span className="font-label text-[12px] font-bold tracking-[0.3px] text-primary">
                  Terms &amp; Notice
                </span>
                <h2
                  id="disclaimer-modal-title"
                  className="font-headline font-semibold text-[26px] leading-8 text-on-surface"
                >
                  Legal &amp; Portfolio Disclaimer
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close legal disclaimer"
                onClick={() => setShowDisclaimer(false)}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </header>

            <div className="flex flex-col gap-3 font-body text-[13px] leading-5 text-on-surface-variant">
              <p>
                <strong className="text-on-surface">Portfolio Demonstration:</strong>{' '}
                BloomCycle is an example web application built for a freelancing portfolio to showcase user interface design and interactive functionality.
              </p>
              <p>
                <strong className="text-on-surface">Not Medical Advice:</strong>{' '}
                All menstrual cycle predictions, fertile window estimates, PCOS/PCOD quiz indicators, and vaginal health information provided on this site are for general informational and demonstration purposes only. They are not medical advice, diagnosis, treatment, or a method of contraception.
              </p>
              <p>
                <strong className="text-on-surface">No Warranty or Liability:</strong>{' '}
                Content and predictions may be inaccurate or incomplete. This website is provided &ldquo;as is&rdquo; without warranties of any kind. By using this site, you agree that the creator and owner shall not be held responsible or liable for any errors, wrong predictions, inaccurate content, or decisions made based on the application. Always consult a qualified healthcare professional regarding any medical condition.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowDisclaimer(false)}
              className="w-full min-h-[44px] inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-6 py-2 font-label text-[14px] font-bold tracking-[0.25px] transition-colors duration-150 hover:bg-primary-container"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
