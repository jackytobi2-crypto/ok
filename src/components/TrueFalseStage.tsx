import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  Shuffle,
  Send,
} from 'lucide-react';
import { QuizPartId, TRUE_FALSE_QUESTIONS } from '../data/questions';
import {
  buildTrueFalseDeck,
  getGradeEvaluation,
  playFeedbackSound,
  toTenPointScale,
} from '../utils/quiz';
import { ParticleBurst } from './ParticleBurst';

interface TrueFalseStageProps {
  activePart: QuizPartId;
  soundEnabled: boolean;
  onSaveAttempt: (score: number, total: number, durationSec: number) => void;
}

export const TrueFalseStage: React.FC<TrueFalseStageProps> = ({
  activePart,
  soundEnabled,
  onSaveAttempt,
}) => {
  const [attempt, setAttempt] = useState(1);
  const [deck, setDeck] = useState(() =>
    buildTrueFalseDeck(TRUE_FALSE_QUESTIONS, true)
  );
  const [choices, setChoices] = useState<Record<number, boolean>>({});
  const [notes, setNotes] = useState<Record<number, string>>({});
  const [burstTarget, setBurstTarget] = useState<number | null>(null);
  const [burstSeq, setBurstSeq] = useState(0);
  const [shakeTarget, setShakeTarget] = useState<number | null>(null);
  const [shakeSeq, setShakeSeq] = useState(0);
  const [savedForAttempt, setSavedForAttempt] = useState(false);
  const [startedAt, setStartedAt] = useState(() => Date.now());

  const stats = useMemo(() => {
    let answered = 0;
    let correct = 0;
    deck.forEach((q) => {
      if (choices[q.id] !== undefined) {
        answered += 1;
        if (choices[q.id] === q.answer) correct += 1;
      }
    });
    const total = deck.length;
    const score10 = toTenPointScale(correct, total);
    return { answered, correct, total, score10 };
  }, [deck, choices]);

  useEffect(() => {
    if (stats.answered === stats.total && !savedForAttempt) {
      const durationSec = Math.round((Date.now() - startedAt) / 1000);
      onSaveAttempt(stats.correct, stats.total, durationSec);
      setSavedForAttempt(true);
      if (soundEnabled) {
        playFeedbackSound(stats.score10 >= 8.0 ? 'finishHigh' : 'finish');
      }
    }
  }, [stats, savedForAttempt, startedAt, onSaveAttempt, soundEnabled]);

  const handleChoose = (questionId: number, value: boolean, expected: boolean) => {
    if (choices[questionId] !== undefined) return;
    setChoices((prev) => ({ ...prev, [questionId]: value }));
    if (value === expected) {
      setBurstTarget(questionId);
      setBurstSeq((s) => s + 1);
      setShakeTarget(null);
      if (soundEnabled) playFeedbackSound('correct', stats.correct + 1);
    } else {
      setShakeTarget(questionId);
      setShakeSeq((s) => s + 1);
      setBurstTarget(null);
      if (soundEnabled) playFeedbackSound('wrong');
    }
  };

  const handleRestartShuffled = () => {
    setDeck(buildTrueFalseDeck(TRUE_FALSE_QUESTIONS, true));
    setChoices({});
    setNotes({});
    setBurstTarget(null);
    setShakeTarget(null);
    setSavedForAttempt(false);
    setStartedAt(Date.now());
    setAttempt((a) => a + 1);
    if (soundEnabled) playFeedbackSound('shuffle');
  };

  const evaluation = getGradeEvaluation(stats.score10);

  return (
    <div className="space-y-6 animate-panel-enter">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium text-[#526071]">
            Chương 1 · Phần II · Trang 17 · Xáo trộn thứ tự · Lượt làm thứ{' '}
            <span className="font-mono tabular-nums">{attempt}</span>
          </p>
          <h1 className="font-display mt-1.5 text-2xl font-semibold text-[#141923] sm:text-3xl">
            Xác định Đúng / Sai và giải thích ngắn gọn
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-[#526071]">
            Em hãy thử tự viết giải thích ngắn bằng lời của mình trước khi chọn Đúng hoặc Sai để rèn tư duy phản biện cho bài thi tự luận nhé.
          </p>
          {activePart === 'ch2' && (
            <p className="mt-2 text-xs font-medium text-[#1E3A8A]">
              Lưu ý: 5 nhận định Đúng / Sai dưới đây thuộc Chương 1 (trang 17). Bộ câu hỏi Chương 2 (trang 41–57) toàn bộ là 80 câu trắc nghiệm.
            </p>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-4">
          <div className="text-right">
            <div className="text-[11px] text-[#526071]">Điểm tự động</div>
            <div className="font-mono tabular-nums text-xl font-semibold text-[#1E3A8A]">
              {stats.correct}/{stats.total} ({stats.score10.toFixed(1)} đ)
            </div>
          </div>
          <button
            type="button"
            onClick={handleRestartShuffled}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-[#D0D5DD] bg-white px-4 py-2 text-sm font-medium text-[#141923] transition-colors hover:bg-[#F2F4F7]"
          >
            <Shuffle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Xáo trộn làm lại</span>
          </button>
        </div>
      </div>

      {stats.answered === stats.total && (
        <div className="animate-panel-enter flex flex-col gap-3 rounded-xl border border-[#A7F3D0] bg-[#ECFDF5] p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#065F46]">
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>
                Đã hoàn thành Phần II — Xếp loại: {evaluation.label} (
                {stats.score10.toFixed(1)} / 10)
              </span>
            </div>
            <p className="mt-1 text-sm text-[#047857]">{evaluation.note}</p>
          </div>
          <button
            type="button"
            onClick={handleRestartShuffled}
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#047857] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#065F46]"
          >
            <Shuffle className="h-4 w-4" aria-hidden="true" />
            <span>Làm lại lượt mới</span>
          </button>
        </div>
      )}

      <div className="space-y-4">
        {deck.map((item, idx) => {
          const picked = choices[item.id];
          const isAnswered = picked !== undefined;
          const isRight = picked === item.answer;

          return (
            <article
              key={`${attempt}-${item.id}`}
              className="rounded-xl border border-[#E4E7EC] bg-white p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#526071]">
                <span>
                  <span className="font-mono tabular-nums font-semibold text-[#1E3A8A]">
                    Nhận định {idx + 1} / {deck.length}
                  </span>{' '}
                  · Câu gốc {item.originalNumber} · Trang {item.page}
                </span>
                {isAnswered && (
                  <span
                    className={`inline-flex items-center gap-1.5 font-semibold ${
                      isRight ? 'text-[#047857]' : 'text-[#B91C1C]'
                    }`}
                  >
                    {isRight ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        Chính xác
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4 w-4" aria-hidden="true" />
                        Chưa chính xác
                      </>
                    )}
                  </span>
                )}
              </div>

              <h2 className="font-display mt-3 text-lg font-semibold leading-snug text-[#141923] sm:text-xl">
                “{item.statement}”
              </h2>

              {/* Optional student explanation textarea */}
              <div className="mt-4">
                <label
                  htmlFor={`note-${item.id}`}
                  className="mb-1.5 block text-xs font-medium text-[#526071]"
                >
                  Giải thích ngắn gọn của em (không bắt buộc — dùng để tự đối chiếu với đáp án mẫu)
                </label>
                <textarea
                  id={`note-${item.id}`}
                  rows={2}
                  value={notes[item.id] ?? ''}
                  onChange={(e) =>
                    setNotes((prev) => ({ ...prev, [item.id]: e.target.value }))
                  }
                  placeholder="Nhập lập luận ngắn của em tại đây..."
                  className="w-full rounded-lg border border-[#D0D5DD] bg-[#F9FAFB] px-3.5 py-2.5 text-sm text-[#141923] placeholder:text-[#98A2B3] focus:border-[#1E3A8A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
                />
              </div>

              {/* True / False Buttons */}
              <div className="mt-4 flex flex-wrap gap-3">
                {[
                  { value: true, label: 'Đúng' },
                  { value: false, label: 'Sai' },
                ].map((opt) => {
                  const isChosen = picked === opt.value;
                  const isCorrectChoice = opt.value === item.answer;
                  let cls =
                    'border-[#D0D5DD] bg-white text-[#141923] hover:border-[#1E3A8A] hover:bg-[#EEF2FF]/50';
                  let anim = '';

                  if (isAnswered) {
                    if (isCorrectChoice) {
                      cls = 'border-[#10B981] bg-[#ECFDF5] text-[#065F46] font-semibold';
                      if (isChosen && burstTarget === item.id) {
                        anim = 'animate-correct-pop';
                      }
                    } else if (isChosen && !isCorrectChoice) {
                      cls = 'border-[#EF4444] bg-[#FEF2F2] text-[#991B1B] font-semibold';
                      if (shakeTarget === item.id) anim = 'animate-wrong-shake';
                    } else {
                      cls = 'border-[#EAECF0] bg-[#F9FAFB] text-[#98A2B3]';
                    }
                  }

                  return (
                    <button
                      key={`${opt.label}-${
                        isChosen && shakeTarget === item.id ? shakeSeq : 0
                      }`}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleChoose(item.id, opt.value, item.answer)}
                      className={`relative inline-flex min-w-[132px] items-center justify-center gap-2 rounded-lg border px-5 py-2.5 text-sm font-medium transition-colors disabled:cursor-default ${cls} ${anim}`}
                    >
                      {isAnswered && isCorrectChoice && (
                        <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                      )}
                      {isAnswered && isChosen && !isCorrectChoice && (
                        <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      )}
                      <span>{opt.label}</span>
                      {isAnswered &&
                        isChosen &&
                        isCorrectChoice &&
                        burstTarget === item.id && (
                          <ParticleBurst triggerKey={`${item.id}-${burstSeq}`} />
                        )}
                    </button>
                  );
                })}
              </div>

              {/* Model Answer Reveal */}
              {isAnswered && (
                <div className="animate-panel-enter mt-5 rounded-xl border border-[#E4E7EC] bg-[#F8FAFC] p-4">
                  <div className="text-sm font-semibold text-[#1E3A8A]">
                    Đáp án & giải thích mẫu của giảng viên
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#344054]">
                    {item.explanation}
                  </p>
                  <ul className="mt-3 space-y-1 border-t border-[#E4E7EC] pt-3 text-xs text-[#526071]">
                    {item.keyPoints.map((kp, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="font-mono font-semibold text-[#1E3A8A]">
                          {i + 1}.
                        </span>
                        <span>{kp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
};
