import React, { useState } from 'react';
import { PCOS_QUIZ_QUESTIONS } from '../data/quizData';
import type { QuizAnswerRecord, QuizHistoryEntry } from '../types/cycle';

interface PcosQuizCardProps {
  onQuizCompleted: (entry: QuizHistoryEntry) => void;
  latestEntry?: QuizHistoryEntry | null;
}

export const PcosQuizCard: React.FC<PcosQuizCardProps> = ({
  onQuizCompleted,
}) => {
  const [quizStep, setQuizStep] = useState(0);
  const [answers, setAnswers] = useState<(QuizAnswerRecord | undefined)[]>([]);
  const [completedEntry, setCompletedEntry] = useState<QuizHistoryEntry | null>(null);

  const currentQ = PCOS_QUIZ_QUESTIONS[quizStep];
  const progressPct = ((quizStep + 1) / PCOS_QUIZ_QUESTIONS.length) * 100;

  const handleSelectOption = (
    optionIndex: number,
    score: number,
    vaginalFlag: boolean
  ) => {
    const nextAnswers = [...answers];
    nextAnswers[quizStep] = {
      questionIndex: quizStep,
      optionIndex,
      score,
      vaginalFlag,
    };
    setAnswers(nextAnswers);

    if (quizStep < PCOS_QUIZ_QUESTIONS.length - 1) {
      setQuizStep(quizStep + 1);
    } else {
      const validAnswers = nextAnswers.filter(
        (a): a is QuizAnswerRecord => Boolean(a)
      );
      const totalScore = validAnswers.reduce((sum, a) => sum + a.score, 0);
      const hasVaginalFlag = validAnswers.some((a) => a.vaginalFlag);
      const level: QuizHistoryEntry['level'] =
        totalScore <= 2 ? 'low' : totalScore <= 5 ? 'moderate' : 'elevated';

      const entry: QuizHistoryEntry = {
        id: `quiz-${Date.now()}`,
        completedAt: new Date().toISOString(),
        totalScore,
        level,
        hasVaginalFlag,
        answers: validAnswers,
      };
      setCompletedEntry(entry);
      onQuizCompleted(entry);
    }
  };

  const handleRetake = () => {
    setQuizStep(0);
    setAnswers([]);
    setCompletedEntry(null);
  };

  return (
    <article
      id="pcos-quiz-card"
      className="rounded-[24px] bg-surface-container-lowest border border-outline-variant p-6 flex flex-col gap-4"
    >
      <header className="flex items-start justify-between gap-2">
        <div className="flex flex-col gap-1">
          <span className="font-label text-[12px] font-bold tracking-[0.3px] text-primary">
            Guided symptom quiz
          </span>
          <h2 className="font-title font-bold text-[20px] leading-7 text-on-surface">
            PCOS &amp; vaginal check
          </h2>
        </div>
        <span className="font-mono text-[13px] font-medium text-on-surface-variant tabular-nums shrink-0">
          {completedEntry
            ? `${PCOS_QUIZ_QUESTIONS.length} / ${PCOS_QUIZ_QUESTIONS.length}`
            : `${quizStep + 1} / ${PCOS_QUIZ_QUESTIONS.length}`}
        </span>
      </header>

      {/* Progress Bar */}
      <div className="w-full h-1.5 rounded-full bg-surface-container overflow-hidden">
        <div
          className="h-full bg-primary rounded-full transition-all duration-200"
          style={{ width: completedEntry ? '100%' : `${progressPct}%` }}
        />
      </div>

      {!completedEntry ? (
        <>
          <div className="flex flex-col gap-4">
            <p className="font-title font-bold text-[16px] leading-6 text-on-surface text-pretty">
              {currentQ.q}
            </p>
            <div className="flex flex-col gap-2">
              {currentQ.options.map((opt, idx) => {
                const isPicked = answers[quizStep]?.optionIndex === idx;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() =>
                      handleSelectOption(idx, opt.score, opt.vaginalFlag)
                    }
                    className={`w-full min-h-[44px] text-left rounded-[16px] border px-4 py-2.5 font-body text-[14px] leading-5 transition-colors duration-150 ${
                      isPicked
                        ? 'border-primary bg-secondary-container text-on-secondary-container'
                        : 'border-outline-variant bg-surface-container-low text-on-surface hover:bg-surface-container'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <footer className="flex items-center justify-between gap-2 pt-2 border-t border-outline-variant">
            {quizStep > 0 ? (
              <button
                type="button"
                onClick={() => setQuizStep((s) => Math.max(0, s - 1))}
                className="inline-flex items-center justify-center rounded-full text-on-surface px-4 py-1.5 font-label text-[14px] font-bold hover:bg-surface-container-low"
              >
                Back
              </button>
            ) : (
              <span />
            )}
            <span className="font-body text-[14px] text-on-surface-variant">
              Informational guide only
            </span>
          </footer>
        </>
      ) : (
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center rounded-full px-4 py-1 font-label text-[12px] font-bold tracking-[0.3px] ${
                completedEntry.level === 'low'
                  ? 'bg-tertiary-container text-on-tertiary-container'
                  : completedEntry.level === 'moderate'
                  ? 'bg-secondary-container text-on-secondary-container'
                  : 'bg-blood-red-container text-on-blood-red-container'
              }`}
            >
              {completedEntry.level === 'low'
                ? 'Low PCOS / PCOD indicators'
                : completedEntry.level === 'moderate'
                ? 'Moderate indicators — worth tracking'
                : 'Elevated indicators — consult a gynecologist'}
            </span>
          </div>

          <p className="font-body text-[14px] leading-5 text-on-surface text-pretty">
            {completedEntry.level === 'low'
              ? 'Your cycle rhythm and hormone-related signs look balanced right now. Keep logging your dates each month so predictions stay accurate.'
              : completedEntry.level === 'moderate'
              ? 'A few of your answers point to mild hormonal or cycle irregularity. Tracking 2–3 cycles in a row can help a doctor spot PCOD or PCOS patterns early.'
              : 'Your responses show several common PCOS/PCOD signs (such as irregular cycles or androgen-related skin/hair changes). Sharing your logged calendar with a gynecologist is a great next step.'}
          </p>

          <div className="rounded-[16px] bg-surface-container-low border border-outline-variant p-4 flex flex-col gap-1">
            <span className="font-label text-[12px] font-bold tracking-[0.3px] text-primary">
              Vaginal &amp; cycle guidance
            </span>
            <p className="font-body text-[14px] leading-5 text-on-surface-variant text-pretty">
              {completedEntry.hasVaginalFlag
                ? 'You noted itching, odor, or pelvic discomfort. These are often treatable yeast or bacterial imbalances (BV)—avoid scented washes and consider a quick clinic check.'
                : 'Your vaginal discharge and comfort sound healthy. Clear, stretchy mucus around day 12–16 is a normal sign of your fertile window.'}
            </p>
          </div>

          <footer className="flex items-center justify-between gap-2 pt-1">
            <button
              type="button"
              onClick={handleRetake}
              className="inline-flex items-center justify-center rounded-full bg-secondary-container text-on-secondary-container px-6 py-2 font-label text-[14px] font-bold tracking-[0.25px] transition-colors duration-150 hover:bg-surface-variant"
            >
              Retake check
            </button>
          </footer>
        </div>
      )}
    </article>
  );
};
