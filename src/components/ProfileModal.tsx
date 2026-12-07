import React, { useState } from 'react';
import { X } from 'lucide-react';
import type { AgeGroup, UserProfile } from '../types/cycle';

interface ProfileModalProps {
  profile: UserProfile;
  onSaveProfile: (updated: UserProfile) => void;
  onClose: () => void;
  onSignOut: () => void;
}

const AGE_GROUPS: { id: AgeGroup; label: string }[] = [
  { id: '13-17', label: '13–17' },
  { id: '18-21', label: '18–21' },
  { id: '22-25', label: '22–25' },
  { id: '26+', label: '26+' },
];

export const ProfileModal: React.FC<ProfileModalProps> = ({
  profile,
  onSaveProfile,
  onClose,
  onSignOut,
}) => {
  const [name, setName] = useState(profile.name);
  const [ageGroup, setAgeGroup] = useState<AgeGroup>(profile.ageGroup);
  const [cycleLength, setCycleLength] = useState(String(profile.cycleLength));
  const [lastPeriodStart, setLastPeriodStart] = useState(profile.lastPeriodStart);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile({
      ...profile,
      name: name.trim() || profile.name,
      ageGroup,
      cycleLength: Number(cycleLength) || 29,
      lastPeriodStart: lastPeriodStart || profile.lastPeriodStart,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-inverse-surface/40 p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-profile-title"
    >
      <div className="w-full max-w-[440px] rounded-[24px] bg-surface-container-lowest border border-outline-variant p-8 flex flex-col gap-5">
        <header className="flex items-start justify-between gap-2">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-[12px] text-on-surface-variant">
              {profile.email || profile.phoneNumber || ''}
            </span>
            <h2
              id="edit-profile-title"
              className="font-headline font-semibold text-[26px] leading-8 text-on-surface"
            >
              Profile &amp; cycle settings
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close profile settings"
            onClick={onClose}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </header>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="edit-name"
              className="font-label text-[12px] font-bold tracking-[0.3px] text-on-surface"
            >
              First name
            </label>
            <input
              id="edit-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full min-h-[44px] rounded-[12px] border border-outline-variant bg-surface-container-low px-4 py-2 font-body text-[14px] text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="font-label text-[12px] font-bold tracking-[0.3px] text-on-surface">
              Age group
            </span>
            <div className="flex flex-wrap gap-1.5">
              {AGE_GROUPS.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setAgeGroup(g.id)}
                  className={`min-h-[36px] rounded-full border px-4 py-1 font-label text-[12px] font-bold ${
                    ageGroup === g.id
                      ? 'border-primary bg-secondary-container text-on-secondary-container'
                      : 'border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low'
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="edit-last-period"
                className="font-label text-[12px] font-bold tracking-[0.3px] text-on-surface"
              >
                Last period start
              </label>
              <input
                id="edit-last-period"
                type="date"
                value={lastPeriodStart}
                onChange={(e) => setLastPeriodStart(e.target.value)}
                className="w-full min-h-[44px] rounded-[12px] border border-outline-variant bg-surface-container-low px-4 py-2 font-mono text-[13px] text-on-surface focus:outline-none focus:border-primary"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="edit-cycle-length"
                className="font-label text-[12px] font-bold tracking-[0.3px] text-on-surface"
              >
                Average cycle
              </label>
              <select
                id="edit-cycle-length"
                value={cycleLength}
                onChange={(e) => setCycleLength(e.target.value)}
                className="w-full min-h-[44px] rounded-[12px] border border-outline-variant bg-surface-container-low px-4 py-2 font-body text-[14px] text-on-surface focus:outline-none focus:border-primary"
              >
                <option value="26">26 days</option>
                <option value="28">28 days</option>
                <option value="29">29 days</option>
                <option value="30">30 days</option>
                <option value="32">32 days</option>
                <option value="35">35 days</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={onSignOut}
              className="rounded-full border border-outline-variant px-5 py-2 font-label text-[14px] font-bold text-blood-red hover:bg-blood-red-container/40 transition-colors"
            >
              Sign out
            </button>
            <button
              type="submit"
              className="rounded-full bg-primary text-on-primary px-6 py-2 font-label text-[14px] font-bold hover:bg-primary-container transition-colors"
            >
              Save changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
