import React, { useEffect, useMemo, useState } from 'react';
import {
  Search,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertTriangle,
  Star,
} from 'lucide-react';
import {
  QuizPartId,
  QuizPartInfo,
  TRUE_FALSE_QUESTIONS,
  getQuestionsByPart,
  getTopicsByPart,
} from '../data/questions';
import { AnswerKeySource, getEffectiveAnswerKey } from '../utils/quiz';
import { LecturerGuideCard } from './LecturerGuideCard';

interface QuestionBankViewProps {
  activePart: QuizPartId;
  partInfo: QuizPartInfo;
  answerSource: AnswerKeySource;
  onAnswerSourceChange: (source: AnswerKeySource) => void;
}

type BankFilter = 'all' | 'starred' | 'notes';

export const QuestionBankView: React.FC<QuestionBankViewProps> = ({
  activePart,
  partInfo,
  answerSource,
  onAnswerSourceChange,
}) => {
  const [search, setSearch] = useState('');
  const [topic, setTopic] = useState('Tất cả chủ đề');
  const [quickFilter, setQuickFilter] = useState<BankFilter>('all');
  const [showAllAnswers, setShowAllAnswers] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Set<number>>(new Set());

  useEffect(() => {
    setTopic('Tất cả chủ đề');
  }, [activePart]);

  const partQuestions = useMemo(() => getQuestionsByPart(activePart), [activePart]);
  const partTopics = useMemo(() => getTopicsByPart(activePart), [activePart]);

  const toggleItemReveal = (id: number) => {
    setRevealedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const filteredMcqs = useMemo(() => {
    const query = search.trim().toLowerCase();
    return partQuestions.filter((q) => {
      if (topic !== 'Tất cả chủ đề' && q.topic !== topic) return false;
      if (quickFilter === 'starred' && !q.starred) return false;
      if (quickFilter === 'notes' && !q.academicNote) return false;
      if (!query) return true;
      return (
        q.question.toLowerCase().includes(query) ||
        q.options.some((o) => o.text.toLowerCase().includes(query)) ||
        q.topic.toLowerCase().includes(query) ||
        `chương ${q.chapter ?? 1}`.includes(query) ||
        `câu ${q.originalNumber}`.includes(query)
      );
    });
  }, [partQuestions, search, topic, quickFilter]);

  return (
    <div className="space-y-6 animate-panel-enter">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-medium text-[#526071]">
            {partInfo.partLabel} · {partInfo.pageRange} · {partInfo.mcqCount} câu trắc nghiệm
            {partInfo.trueFalseCount > 0
              ? ` · ${partInfo.trueFalseCount} nhận định Đúng / Sai`
              : ''}
          </p>
          <h1 className="font-display mt-1.5 text-2xl font-semibold text-[#141923] sm:text-3xl">
            Ngân hàng câu hỏi — {partInfo.title}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex items-center gap-1 rounded-lg bg-[#EAECF0]/85 p-1">
            <button
              type="button"
              onClick={() => onAnswerSourceChange('image')}
              className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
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
              className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                answerSource === 'textbook'
                  ? 'bg-white text-[#141923] shadow-sm'
                  : 'text-[#526071] hover:text-[#141923]'
              }`}
            >
              Chuẩn giáo trình
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              setShowAllAnswers((v) => !v);
              setRevealedIds(new Set());
            }}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-[#D0D5DD] bg-white px-4 py-2 text-xs font-medium text-[#141923] transition-colors hover:bg-[#F2F4F7] sm:text-sm"
          >
            {showAllAnswers ? (
              <>
                <EyeOff className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Ẩn tất cả đáp án</span>
              </>
            ) : (
              <>
                <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Hiện tất cả đáp án</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Filter & Search bar */}
      <div className="flex flex-col gap-3 rounded-xl border border-[#E4E7EC] bg-white p-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#98A2B3]"
            aria-hidden="true"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tìm theo từ khóa, nội dung câu hỏi hoặc số câu..."
            className="w-full rounded-lg border border-[#D0D5DD] bg-[#F9FAFB] py-2 pl-9 pr-3 text-sm text-[#141923] placeholder:text-[#98A2B3] focus:border-[#1E3A8A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
          />
        </div>

        <select
          aria-label="Lọc theo chủ đề"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="rounded-lg border border-[#D0D5DD] bg-white px-3 py-2 text-sm text-[#141923] focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/15"
        >
          {partTopics.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>

        <div className="inline-flex items-center gap-1 rounded-lg bg-[#EAECF0]/85 p-1">
          {(
            [
              { id: 'all', label: 'Tất cả' },
              { id: 'starred', label: 'Trọng tâm' },
              { id: 'notes', label: 'Cần đối chiếu' },
            ] as { id: BankFilter; label: string }[]
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setQuickFilter(f.id)}
              className={`whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                quickFilter === f.id
                  ? 'bg-white text-[#141923] shadow-sm'
                  : 'text-[#526071] hover:text-[#141923]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* MCQ List */}
      <div className="divide-y divide-[#E4E7EC] rounded-xl border border-[#E4E7EC] bg-white">
        {filteredMcqs.length === 0 ? (
          <div className="p-8 text-center text-sm text-[#526071]">
            Không tìm thấy câu hỏi phù hợp với bộ lọc hiện tại.
          </div>
        ) : (
          filteredMcqs.map((q) => {
            const isShown = showAllAnswers || revealedIds.has(q.id);
            const effectiveKey = getEffectiveAnswerKey(q, answerSource);

            return (
              <article key={q.id} className="p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#526071]">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono tabular-nums font-semibold text-[#1E3A8A]">
                      Chương {q.chapter ?? 1} · Câu {q.originalNumber}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{q.topic}</span>
                    <span aria-hidden="true">·</span>
                    <span>Trang {q.page}</span>
                    {q.starred && (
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
                    {q.academicNote && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 font-medium text-[#92400E]">
                          <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                          Có lưu ý đối chiếu
                        </span>
                      </>
                    )}
                  </div>

                  {!showAllAnswers && (
                    <button
                      type="button"
                      onClick={() => toggleItemReveal(q.id)}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium text-[#1E3A8A] transition-colors hover:bg-[#EEF2FF]"
                    >
                      {isShown ? (
                        <>
                          <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                          Ẩn đáp án
                        </>
                      ) : (
                        <>
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          Xem đáp án
                        </>
                      )}
                    </button>
                  )}
                </div>

                <h2 className="mt-2 text-[15px] font-semibold leading-snug text-[#141923] sm:text-base">
                  {q.question}
                </h2>

                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {q.options.map((opt) => {
                    const isRight = isShown && opt.key === effectiveKey;
                    return (
                      <div
                        key={opt.key}
                        className={`flex items-start gap-2.5 rounded-lg border px-3.5 py-2.5 text-sm ${
                          isRight
                            ? 'border-[#10B981] bg-[#ECFDF5] font-medium text-[#065F46]'
                            : 'border-[#E4E7EC] bg-[#F9FAFB] text-[#344054]'
                        }`}
                      >
                        <span className="font-mono font-semibold uppercase">
                          {opt.key}.
                        </span>
                        <span className="flex-1">{opt.text}</span>
                        {isRight && (
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#047857]"
                            aria-label="Đáp án đúng"
                          />
                        )}
                      </div>
                    );
                  })}
                </div>

                {isShown && (
                  <div className="mt-3.5">
                    <LecturerGuideCard
                      compact
                      correctKey={effectiveKey}
                      explanation={q.explanation}
                      whyNotOthers={q.whyNotOthers}
                      memoryTip={q.memoryTip}
                      academicNote={q.academicNote}
                    />
                  </div>
                )}
              </article>
            );
          })
        )}
      </div>

      {/* Part II Preview */}
      {activePart !== 'ch2' ? (
        <div className="pt-2">
          <h2 className="font-display text-xl font-semibold text-[#141923]">
            Chương 1 · 5 câu Đúng / Sai và giải thích ngắn gọn (Trang 17)
          </h2>
          <div className="mt-3 divide-y divide-[#E4E7EC] rounded-xl border border-[#E4E7EC] bg-white">
            {TRUE_FALSE_QUESTIONS.map((item) => {
              const isShown = showAllAnswers || revealedIds.has(item.id);
              return (
                <article key={item.id} className="p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#526071]">
                    <span>
                      <span className="font-mono tabular-nums font-semibold text-[#1E3A8A]">
                        Câu {item.originalNumber}
                      </span>{' '}
                      · Trang {item.page}
                    </span>
                    {!showAllAnswers && (
                      <button
                        type="button"
                        onClick={() => toggleItemReveal(item.id)}
                        className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium text-[#1E3A8A] transition-colors hover:bg-[#EEF2FF]"
                      >
                        {isShown ? (
                          <>
                            <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                            Ẩn đáp án
                          </>
                        ) : (
                          <>
                            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                            Xem đáp án
                          </>
                        )}
                      </button>
                    )}
                  </div>
                  <p className="mt-2 text-[15px] font-semibold text-[#141923]">
                    “{item.statement}”
                  </p>
                  {isShown && (
                    <div className="animate-panel-enter mt-3 rounded-lg border border-[#E4E7EC] bg-[#F8FAFC] p-3.5 text-sm leading-relaxed text-[#344054]">
                      <span
                        className={`font-semibold ${
                          item.answer ? 'text-[#047857]' : 'text-[#B91C1C]'
                        }`}
                      >
                        {item.answer ? 'ĐÚNG. ' : 'SAI. '}
                      </span>
                      {item.explanation.replace(/^(ĐÚNG|SAI)\.\s*/, '')}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      ) : (
        <p className="text-xs text-[#667085]">
          Lưu ý: Tài liệu Chương 2 (trang 41–57) gồm toàn bộ 80 câu trắc nghiệm. 5 nhận định Đúng / Sai nằm trong Phần 2 (Chương 1) hoặc Phần 1 (Trộn đề).
        </p>
      )}
    </div>
  );
};
