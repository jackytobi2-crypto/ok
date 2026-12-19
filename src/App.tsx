/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ALL_MCQ_QUESTIONS,
  OptionKey,
  QUIZ_PARTS,
  QuizPartId,
  getQuestionsByPart,
} from './data/questions';
import {
  AnswerKeySource,
  QuizAttemptRecord,
  ShuffledMcqQuestion,
  buildShuffledMcqDeck,
  clearHistoryStorage,
  fisherYatesShuffle,
  getEffectiveAnswerKey,
  loadHistory,
  playFeedbackSound,
  saveHistoryEntry,
  toTenPointScale,
} from './utils/quiz';
import { AppView, Header } from './components/Header';
import { ChapterSwitcher } from './components/ChapterSwitcher';
import { QuizPlayMode, QuizStage } from './components/QuizStage';
import { ResultSummary } from './components/ResultSummary';
import { TrueFalseStage } from './components/TrueFalseStage';
import { QuestionBankView } from './components/QuestionBankView';
import { HistoryView } from './components/HistoryView';

export type MixedLimit = 'all' | 40 | 60;

export default function App() {
  const [activePart, setActivePart] = useState<QuizPartId>('mixed');
  const [activeView, setActiveView] = useState<AppView>('quiz');
  const [mode, setMode] = useState<QuizPlayMode>('practice');
  const [shuffleQuestions, setShuffleQuestions] = useState(true);
  const [shuffleOptions, setShuffleOptions] = useState(false);
  const [answerSource, setAnswerSource] = useState<AnswerKeySource>('image');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [mixedLimit, setMixedLimit] = useState<MixedLimit>('all');
  const [ch2Topic, setCh2Topic] = useState<string>('Tất cả chủ đề');

  const [attemptNumber, setAttemptNumber] = useState(1);
  const [deck, setDeck] = useState<ShuffledMcqQuestion[]>(() =>
    buildShuffledMcqDeck(getQuestionsByPart('mixed'), {
      shuffleQuestions: true,
      shuffleOptions: false,
      answerSource: 'image',
    })
  );
  const [answers, setAnswers] = useState<Record<number, OptionKey>>({});
  const [flaggedIds, setFlaggedIds] = useState<Set<number>>(new Set());
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [currentStreak, setCurrentStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [history, setHistory] = useState<QuizAttemptRecord[]>(() => loadHistory());

  const activePartInfo = useMemo(
    () => QUIZ_PARTS.find((p) => p.id === activePart) ?? QUIZ_PARTS[0],
    [activePart]
  );

  // Timer while active quiz is in progress
  useEffect(() => {
    if (activeView !== 'quiz' || isSubmitted) return;
    const interval = window.setInterval(() => {
      setElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [activeView, isSubmitted]);

  const buildDeckForSelection = useCallback(
    (
      part: QuizPartId,
      options: {
        shuffleQ: boolean;
        shuffleO: boolean;
        source: AnswerKeySource;
        limit: MixedLimit;
        topic: string;
        subsetIds?: number[];
      }
    ) => {
      let pool =
        options.subsetIds && options.subsetIds.length > 0
          ? ALL_MCQ_QUESTIONS.filter((q) => options.subsetIds!.includes(q.id))
          : getQuestionsByPart(part);

      if (!options.subsetIds || options.subsetIds.length === 0) {
        if (part === 'ch2' && options.topic !== 'Tất cả chủ đề') {
          pool = pool.filter((q) => q.topic === options.topic);
        } else if (part === 'mixed' && options.limit !== 'all') {
          pool = fisherYatesShuffle(pool).slice(0, options.limit);
        }
      }

      return buildShuffledMcqDeck(pool, {
        shuffleQuestions: options.shuffleQ,
        shuffleOptions: options.shuffleO,
        answerSource: options.source,
      });
    },
    []
  );

  const startNewQuiz = useCallback(
    (
      subsetIds?: number[],
      overrides?: {
        part?: QuizPartId;
        shuffleQ?: boolean;
        shuffleO?: boolean;
        source?: AnswerKeySource;
        limit?: MixedLimit;
        topic?: string;
        nextMode?: QuizPlayMode;
        silent?: boolean;
        keepView?: boolean;
      }
    ) => {
      const targetPart = overrides?.part ?? activePart;
      const useShuffleQ = overrides?.shuffleQ ?? shuffleQuestions;
      const useShuffleO = overrides?.shuffleO ?? shuffleOptions;
      const useSource = overrides?.source ?? answerSource;
      const useLimit = overrides?.limit ?? mixedLimit;
      const useTopic = overrides?.topic ?? ch2Topic;

      if (overrides?.part) setActivePart(overrides.part);
      if (overrides?.nextMode) setMode(overrides.nextMode);
      if (overrides?.limit !== undefined) setMixedLimit(overrides.limit);
      if (overrides?.topic !== undefined) setCh2Topic(overrides.topic);

      setDeck(
        buildDeckForSelection(targetPart, {
          shuffleQ: useShuffleQ,
          shuffleO: useShuffleO,
          source: useSource,
          limit: useLimit,
          topic: useTopic,
          subsetIds,
        })
      );
      setAnswers({});
      setFlaggedIds(new Set());
      setCurrentIndex(0);
      setIsSubmitted(false);
      setElapsedSec(0);
      setCurrentStreak(0);
      setBestStreak(0);
      setAttemptNumber((n) => n + 1);
      if (!overrides?.keepView) {
        setActiveView('quiz');
      }
      if (!overrides?.silent && soundEnabled && useShuffleQ) {
        playFeedbackSound('shuffle');
      }
      if (!overrides?.keepView) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [
      activePart,
      shuffleQuestions,
      shuffleOptions,
      answerSource,
      mixedLimit,
      ch2Topic,
      soundEnabled,
      buildDeckForSelection,
    ]
  );

  const handleToggleShuffleQuestions = () => {
    setShuffleQuestions((prev) => !prev);
  };

  const handleToggleShuffleOptions = () => {
    const next = !shuffleOptions;
    setShuffleOptions(next);
    startNewQuiz(undefined, { shuffleO: next });
  };

  const handleAnswerSourceChange = (source: AnswerKeySource) => {
    if (source === answerSource) return;
    setAnswerSource(source);
    setDeck((prevDeck) =>
      prevDeck.map((item) => {
        const originalTarget = getEffectiveAnswerKey(item, source);
        const matchingDisplay = item.displayOptions.find(
          (opt) => item.displayToOriginal[opt.key] === originalTarget
        );
        return {
          ...item,
          correctKey: matchingDisplay ? matchingDisplay.key : originalTarget,
        };
      })
    );
  };

  const handleSelectAnswer = (questionId: number, key: OptionKey) => {
    setAnswers((prev) => ({ ...prev, [questionId]: key }));
  };

  const handleRecordStreakOutcome = (isCorrect: boolean): number => {
    if (isCorrect) {
      const next = currentStreak + 1;
      setCurrentStreak(next);
      setBestStreak((prev) => (next > prev ? next : prev));
      return next;
    }
    setCurrentStreak(0);
    return 0;
  };

  const handleToggleFlag = (questionId: number) => {
    setFlaggedIds((prev) => {
      const next = new Set(prev);
      if (next.has(questionId)) next.delete(questionId);
      else next.add(questionId);
      return next;
    });
  };

  const handleSubmitQuiz = () => {
    let correct = 0;
    deck.forEach((q) => {
      if (answers[q.id] === q.correctKey) correct += 1;
    });
    const total = deck.length;
    const score10 = toTenPointScale(correct, total);
    const modeText = mode === 'practice' ? 'Luyện tập' : 'Kiểm tra';
    const fullCount = getQuestionsByPart(activePart).length;
    const isFullDeck =
      total === fullCount &&
      !(activePart === 'ch2' && ch2Topic !== 'Tất cả chủ đề');

    const record: QuizAttemptRecord = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      timestamp: new Date().toISOString(),
      chapter: activePart === 'ch1' ? 1 : activePart === 'ch2' ? 2 : undefined,
      kind: 'mcq',
      modeLabel: isFullDeck
        ? `${activePartInfo.partLabel}: ${activePartInfo.title} (${total} câu · ${modeText})`
        : activePart === 'ch2' && ch2Topic !== 'Tất cả chủ đề'
          ? `${activePartInfo.partLabel}: ${ch2Topic} (${total} câu · ${modeText})`
          : activePart === 'mixed' && mixedLimit !== 'all' && total === mixedLimit
            ? `${activePartInfo.partLabel}: Đề trộn nhanh ${total} câu (${modeText})`
            : `${activePartInfo.partLabel}: Ôn lại ${total} câu chưa đúng`,
      answerSource,
      score: correct,
      total,
      score10,
      durationSec: elapsedSec,
      bestStreak,
    };

    const nextHistory = saveHistoryEntry(record);
    setHistory(nextHistory);
    setIsSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveTrueFalseAttempt = useCallback(
    (score: number, total: number, durationSec: number) => {
      const record: QuizAttemptRecord = {
        id: `tf-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        timestamp: new Date().toISOString(),
        chapter: 1,
        kind: 'true_false',
        modeLabel: 'Đúng / Sai (5 nhận định · trang 17)',
        score,
        total,
        score10: toTenPointScale(score, total),
        durationSec,
      };
      setHistory(saveHistoryEntry(record));
    },
    []
  );

  const handleClearHistory = () => {
    clearHistoryStorage();
    setHistory([]);
  };

  const handleSelectPart = (part: QuizPartId) => {
    if (part === activePart) return;
    startNewQuiz(undefined, {
      part,
      keepView: activeView === 'bank' || activeView === 'truefalse',
      silent: activeView !== 'quiz',
    });
    if (activeView !== 'quiz' && soundEnabled) {
      playFeedbackSound('click');
    }
  };

  const showPartSwitcher = activeView !== 'history';

  return (
    <div className="flex min-h-screen flex-col text-[#141923]">
      <Header
        activeView={activeView}
        onSelectView={(v) => {
          if (soundEnabled && v !== activeView) playFeedbackSound('click');
          setActiveView(v);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onShuffleRestart={() => startNewQuiz(undefined, { shuffleQ: true })}
      />

      <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 py-6 sm:px-6 sm:py-8">
        {showPartSwitcher && (
          <ChapterSwitcher
            activePart={activePart}
            onSelectPart={handleSelectPart}
          />
        )}

        {activeView === 'quiz' &&
          (isSubmitted ? (
            <ResultSummary
              partInfo={activePartInfo}
              deck={deck}
              answers={answers}
              flaggedIds={flaggedIds}
              durationSec={elapsedSec}
              bestStreak={bestStreak}
              answerSource={answerSource}
              onRetryAllShuffled={() => startNewQuiz(undefined, { shuffleQ: true })}
              onRetryWrongOnly={(wrongIds) => startNewQuiz(wrongIds, { shuffleQ: true })}
              onGoToTrueFalse={() => {
                setActiveView('truefalse');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          ) : (
            <QuizStage
              activePart={activePart}
              partInfo={activePartInfo}
              mixedLimit={mixedLimit}
              onMixedLimitChange={(limit) =>
                startNewQuiz(undefined, { limit, shuffleQ: true })
              }
              ch2Topic={ch2Topic}
              onCh2TopicChange={(topic) =>
                startNewQuiz(undefined, { topic, shuffleQ: shuffleQuestions })
              }
              deck={deck}
              attemptNumber={attemptNumber}
              mode={mode}
              onModeChange={(nextMode) => {
                startNewQuiz(undefined, {
                  nextMode,
                  shuffleQ: shuffleQuestions,
                  silent: !shuffleQuestions,
                });
              }}
              shuffleQuestions={shuffleQuestions}
              onToggleShuffleQuestions={handleToggleShuffleQuestions}
              shuffleOptions={shuffleOptions}
              onToggleShuffleOptions={handleToggleShuffleOptions}
              answerSource={answerSource}
              onAnswerSourceChange={handleAnswerSourceChange}
              soundEnabled={soundEnabled}
              onToggleSound={() => setSoundEnabled((s) => !s)}
              answers={answers}
              onSelectAnswer={handleSelectAnswer}
              flaggedIds={flaggedIds}
              onToggleFlag={handleToggleFlag}
              currentIndex={currentIndex}
              onIndexChange={setCurrentIndex}
              elapsedSec={elapsedSec}
              currentStreak={currentStreak}
              bestStreak={bestStreak}
              onRecordStreakOutcome={handleRecordStreakOutcome}
              onSubmitQuiz={handleSubmitQuiz}
              onShuffleRestart={() => startNewQuiz(undefined, { shuffleQ: true })}
            />
          ))}

        {activeView === 'truefalse' && (
          <TrueFalseStage
            activePart={activePart}
            soundEnabled={soundEnabled}
            onSaveAttempt={handleSaveTrueFalseAttempt}
          />
        )}

        {activeView === 'bank' && (
          <QuestionBankView
            activePart={activePart}
            partInfo={activePartInfo}
            answerSource={answerSource}
            onAnswerSourceChange={handleAnswerSourceChange}
          />
        )}

        {activeView === 'history' && (
          <HistoryView
            history={history}
            onClearHistory={handleClearHistory}
            onStartNewQuiz={() => startNewQuiz(undefined, { shuffleQ: true })}
          />
        )}
      </main>

      <footer className="mt-8 border-t border-[#E4E7EC] bg-white/90 py-5 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-2 px-4 text-xs text-[#667085] sm:flex-row sm:px-6">
          <span>
            Ôn tập Triết học Mác – Lênin · Chương 1 (35 TN & 5 Đúng/Sai) · Chương 2 (80 TN) · Tổng 115 câu trắc nghiệm
          </span>
          <span>
            Tự động xáo trộn câu hỏi mỗi lần làm lại · Chúc em học tốt & đạt điểm cao
          </span>
        </div>
      </footer>
    </div>
  );
}
