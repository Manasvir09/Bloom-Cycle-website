import React, { useEffect, useState } from 'react';
import { DISCHARGE_OPTIONS, SYMPTOM_OPTIONS } from '../data/quizData';
import type {
  DayLog,
  DischargeType,
  FlowLevel,
  SymptomType,
} from '../types/cycle';
import { formatLongWeekdayDate } from '../utils/cycleMath';

interface DailyLogCardProps {
  selectedDateKey: string;
  log: DayLog;
  onUpdateLog: (dateKey: string, nextLog: DayLog) => void;
}

const FLOW_OPTIONS: { id: FlowLevel; label: string; dotClass?: string }[] = [
  { id: 'none', label: 'None' },
  { id: 'light', label: 'Light', dotClass: 'bg-blood-red opacity-60' },
  { id: 'medium', label: 'Medium', dotClass: 'bg-blood-red' },
  { id: 'heavy', label: 'Heavy', dotClass: 'bg-blood-red' },
];

export const DailyLogCard: React.FC<DailyLogCardProps> = ({
  selectedDateKey,
  log,
  onUpdateLog,
}) => {
  const [justSaved, setJustSaved] = useState(false);

  useEffect(() => {
    if (!justSaved) return;
    const t = setTimeout(() => setJustSaved(false), 1500);
    return () => clearTimeout(t);
  }, [justSaved]);

  const triggerSave = (updated: DayLog) => {
    onUpdateLog(selectedDateKey, updated);
    setJustSaved(true);
  };

  const handleFlowClick = (flow: FlowLevel) => {
    triggerSave({ ...log, date: selectedDateKey, flow });
  };

  const handleDischargeClick = (val: DischargeType) => {
    const nextDischarge = log.discharge === val ? null : val;
    triggerSave({ ...log, date: selectedDateKey, discharge: nextDischarge });
  };

  const handleSymptomClick = (val: SymptomType) => {
    const current = log.symptoms || [];
    const nextSymptoms = current.includes(val)
      ? current.filter((s) => s !== val)
      : [...current, val];
    triggerSave({ ...log, date: selectedDateKey, symptoms: nextSymptoms });
  };

  return (
    <article
      id="daily-log-card"
      className="rounded-[24px] bg-surface-container-lowest border border-outline-variant p-6 flex flex-col gap-4"
    >
      <header className="flex items-center justify-between gap-2">
        <div className="flex flex-col gap-0.5">
          <span className="font-label text-[12px] font-bold tracking-[0.3px] text-primary">
            Selected day log
          </span>
          <h2 className="font-title font-bold text-[20px] leading-7 text-on-surface">
            {formatLongWeekdayDate(selectedDateKey)}
          </h2>
        </div>
        {justSaved && (
          <span
            role="status"
            className="rounded-full bg-tertiary-container text-on-tertiary-container px-4 py-1 font-label text-[12px] font-bold tracking-[0.3px]"
          >
            Saved
          </span>
        )}
      </header>

      {/* Flow Selector */}
      <div className="flex flex-col gap-1.5">
        <span className="font-label text-[12px] font-bold tracking-[0.3px] text-on-surface-variant">
          Period flow
        </span>
        <div className="flex flex-wrap gap-1.5">
          {FLOW_OPTIONS.map((opt) => {
            const active = (log.flow || 'none') === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleFlowClick(opt.id)}
                className={`min-h-[36px] inline-flex items-center gap-1.5 rounded-full border px-4 py-1 font-label text-[12px] font-bold tracking-[0.3px] transition-colors duration-150 whitespace-nowrap ${
                  active
                    ? 'border-blood-red bg-blood-red-container text-on-blood-red-container'
                    : 'border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low'
                }`}
              >
                {opt.dotClass && (
                  <span
                    className={`w-2 h-2 rounded-full ${opt.dotClass}`}
                    aria-hidden="true"
                  />
                )}
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>
        <p className="font-body text-[12px] leading-4 text-on-surface-variant">
          Logging Day 1 marks 4 days in the same period color; tap any day to adjust or clear.
        </p>
      </div>

      {/* Vaginal Discharge Selector */}
      <div className="flex flex-col gap-1.5">
        <span className="font-label text-[12px] font-bold tracking-[0.3px] text-on-surface-variant">
          Vaginal discharge &amp; comfort
        </span>
        <div className="flex flex-wrap gap-1.5">
          {DISCHARGE_OPTIONS.map((opt) => {
            const active = log.discharge === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleDischargeClick(opt.id)}
                className={`min-h-[36px] inline-flex items-center rounded-full border px-4 py-1 font-label text-[12px] font-bold tracking-[0.3px] transition-colors duration-150 whitespace-nowrap ${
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
      </div>

      {/* Symptoms Selector */}
      <div className="flex flex-col gap-1.5">
        <span className="font-label text-[12px] font-bold tracking-[0.3px] text-on-surface-variant">
          Symptoms
        </span>
        <div className="flex flex-wrap gap-1.5">
          {SYMPTOM_OPTIONS.map((opt) => {
            const active = (log.symptoms || []).includes(opt.id);
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleSymptomClick(opt.id)}
                className={`min-h-[36px] inline-flex items-center rounded-full border px-4 py-1 font-label text-[12px] font-bold tracking-[0.3px] transition-colors duration-150 whitespace-nowrap ${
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
      </div>
      { (log.discharge === 'itch' || log.discharge === 'odor') && (
        <div
          role="status"
          className="rounded-[16px] bg-blood-red-container/60 border border-blood-red/30 p-3.5 flex flex-col gap-1"
        >
          <span className="font-label text-[12px] font-bold text-on-blood-red-container">
            Doctor consultation recommended
          </span>
          <p className="font-body text-[13px] leading-5 text-on-surface">
            Itching, irritation, or unusual odor can signal treatable yeast, BV, or other infections. If symptoms persist or come with pain/fever, consult a clinician.
          </p>
        </div>
      )}
    </article>
  );
};
