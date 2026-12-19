import React from 'react';
import { QUIZ_PARTS, QuizPartId } from '../data/questions';

interface ChapterSwitcherProps {
  activePart: QuizPartId;
  onSelectPart: (part: QuizPartId) => void;
}

export const ChapterSwitcher: React.FC<ChapterSwitcherProps> = ({
  activePart,
  onSelectPart,
}) => {
  return (
    <div
      role="tablist"
      aria-label="Chọn phần ôn tập"
      className="mb-5 grid grid-cols-1 gap-2.5 md:grid-cols-3"
    >
      {QUIZ_PARTS.map((part) => {
        const isActive = activePart === part.id;
        return (
          <button
            key={part.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelectPart(part.id)}
            className={`group flex w-full flex-col justify-between gap-1.5 rounded-xl border px-4 py-3 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] ${
              isActive
                ? 'border-[#1E3A8A] bg-white shadow-[0_2px_10px_rgba(30,58,138,0.08)]'
                : 'border-[#E4E7EC] bg-white/75 hover:border-[#98A2B3] hover:bg-white'
            }`}
          >
            <div className="flex items-center justify-between gap-2 text-xs">
              <div className="flex flex-wrap items-center gap-1.5">
                <span
                  className={`font-semibold ${
                    isActive ? 'text-[#1E3A8A]' : 'text-[#526071]'
                  }`}
                >
                  {part.partLabel}
                </span>
                <span aria-hidden="true" className="text-[#CBD5E1]">
                  ·
                </span>
                <span className="font-mono tabular-nums text-[#526071]">
                  {part.mcqCount} trắc nghiệm
                  {part.trueFalseCount > 0 ? ` · ${part.trueFalseCount} Đ/S` : ''}
                </span>
              </div>
              <span
                className={`shrink-0 whitespace-nowrap text-[11px] font-medium ${
                  isActive
                    ? 'text-[#1E3A8A]'
                    : 'text-[#667085] group-hover:text-[#344054]'
                }`}
              >
                {isActive ? 'Đang chọn' : 'Chọn'}
              </span>
            </div>

            <div className="min-w-0">
              <div
                className={`truncate text-sm font-semibold ${
                  isActive ? 'text-[#141923]' : 'text-[#344054]'
                }`}
              >
                {part.title}
              </div>
              <div className="mt-0.5 truncate text-xs text-[#667085]">
                {part.pageRange}
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
};
