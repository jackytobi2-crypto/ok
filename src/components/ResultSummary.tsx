import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  Shuffle,
  Star,
  BookOpen,
} from 'lucide-react';
import { OptionKey, QuizPartInfo } from '../data/questions';
import {
  AnswerKeySource,
  ShuffledMcqQuestion,
  formatDuration,
  getGradeEvaluation,
  toTenPointScale,
} from '../utils/quiz';
import { ConfettiShower } from './ParticleBurst';
import { LecturerGuideCard } from './LecturerGuideCard';

interface ResultSummaryProps {
  partInfo: QuizPartInfo;
  deck: ShuffledMcqQuestion[];
  answers: Record<number, OptionKey>;
  flaggedIds: Set<number>;
  durationSec: number;
  bestStreak: number;
  answerSource: AnswerKeySource;
  onRetryAllShuffled: () => void;
  onRetryWrongOnly: (wrongIds: number[]) => void;
  onGoToTrueFalse: () => void;
}

type ReviewFilter = 'all' | 'wrong' | 'flagged' | 'correct';

export const ResultSummary: React.FC<ResultSummaryProps> = ({
  partInfo,
  deck,
  answers,
  flaggedIds,
  durationSec,
  bestStreak,
  answerSource,
  onRetryAllShuffled,
  onRetryWrongOnly,
  onGoToTrueFalse,
}) => {
  const [filter, setFilter] = useState<ReviewFilter>('wrong');

  const stats = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    let unanswered = 0;
    const wrongIds: number[] = [];

    deck.forEach((q) => {
      const chosen = answers[q.id];
      if (!chosen) {
        unanswered += 1;
        wrongIds.push(q.id);
      } else if (chosen === q.correctKey) {
        correct += 1;
      } else {
        wrong += 1;
        wrongIds.push(q.id);
      }
    });

    const total = deck.length;
    const score10 = toTenPointScale(correct, total);
    const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;
    const evaluation = getGradeEvaluation(score10);

    return { correct, wrong, unanswered, total, score10, accuracy, wrongIds, evaluation };
  }, [deck, answers]);

  const effectiveFilter =
    filter === 'wrong' && stats.wrongIds.length === 0 ? 'all' : filter;

  const filteredQuestions = useMemo(() => {
    return deck.filter((q) => {
      const chosen = answers[q.id];
      const isCorrect = chosen === q.correctKey;
      if (effectiveFilter === 'wrong') return !isCorrect;
      if (effectiveFilter === 'correct') return isCorrect;
      if (effectiveFilter === 'flagged') return flaggedIds.has(q.id);
      return true;
    });
  }, [deck, answers, flaggedIds, effectiveFilter]);

  const toneStyles =
    stats.evaluation.tone === 'excellent' || stats.evaluation.tone === 'good'
      ? 'text-[#047857]'
      : stats.evaluation.tone === 'fair'
        ? 'text-[#B45309]'
        : 'text-[#B91C1C]';

  return (
    <div className="relative animate-panel-enter">
      <div className="relative overflow-hidden rounded-xl border border-[#E4E7EC] bg-white p-6 sm:p-8">
        <ConfettiShower active={stats.score10 >= 8.0} />

        <div className="relative z-20 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#526071]">
              Kết quả chấm điểm tự động · {partInfo.partLabel}: {partInfo.title} ·{' '}
              {answerSource === 'image'
                ? 'Đáp án theo hình chụp'
                : 'Đáp án chuẩn giáo trình'}
            </p>
            <h1 className="font-display mt-2 text-2xl font-semibold text-[#141923] sm:text-3xl">
              Xếp loại:{' '}
              <span className={toneStyles}>{stats.evaluation.label}</span>
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-[#526071] sm:text-[15px]">
              {stats.evaluation.note}
            </p>
          </div>

          <div className="flex flex-wrap items-baseline gap-6 border-t border-[#EAECF0] pt-4 lg:border-t-0 lg:pt-0">
            <div>
              <div className="text-xs text-[#526071]">Điểm thang 10</div>
              <div
                className={`font-mono tabular-nums mt-0.5 text-4xl font-semibold ${toneStyles}`}
              >
                {stats.score10.toFixed(1)}
              </div>
            </div>
            <div>
              <div className="text-xs text-[#526071]">Số câu đúng</div>
              <div className="font-mono tabular-nums mt-0.5 text-2xl font-semibold text-[#141923]">
                {stats.correct}/{stats.total}
              </div>
            </div>
            <div>
              <div className="text-xs text-[#526071]">Thời gian</div>
              <div className="font-mono tabular-nums mt-0.5 text-2xl font-semibold text-[#141923]">
                {formatDuration(durationSec)}
              </div>
            </div>
          </div>
        </div>

        {/* Clean hairline metric row */}
        <div className="relative z-20 mt-6 grid grid-cols-2 gap-4 border-t border-[#EAECF0] pt-5 sm:grid-cols-4">
          <div>
            <div className="text-xs text-[#526071]">Chính xác</div>
            <div className="font-mono tabular-nums mt-1 text-base font-semibold text-[#047857]">
              {stats.correct} câu ({stats.accuracy}%)
            </div>
          </div>
          <div>
            <div className="text-xs text-[#526071]">Chưa đúng</div>
            <div className="font-mono tabular-nums mt-1 text-base font-semibold text-[#B91C1C]">
              {stats.wrong} câu
            </div>
          </div>
          <div>
            <div className="text-xs text-[#526071]">Chưa trả lời</div>
            <div className="font-mono tabular-nums mt-1 text-base font-semibold text-[#526071]">
              {stats.unanswered} câu
            </div>
          </div>
          <div>
            <div className="text-xs text-[#526071]">Chuỗi đúng dài nhất</div>
            <div className="font-mono tabular-nums mt-1 text-base font-semibold text-[#B45309]">
              {bestStreak} câu liên tiếp
            </div>
          </div>
        </div>

        {/* Action controls */}
        <div className="relative z-20 mt-6 flex flex-wrap items-center gap-3 border-t border-[#EAECF0] pt-5">
          <button
            type="button"
            onClick={onRetryAllShuffled}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#1E3A8A] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#172E6E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
          >
            <Shuffle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Xáo trộn & làm lại toàn bộ</span>
          </button>

          {stats.wrongIds.length > 0 && (
            <button
              type="button"
              onClick={() => onRetryWrongOnly(stats.wrongIds)}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-[#D0D5DD] bg-white px-4 py-2.5 text-sm font-medium text-[#141923] transition-colors hover:bg-[#F2F4F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
            >
              <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Làm lại {stats.wrongIds.length} câu chưa đúng</span>
            </button>
          )}

          <button
            type="button"
            onClick={onGoToTrueFalse}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg px-4 py-2.5 text-sm font-medium text-[#1E3A8A] transition-colors hover:bg-[#EEF2FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
          >
            <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Chuyển sang Đúng / Sai (Chương 1)</span>
          </button>
        </div>
      </div>

      {/* Review list */}
      <div className="mt-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-display text-xl font-semibold text-[#141923]">
            Xem lại chi tiết từng câu & lời giảng
          </h2>

          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[#EAECF0]/80 p-1">
            {(
              [
                { id: 'all', label: `Tất cả (${stats.total})` },
                { id: 'wrong', label: `Chưa đúng (${stats.wrongIds.length})` },
                { id: 'correct', label: `Đúng (${stats.correct})` },
                { id: 'flagged', label: `Đánh dấu (${flaggedIds.size})` },
              ] as { id: ReviewFilter; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  effectiveFilter === tab.id
                    ? 'bg-white text-[#141923] shadow-sm'
                    : 'text-[#526071] hover:text-[#141923]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 divide-y divide-[#E4E7EC] rounded-xl border border-[#E4E7EC] bg-white">
          {filteredQuestions.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#526071]">
              Không có câu hỏi nào trong nhóm lọc này.
            </div>
          ) : (
            filteredQuestions.map((q) => {
              const chosen = answers[q.id];
              const isCorrect = chosen === q.correctKey;
              const isUnanswered = !chosen;
              return (
                <article key={q.id} className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#526071]">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono tabular-nums font-medium text-[#1E3A8A]">
                        Chương {q.chapter ?? 1} · Câu gốc {q.originalNumber}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{q.topic}</span>
                      <span aria-hidden="true">·</span>
                      <span>Trang {q.page}</span>
                      {q.starred && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 font-medium text-[#B45309]">
                            <Star className="h-3 w-3 fill-[#B45309]" aria-hidden="true" />
                            Trọng tâm
                          </span>
                        </>
                      )}
                    </div>

                    {isCorrect ? (
                      <span className="inline-flex items-center gap-1.5 font-medium text-[#047857]">
                        <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                        Chính xác
                      </span>
                    ) : isUnanswered ? (
                      <span className="inline-flex items-center gap-1.5 font-medium text-[#526071]">
                        Chưa trả lời
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 font-medium text-[#B91C1C]">
                        <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        Chưa chính xác
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2.5 text-[15px] font-semibold leading-snug text-[#141923] sm:text-base">
                    {q.question}
                  </h3>

                  <div className="mt-3.5 grid gap-2 sm:grid-cols-2">
                    {q.displayOptions.map((opt) => {
                      const isRight = opt.key === q.correctKey;
                      const isPicked = opt.key === chosen;
                      let style = 'border-[#E4E7EC] bg-[#F9FAFB] text-[#344054]';
                      if (isRight) {
                        style = 'border-[#A7F3D0] bg-[#ECFDF5] text-[#065F46] font-medium';
                      } else if (isPicked && !isRight) {
                        style = 'border-[#FECACA] bg-[#FEF2F2] text-[#991B1B]';
                      }
                      return (
                        <div
                          key={opt.key}
                          className={`flex items-start gap-2.5 rounded-lg border px-3.5 py-2.5 text-sm ${style}`}
                        >
                          <span className="font-mono font-semibold uppercase">
                            {opt.key}.
                          </span>
                          <span className="flex-1 leading-snug">{opt.text}</span>
                          {isRight && (
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#047857]"
                              aria-label="Đáp án đúng"
                            />
                          )}
                          {isPicked && !isRight && (
                            <XCircle
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#B91C1C]"
                              aria-label="Đáp án em đã chọn"
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-3.5">
                    <LecturerGuideCard
                      compact
                      correctKey={q.correctKey}
                      explanation={q.explanation}
                      whyNotOthers={q.whyNotOthers}
                      memoryTip={q.memoryTip}
                      academicNote={q.academicNote}
                      status={
                        isCorrect
                          ? 'correct'
                          : isUnanswered
                            ? 'neutral'
                            : 'wrong'
                      }
                    />
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
