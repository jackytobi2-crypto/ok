import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  ArrowLeft,
  ArrowRight,
  Flag,
  Eye,
  Volume2,
  VolumeX,
  Shuffle,
  Star,
  Send,
  Flame,
  RefreshCw,
} from 'lucide-react';
import {
  CH2_TOPICS,
  ENCOURAGE_MESSAGES,
  OptionKey,
  PRAISE_MESSAGES,
  QuizPartId,
  QuizPartInfo,
} from '../data/questions';
import {
  AnswerKeySource,
  PHILOSOPHY_QUOTES,
  ShuffledMcqQuestion,
  formatDuration,
  playFeedbackSound,
  toTenPointScale,
} from '../utils/quiz';
import { ParticleBurst } from './ParticleBurst';
import { LecturerGuideCard } from './LecturerGuideCard';

export type QuizPlayMode = 'practice' | 'exam';

interface QuizStageProps {
  activePart: QuizPartId;
  partInfo: QuizPartInfo;
  mixedLimit: 'all' | 40 | 60;
  onMixedLimitChange: (limit: 'all' | 40 | 60) => void;
  ch2Topic: string;
  onCh2TopicChange: (topic: string) => void;
  deck: ShuffledMcqQuestion[];
  attemptNumber: number;
  mode: QuizPlayMode;
  onModeChange: (mode: QuizPlayMode) => void;
  shuffleQuestions: boolean;
  onToggleShuffleQuestions: () => void;
  shuffleOptions: boolean;
  onToggleShuffleOptions: () => void;
  answerSource: AnswerKeySource;
  onAnswerSourceChange: (source: AnswerKeySource) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  answers: Record<number, OptionKey>;
  onSelectAnswer: (questionId: number, key: OptionKey) => void;
  flaggedIds: Set<number>;
  onToggleFlag: (questionId: number) => void;
  currentIndex: number;
  onIndexChange: (index: number) => void;
  elapsedSec: number;
  currentStreak: number;
  bestStreak: number;
  onRecordStreakOutcome: (isCorrect: boolean) => number;
  onSubmitQuiz: () => void;
  onShuffleRestart: () => void;
}

const HERO_IMAGE = '/src/assets/images/hero_philosophy_study_1797693830858.jpg';
const EMBLEM_IMAGE = '/src/assets/images/lecturer_emblem_art_1797693830745.jpg';

export const QuizStage: React.FC<QuizStageProps> = ({
  activePart,
  partInfo,
  mixedLimit,
  onMixedLimitChange,
  ch2Topic,
  onCh2TopicChange,
  deck,
  attemptNumber,
  mode,
  onModeChange,
  shuffleQuestions,
  onToggleShuffleQuestions,
  shuffleOptions,
  onToggleShuffleOptions,
  answerSource,
  onAnswerSourceChange,
  soundEnabled,
  onToggleSound,
  answers,
  onSelectAnswer,
  flaggedIds,
  onToggleFlag,
  currentIndex,
  onIndexChange,
  elapsedSec,
  currentStreak,
  bestStreak,
  onRecordStreakOutcome,
  onSubmitQuiz,
  onShuffleRestart,
}) => {
  const [revealedIds, setRevealedIds] = useState<Set<number>>(new Set());
  const [burstKey, setBurstKey] = useState<number>(0);
  const [burstOption, setBurstOption] = useState<OptionKey | null>(null);
  const [shakeKey, setShakeKey] = useState<number>(0);
  const [shakeOption, setShakeOption] = useState<OptionKey | null>(null);
  const [showConfirmSubmit, setShowConfirmSubmit] = useState(false);
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [streakBanner, setStreakBanner] = useState<number | null>(null);

  const currentQuestion = deck[currentIndex];
  const activeQuote = PHILOSOPHY_QUOTES[quoteIdx];

  useEffect(() => {
    setRevealedIds(new Set());
    setBurstOption(null);
    setShakeOption(null);
    setShowConfirmSubmit(false);
    setStreakBanner(null);
  }, [attemptNumber, mode]);

  const progress = useMemo(() => {
    let answered = 0;
    let correct = 0;
    let wrong = 0;
    deck.forEach((q) => {
      const a = answers[q.id];
      if (a) {
        answered += 1;
        if (a === q.correctKey) correct += 1;
        else wrong += 1;
      }
    });
    const total = deck.length;
    const score10 = toTenPointScale(correct, total);
    return { answered, correct, wrong, total, score10 };
  }, [deck, answers]);

  const selectedKey = currentQuestion ? answers[currentQuestion.id] : undefined;
  const isRevealed = currentQuestion
    ? (mode === 'practice' && Boolean(selectedKey)) ||
      revealedIds.has(currentQuestion.id)
    : false;
  const isCurrentCorrect =
    currentQuestion && selectedKey === currentQuestion.correctKey;
  const isFlagged = currentQuestion ? flaggedIds.has(currentQuestion.id) : false;

  const feedbackQuote = useMemo(() => {
    if (!currentQuestion) return '';
    if (isCurrentCorrect) {
      return PRAISE_MESSAGES[currentQuestion.id % PRAISE_MESSAGES.length];
    }
    return ENCOURAGE_MESSAGES[currentQuestion.id % ENCOURAGE_MESSAGES.length];
  }, [currentQuestion, isCurrentCorrect]);

  const handleChooseOption = (key: OptionKey) => {
    if (!currentQuestion) return;
    if (mode === 'practice' && selectedKey) return;

    onSelectAnswer(currentQuestion.id, key);

    if (mode === 'practice') {
      if (key === currentQuestion.correctKey) {
        const nextStreak = onRecordStreakOutcome(true);
        setBurstOption(key);
        setBurstKey((prev) => prev + 1);
        setShakeOption(null);
        if (nextStreak === 3 || nextStreak === 5 || nextStreak === 10 || nextStreak === 15) {
          setStreakBanner(nextStreak);
          if (soundEnabled) playFeedbackSound('streak', nextStreak);
        } else {
          setStreakBanner(null);
          if (soundEnabled) playFeedbackSound('correct', nextStreak);
        }
      } else {
        onRecordStreakOutcome(false);
        setStreakBanner(null);
        setShakeOption(key);
        setShakeKey((prev) => prev + 1);
        setBurstOption(null);
        if (soundEnabled) playFeedbackSound('wrong');
      }
    } else if (soundEnabled) {
      playFeedbackSound('click');
    }
  };

  const handleNavigate = (nextIdx: number) => {
    if (soundEnabled && nextIdx !== currentIndex) {
      playFeedbackSound('click');
    }
    setStreakBanner(null);
    onIndexChange(nextIdx);
  };

  // Keyboard shortcuts: A/B/C/D or 1-4 to pick, arrows/Enter to move
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        return;
      }
      if (!currentQuestion) return;

      const lower = e.key.toLowerCase();
      const mapKey: Record<string, OptionKey> = {
        a: 'a',
        b: 'b',
        c: 'c',
        d: 'd',
        '1': 'a',
        '2': 'b',
        '3': 'c',
        '4': 'd',
      };
      if (mapKey[lower]) {
        e.preventDefault();
        handleChooseOption(mapKey[lower]);
        return;
      }
      if (e.key === 'ArrowRight' || e.key === 'Enter') {
        if (currentIndex < deck.length - 1) {
          e.preventDefault();
          handleNavigate(currentIndex + 1);
        }
      } else if (e.key === 'ArrowLeft') {
        if (currentIndex > 0) {
          e.preventDefault();
          handleNavigate(currentIndex - 1);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  if (!currentQuestion) return null;

  const progressPct =
    progress.total > 0
      ? Math.round((progress.answered / progress.total) * 100)
      : 0;

  const handleRevealHint = () => {
    setRevealedIds((prev) => {
      const next = new Set(prev);
      next.add(currentQuestion.id);
      return next;
    });
    if (soundEnabled) playFeedbackSound('reveal');
  };

  const handleToggleFlagWithSound = () => {
    onToggleFlag(currentQuestion.id);
    if (soundEnabled) playFeedbackSound('flag');
  };

  const handleTrySubmit = () => {
    if (progress.answered < progress.total && !showConfirmSubmit) {
      setShowConfirmSubmit(true);
      if (soundEnabled) playFeedbackSound('click');
      return;
    }
    setShowConfirmSubmit(false);
    if (soundEnabled) {
      playFeedbackSound(progress.score10 >= 8.0 ? 'finishHigh' : 'finish');
    }
    onSubmitQuiz();
  };

  return (
    <div className="space-y-6">
      {/* Compact scholarly editorial banner */}
      <div className="relative overflow-hidden rounded-2xl border border-[#CBD5E1]/70 bg-[#142038] shadow-sm">
        <img
          src={HERO_IMAGE}
          alt="Bàn học triết học cổ điển với sách, la bàn và bút máy"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-right opacity-90"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/92 via-[#142038]/82 to-[#142038]/35"
        />
        <div className="relative z-10 flex flex-col gap-5 p-6 sm:p-7 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#CBD5E1]">
              {partInfo.partLabel} · {partInfo.pageRange} · Lượt làm thứ{' '}
              <span className="font-mono tabular-nums text-[#FDE68A]">
                {attemptNumber}
              </span>
            </p>
            <h1 className="font-display mt-1.5 text-2xl font-semibold text-white sm:text-[28px]">
              {partInfo.title} ({deck.length} câu hỏi)
            </h1>
            <p className="mt-1.5 text-sm leading-relaxed text-[#E2E8F0]">
              Đáp án được ẩn cho đến khi em chọn. Mỗi câu đều có phân tích vì sao chọn đáp án đúng, loại trừ phương án nhiễu và mẹo nhớ nhanh khi đi thi.
            </p>
          </div>

          <div className="shrink-0">
            <div
              role="group"
              aria-label="Chế độ làm bài"
              className="inline-flex items-center gap-1 rounded-lg bg-white/15 p-1 backdrop-blur-sm"
            >
              <button
                type="button"
                onClick={() => {
                  if (soundEnabled) playFeedbackSound('click');
                  onModeChange('practice');
                }}
                className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  mode === 'practice'
                    ? 'bg-white text-[#141923] shadow-sm'
                    : 'text-[#E2E8F0] hover:bg-white/10 hover:text-white'
                }`}
              >
                Luyện tập (phản hồi ngay)
              </button>
              <button
                type="button"
                onClick={() => {
                  if (soundEnabled) playFeedbackSound('click');
                  onModeChange('exam');
                }}
                className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  mode === 'exam'
                    ? 'bg-white text-[#141923] shadow-sm'
                    : 'text-[#E2E8F0] hover:bg-white/10 hover:text-white'
                }`}
              >
                Kiểm tra (ẩn đáp án)
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main two-zone workspace */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Left/Top Interactive Stage (~67%) */}
        <section className="lg:col-span-8">
          <div className="overflow-hidden rounded-2xl border border-[#E4E7EC] bg-white shadow-[0_2px_12px_rgba(20,25,35,0.03)]">
            {/* Hairline progress rail */}
            <div className="h-1.5 w-full bg-[#EAECF0]">
              <div
                className="h-full bg-gradient-to-r from-[#1E3A8A] to-[#059669] transition-[width] duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <div className="p-5 sm:p-7">
              {/* Quiet unboxed metadata row */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#526071]">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono tabular-nums font-semibold text-[#1E3A8A]">
                    Chương {currentQuestion.chapter ?? 1} · Câu {currentIndex + 1} / {deck.length}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{currentQuestion.topic}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    Câu gốc {currentQuestion.originalNumber} (tr.{currentQuestion.page})
                  </span>
                  {currentQuestion.starred && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 font-medium text-[#B45309]">
                        <Star
                          className="h-3 w-3 fill-[#B45309]"
                          aria-hidden="true"
                        />
                        Trọng tâm
                      </span>
                    </>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleToggleFlagWithSound}
                  className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                    isFlagged
                      ? 'bg-[#FEF3C7] text-[#92400E]'
                      : 'text-[#526071] hover:bg-[#F2F4F7] hover:text-[#141923]'
                  }`}
                >
                  <Flag
                    className={`h-3.5 w-3.5 ${isFlagged ? 'fill-[#B45309]' : ''}`}
                    aria-hidden="true"
                  />
                  <span>{isFlagged ? 'Đã đánh dấu' : 'Đánh dấu ôn'}</span>
                </button>
              </div>

              {/* Streak milestone celebration notice */}
              {streakBanner && (
                <div className="animate-panel-enter mt-4 flex items-center gap-2 rounded-lg border border-[#FDE68A] bg-[#FFFBEB] px-3.5 py-2 text-xs font-semibold text-[#92400E]">
                  <Flame className="h-4 w-4 shrink-0 text-[#D97706]" aria-hidden="true" />
                  <span>
                    Tuyệt vời! Em vừa đạt chuỗi {streakBanner} câu trả lời đúng liên tiếp!
                  </span>
                </div>
              )}

              {/* Question stem */}
              <h2 className="font-display mt-4 text-xl font-semibold leading-snug text-[#141923] sm:text-[23px]">
                {currentQuestion.question}
              </h2>

              {/* Options list */}
              <div
                className="mt-6 space-y-3"
                role="radiogroup"
                aria-label="Các phương án trả lời"
              >
                {currentQuestion.displayOptions.map((opt) => {
                  const isSelected = selectedKey === opt.key;
                  const isCorrectOpt = opt.key === currentQuestion.correctKey;

                  let containerClasses =
                    'border-[#E4E7EC] bg-white text-[#141923] hover:border-[#93A8E0] hover:bg-[#F8FAFF]';
                  let badgeClasses =
                    'border-[#D0D5DD] bg-[#F8FAFC] text-[#344054]';
                  let stateLabel: string | null = null;
                  let animClass = '';

                  if (isRevealed) {
                    if (isCorrectOpt) {
                      containerClasses =
                        'border-[#10B981] bg-[#ECFDF5] text-[#064E3B]';
                      badgeClasses =
                        'border-[#059669] bg-[#059669] text-white';
                      stateLabel = isSelected ? 'Chính xác' : 'Đáp án đúng';
                      if (burstOption === opt.key && isSelected) {
                        animClass = 'animate-correct-pop';
                      }
                    } else if (isSelected && !isCorrectOpt) {
                      containerClasses =
                        'border-[#EF4444] bg-[#FEF2F2] text-[#7F1D1D]';
                      badgeClasses =
                        'border-[#DC2626] bg-[#DC2626] text-white';
                      stateLabel = 'Chưa chính xác';
                      if (shakeOption === opt.key) {
                        animClass = 'animate-wrong-shake';
                      }
                    } else {
                      containerClasses =
                        'border-[#EAECF0] bg-[#F9FAFB] text-[#667085]';
                      badgeClasses =
                        'border-[#E4E7EC] bg-white text-[#98A2B3]';
                    }
                  } else if (isSelected) {
                    containerClasses =
                      'border-[#1E3A8A] bg-[#EEF2FF]/75 text-[#141923]';
                    badgeClasses =
                      'border-[#1E3A8A] bg-[#1E3A8A] text-white';
                    stateLabel = 'Đã chọn';
                  }

                  const locked = mode === 'practice' && Boolean(selectedKey);

                  return (
                    <button
                      key={`${currentQuestion.id}-${opt.key}-${
                        shakeOption === opt.key ? shakeKey : 0
                      }`}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      disabled={locked}
                      onClick={() => handleChooseOption(opt.key)}
                      className={`relative flex w-full items-start gap-3.5 rounded-xl border p-4 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] disabled:cursor-default sm:items-center ${containerClasses} ${animClass}`}
                    >
                      <span
                        className={`font-mono mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border text-xs font-semibold uppercase sm:mt-0 ${badgeClasses}`}
                      >
                        {opt.key}
                      </span>
                      <span className="flex-1 text-[15px] leading-relaxed">
                        {opt.text}
                      </span>

                      {stateLabel && (
                        <span
                          className={`ml-2 inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xs font-semibold ${
                            isRevealed && isCorrectOpt
                              ? 'text-[#047857]'
                              : isRevealed && isSelected
                                ? 'text-[#B91C1C]'
                                : 'text-[#1E3A8A]'
                          }`}
                        >
                          {isRevealed && isCorrectOpt && (
                            <CheckCircle2
                              className="animate-check-draw h-4 w-4 shrink-0"
                              aria-hidden="true"
                            />
                          )}
                          {isRevealed && isSelected && !isCorrectOpt && (
                            <XCircle
                              className="h-4 w-4 shrink-0"
                              aria-hidden="true"
                            />
                          )}
                          <span>{stateLabel}</span>
                        </span>
                      )}

                      {isRevealed &&
                        isSelected &&
                        isCorrectOpt &&
                        burstOption === opt.key && (
                          <ParticleBurst
                            triggerKey={`${currentQuestion.id}-${burstKey}`}
                          />
                        )}
                    </button>
                  );
                })}
              </div>

              {/* Hidden answer reveal prompt */}
              {mode === 'practice' && !isRevealed && (
                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#667085]">
                  <span>
                    Phím tắt: <span className="font-mono font-medium text-[#344054]">A–D</span> để chọn ·{' '}
                    <span className="font-mono font-medium text-[#344054]">← / →</span> để chuyển câu
                  </span>
                  <button
                    type="button"
                    onClick={handleRevealHint}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-1.5 font-medium text-[#1E3A8A] transition-colors hover:bg-[#EEF2FF]"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Hiện đáp án & lời giải</span>
                  </button>
                </div>
              )}

              {/* Rich step-by-step Lecturer Guide Card */}
              {isRevealed && (
                <div className="mt-6" key={`guide-${currentQuestion.id}`}>
                  <LecturerGuideCard
                    correctKey={currentQuestion.correctKey}
                    explanation={currentQuestion.explanation}
                    whyNotOthers={currentQuestion.whyNotOthers}
                    memoryTip={currentQuestion.memoryTip}
                    academicNote={currentQuestion.academicNote}
                    status={
                      selectedKey
                        ? isCurrentCorrect
                          ? 'correct'
                          : 'wrong'
                        : 'neutral'
                    }
                    feedbackQuote={feedbackQuote}
                  />
                </div>
              )}

              {/* Bottom navigation bar inside stage */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#EAECF0] pt-5">
                <button
                  type="button"
                  disabled={currentIndex === 0}
                  onClick={() => handleNavigate(currentIndex - 1)}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-[#D0D5DD] bg-white px-4 py-2 text-sm font-medium text-[#344054] transition-colors hover:bg-[#F2F4F7] disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Câu trước</span>
                </button>

                {currentIndex < deck.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => handleNavigate(currentIndex + 1)}
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#1E3A8A] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#172E6E]"
                  >
                    <span>Câu tiếp theo</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleTrySubmit}
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#047857] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#065F46]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Nộp bài & chấm điểm</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Right Control & Navigator Deck (~33%) */}
        <aside className="space-y-4 lg:col-span-4">
          {/* Score, Streak & Timer Card */}
          <div className="rounded-2xl border border-[#E4E7EC] bg-white p-5 shadow-[0_2px_12px_rgba(20,25,35,0.03)]">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="text-sm font-semibold text-[#141923]">
                Tiến độ làm bài
              </h3>
              <span className="font-mono tabular-nums text-xs text-[#526071]">
                {formatDuration(elapsedSec)}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3 border-b border-[#EAECF0] pb-4">
              <div>
                <div className="text-[11px] text-[#526071]">Đã làm</div>
                <div className="font-mono tabular-nums mt-0.5 text-lg font-semibold text-[#141923]">
                  {progress.answered}/{progress.total}
                </div>
              </div>
              {mode === 'practice' ? (
                <>
                  <div>
                    <div className="text-[11px] text-[#526071]">Đúng</div>
                    <div className="font-mono tabular-nums mt-0.5 text-lg font-semibold text-[#047857]">
                      {progress.correct}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-[#526071]">Điểm /10</div>
                    <div className="font-mono tabular-nums mt-0.5 text-lg font-semibold text-[#1E3A8A]">
                      {progress.score10.toFixed(1)}
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <div className="text-[11px] text-[#526071]">Còn lại</div>
                    <div className="font-mono tabular-nums mt-0.5 text-lg font-semibold text-[#526071]">
                      {progress.total - progress.answered}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-[#526071]">Đánh dấu</div>
                    <div className="font-mono tabular-nums mt-0.5 text-lg font-semibold text-[#B45309]">
                      {flaggedIds.size}
                    </div>
                  </div>
                </>
              )}
            </div>

            {mode === 'practice' && (
              <div className="mt-3 flex items-center justify-between border-b border-[#EAECF0] pb-3 text-xs">
                <span className="inline-flex items-center gap-1.5 text-[#526071]">
                  <Flame
                    className={`h-3.5 w-3.5 ${
                      currentStreak > 0 ? 'text-[#D97706]' : 'text-[#98A2B3]'
                    }`}
                    aria-hidden="true"
                  />
                  <span>Chuỗi đúng hiện tại</span>
                </span>
                <span className="font-mono tabular-nums font-semibold text-[#141923]">
                  {currentStreak}
                  <span className="font-normal text-[#667085]">
                    {' '}
                    (cao nhất: {bestStreak})
                  </span>
                </span>
              </div>
            )}

            {/* Question map grid */}
            <div className="mt-4">
              <div className="mb-2.5 flex items-center justify-between text-xs text-[#526071]">
                <span>Danh sách câu hỏi</span>
                <span className="font-mono tabular-nums">{progressPct}%</span>
              </div>
              <div className="grid max-h-[228px] grid-cols-7 gap-1.5 overflow-y-auto pr-1 sm:grid-cols-10 lg:grid-cols-7">
                {deck.map((q, idx) => {
                  const ans = answers[q.id];
                  const isCurrent = idx === currentIndex;
                  const isFlag = flaggedIds.has(q.id);
                  const isRight = mode === 'practice' && ans && ans === q.correctKey;
                  const isWrong = mode === 'practice' && ans && ans !== q.correctKey;

                  let tileClass =
                    'border-[#E4E7EC] bg-[#F8FAFC] text-[#526071] hover:border-[#98A2B3]';
                  if (isRight) {
                    tileClass =
                      'border-[#6EE7B7] bg-[#ECFDF5] text-[#047857] font-semibold';
                  } else if (isWrong) {
                    tileClass =
                      'border-[#FCA5A5] bg-[#FEF2F2] text-[#B91C1C] font-semibold';
                  } else if (ans) {
                    tileClass =
                      'border-[#1E3A8A] bg-[#EEF2FF] text-[#1E3A8A] font-semibold';
                  }
                  if (isCurrent) {
                    tileClass += ' ring-2 ring-[#1E3A8A] ring-offset-1';
                  }

                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => handleNavigate(idx)}
                      aria-label={`Chuyển đến câu ${idx + 1}${isFlag ? ', đã đánh dấu' : ''}`}
                      className={`font-mono tabular-nums relative flex h-8 w-full items-center justify-center rounded-md border text-xs transition-colors ${tileClass}`}
                    >
                      {idx + 1}
                      {isFlag && (
                        <span
                          aria-hidden="true"
                          className="absolute right-0.5 top-0.5 h-1.5 w-1.5 rounded-full bg-[#D97706]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {showConfirmSubmit && (
              <div className="mt-4 rounded-lg border border-[#FDE68A] bg-[#FFFBEB] p-3 text-xs text-[#92400E]">
                Em còn{' '}
                <strong className="font-mono tabular-nums">
                  {progress.total - progress.answered}
                </strong>{' '}
                câu chưa chọn. Nhấn nộp bài lần nữa nếu em muốn chấm điểm ngay.
              </div>
            )}

            <button
              type="button"
              onClick={handleTrySubmit}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1E3A8A] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#172E6E]"
            >
              <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                {showConfirmSubmit ? 'Xác nhận nộp bài ngay' : 'Nộp bài & chấm điểm'}
              </span>
            </button>
          </div>

          {/* Quiz Options & Sound Test Card */}
          <div className="rounded-2xl border border-[#E4E7EC] bg-white p-5 shadow-[0_2px_12px_rgba(20,25,35,0.03)]">
            <h3 className="text-sm font-semibold text-[#141923]">
              Tùy chỉnh & hiệu ứng âm thanh
            </h3>

            <div className="mt-3.5 space-y-3 text-sm">
              <label className="flex cursor-pointer items-center justify-between gap-3">
                <span className="text-[#344054]">Xáo trộn câu khi làm lại</span>
                <input
                  type="checkbox"
                  checked={shuffleQuestions}
                  onChange={onToggleShuffleQuestions}
                  className="h-4 w-4 rounded accent-[#1E3A8A]"
                />
              </label>
              <label className="flex cursor-pointer items-center justify-between gap-3">
                <span className="text-[#344054]">Xáo trộn thứ tự đáp án A–D</span>
                <input
                  type="checkbox"
                  checked={shuffleOptions}
                  onChange={onToggleShuffleOptions}
                  className="h-4 w-4 rounded accent-[#1E3A8A]"
                />
              </label>
              <button
                type="button"
                onClick={onToggleSound}
                className="flex w-full items-center justify-between gap-3 text-left text-[#344054]"
              >
                <span>Âm thanh phản hồi sinh động</span>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#1E3A8A]">
                  {soundEnabled ? (
                    <>
                      <Volume2 className="h-4 w-4" aria-hidden="true" />
                      Bật
                    </>
                  ) : (
                    <>
                      <VolumeX className="h-4 w-4 text-[#667085]" aria-hidden="true" />
                      <span className="text-[#667085]">Tắt</span>
                    </>
                  )}
                </span>
              </button>

              {soundEnabled && (
                <div className="flex items-center gap-2 pt-0.5">
                  <button
                    type="button"
                    onClick={() => playFeedbackSound('correct', 3)}
                    className="flex-1 rounded-md border border-[#E4E7EC] bg-[#F8FAFC] px-2.5 py-1.5 text-[11px] font-medium text-[#047857] transition-colors hover:bg-[#ECFDF5]"
                  >
                    Nghe thử âm đúng
                  </button>
                  <button
                    type="button"
                    onClick={() => playFeedbackSound('wrong')}
                    className="flex-1 rounded-md border border-[#E4E7EC] bg-[#F8FAFC] px-2.5 py-1.5 text-[11px] font-medium text-[#B91C1C] transition-colors hover:bg-[#FEF2F2]"
                  >
                    Nghe thử âm sai
                  </button>
                  <button
                    type="button"
                    onClick={() => playFeedbackSound('streak')}
                    className="flex-1 rounded-md border border-[#E4E7EC] bg-[#F8FAFC] px-2.5 py-1.5 text-[11px] font-medium text-[#B45309] transition-colors hover:bg-[#FFFBEB]"
                  >
                    Chuỗi đúng
                  </button>
                </div>
              )}
            </div>

            {activePart === 'mixed' && (
              <div className="mt-4 border-t border-[#EAECF0] pt-4">
                <div className="mb-2 text-xs font-medium text-[#526071]">
                  Số câu trong đề trộn (Phần 1)
                </div>
                <div className="grid grid-cols-3 gap-1 rounded-lg bg-[#EAECF0]/85 p-1">
                  {(
                    [
                      { id: 'all', label: 'Đủ 115' },
                      { id: 60, label: '60 câu' },
                      { id: 40, label: '40 câu' },
                    ] as { id: 'all' | 40 | 60; label: string }[]
                  ).map((opt) => (
                    <button
                      key={String(opt.id)}
                      type="button"
                      onClick={() => onMixedLimitChange(opt.id)}
                      className={`whitespace-nowrap rounded-md px-2 py-1.5 text-xs font-medium transition-colors ${
                        mixedLimit === opt.id
                          ? 'bg-white text-[#141923] shadow-sm'
                          : 'text-[#526071] hover:text-[#141923]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activePart === 'ch2' && (
              <div className="mt-4 border-t border-[#EAECF0] pt-4">
                <label
                  htmlFor="ch2-topic-select"
                  className="mb-2 block text-xs font-medium text-[#526071]"
                >
                  Lọc theo mảng kiến thức (Chương 2)
                </label>
                <select
                  id="ch2-topic-select"
                  value={ch2Topic}
                  onChange={(e) => onCh2TopicChange(e.target.value)}
                  className="w-full rounded-lg border border-[#D0D5DD] bg-[#F8FAFC] px-3 py-2 text-xs font-medium text-[#141923] focus:border-[#1E3A8A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
                >
                  {CH2_TOPICS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="mt-4 border-t border-[#EAECF0] pt-4">
              <div className="mb-2 text-xs font-medium text-[#526071]">
                Nguồn đáp án đối chiếu
              </div>
              <div className="grid grid-cols-2 gap-1 rounded-lg bg-[#EAECF0]/85 p-1">
                <button
                  type="button"
                  onClick={() => onAnswerSourceChange('image')}
                  className={`whitespace-nowrap rounded-md px-2 py-1.5 text-xs font-medium transition-colors ${
                    answerSource === 'image'
                      ? 'bg-white text-[#141923] shadow-sm'
                      : 'text-[#526071] hover:text-[#141923]'
                  }`}
                >
                  Theo hình chụp
                </button>
                <button
                  type="button"
                  onClick={() => onAnswerSourceChange('textbook')}
                  className={`whitespace-nowrap rounded-md px-2 py-1.5 text-xs font-medium transition-colors ${
                    answerSource === 'textbook'
                      ? 'bg-white text-[#141923] shadow-sm'
                      : 'text-[#526071] hover:text-[#141923]'
                  }`}
                >
                  Chuẩn giáo trình
                </button>
              </div>
              <p className="mt-2 text-[11px] leading-relaxed text-[#667085]">
                Có 4 câu (Ch.1: 6, 17, 28 · Ch.2: 53) có lưu ý đối chiếu giữa hình chụp và giáo trình chuẩn.
              </p>
            </div>

            <button
              type="button"
              onClick={onShuffleRestart}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#D0D5DD] bg-white px-3 py-2 text-xs font-medium text-[#344054] transition-colors hover:bg-[#F2F4F7]"
            >
              <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Xáo trộn & bắt đầu lượt mới</span>
            </button>
          </div>

          {/* Decorative Academic Quote Card with Emblem */}
          <div className="rounded-2xl border border-[#E4E7EC] bg-[#FAFBFD] p-5">
            <div className="flex items-start gap-3.5">
              <img
                src={EMBLEM_IMAGE}
                alt="Biểu tượng sách mở và cành ô liu triết học"
                referrerPolicy="no-referrer"
                className="h-14 w-14 shrink-0 object-contain mix-blend-multiply"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-[#1E3A8A]">
                    Góc suy ngẫm
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      if (soundEnabled) playFeedbackSound('click');
                      setQuoteIdx((i) => (i + 1) % PHILOSOPHY_QUOTES.length);
                    }}
                    aria-label="Xem câu trích dẫn khác"
                    className="rounded-md p-1 text-[#667085] transition-colors hover:bg-[#EAECF0] hover:text-[#141923]"
                  >
                    <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
                <blockquote className="font-display mt-1.5 text-[13.5px] italic leading-relaxed text-[#344054]">
                  “{activeQuote.text}”
                </blockquote>
                <div className="mt-2 text-[11px] text-[#667085]">
                  <span className="font-semibold text-[#344054]">
                    {activeQuote.author}
                  </span>{' '}
                  · {activeQuote.source}
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
