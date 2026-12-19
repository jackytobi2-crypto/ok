import React from 'react';
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  BookOpen,
  Lightbulb,
  Filter,
} from 'lucide-react';
import { OptionKey } from '../data/questions';

interface LecturerGuideCardProps {
  correctKey: OptionKey;
  explanation: string;
  whyNotOthers: string;
  memoryTip: string;
  academicNote?: string;
  status?: 'correct' | 'wrong' | 'neutral';
  feedbackQuote?: string;
  compact?: boolean;
}

export const LecturerGuideCard: React.FC<LecturerGuideCardProps> = ({
  correctKey,
  explanation,
  whyNotOthers,
  memoryTip,
  academicNote,
  status = 'neutral',
  feedbackQuote,
  compact = false,
}) => {
  const wrapperClass =
    status === 'correct'
      ? 'border-[#A7F3D0] bg-[#ECFDF5]/65'
      : status === 'wrong'
        ? 'border-[#FECACA] bg-[#FEF2F2]/65'
        : 'border-[#E4E7EC] bg-[#F8FAFC]';

  return (
    <div
      className={`animate-panel-enter rounded-xl border ${
        compact ? 'p-3.5 sm:p-4' : 'p-4 sm:p-5'
      } ${wrapperClass}`}
    >
      {status !== 'neutral' && feedbackQuote && (
        <div className="mb-3 flex items-center gap-2 border-b border-black/10 pb-2.5 text-sm font-semibold">
          {status === 'correct' ? (
            <>
              <CheckCircle2
                className="h-4 w-4 shrink-0 text-[#047857]"
                aria-hidden="true"
              />
              <span className="text-[#065F46]">{feedbackQuote}</span>
            </>
          ) : (
            <>
              <XCircle
                className="h-4 w-4 shrink-0 text-[#B91C1C]"
                aria-hidden="true"
              />
              <span className="text-[#991B1B]">{feedbackQuote}</span>
            </>
          )}
        </div>
      )}

      <div className="space-y-3 text-sm leading-relaxed text-[#344054]">
        {/* 1. Why the correct answer is right */}
        <div className="flex items-start gap-2.5">
          <BookOpen
            className="mt-0.5 h-4 w-4 shrink-0 text-[#1E3A8A]"
            aria-hidden="true"
          />
          <div>
            <div className="font-semibold text-[#141923]">
              Vì sao chọn phương án{' '}
              <span className="font-mono uppercase text-[#1E3A8A]">
                {correctKey}
              </span>
              ?
            </div>
            <p className="mt-0.5">{explanation}</p>
          </div>
        </div>

        {/* 2. Why the other distractors are eliminated */}
        <div className="flex items-start gap-2.5 border-t border-black/8 pt-2.5">
          <Filter
            className="mt-0.5 h-4 w-4 shrink-0 text-[#526071]"
            aria-hidden="true"
          />
          <div>
            <div className="font-semibold text-[#344054]">
              Loại trừ các phương án còn lại
            </div>
            <p className="mt-0.5 text-[13.5px] text-[#475467]">
              {whyNotOthers}
            </p>
          </div>
        </div>

        {/* 3. Quick exam memory tip */}
        <div className="flex items-start gap-2.5 rounded-lg bg-white/80 px-3 py-2 text-[13px] text-[#1E3A8A] ring-1 ring-inset ring-[#E4E7EC]">
          <Lightbulb
            className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]"
            aria-hidden="true"
          />
          <div>
            <span className="font-semibold text-[#141923]">Mẹo nhớ nhanh: </span>
            <span>{memoryTip}</span>
          </div>
        </div>

        {/* 4. Academic comparison note if image key differs from textbook key */}
        {academicNote && (
          <div className="flex items-start gap-2 rounded-lg bg-[#FFFBEB] px-3 py-2 text-[13px] leading-relaxed text-[#92400E] ring-1 ring-inset ring-[#FDE68A]">
            <AlertTriangle
              className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]"
              aria-hidden="true"
            />
            <span>{academicNote}</span>
          </div>
        )}
      </div>
    </div>
  );
};
