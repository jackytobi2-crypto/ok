import React from 'react';
import { Shuffle } from 'lucide-react';

export type AppView = 'quiz' | 'truefalse' | 'bank' | 'history';

interface HeaderProps {
  activeView: AppView;
  onSelectView: (view: AppView) => void;
  onShuffleRestart: () => void;
}

const NAV_ITEMS: { id: AppView; label: string }[] = [
  { id: 'quiz', label: 'Trắc nghiệm' },
  { id: 'truefalse', label: 'Đúng / Sai' },
  { id: 'bank', label: 'Ngân hàng câu' },
  { id: 'history', label: 'Lịch sử' },
];

export const Header: React.FC<HeaderProps> = ({
  activeView,
  onSelectView,
  onShuffleRestart,
}) => {
  return (
    <header className="sticky top-0 z-30 border-b border-[#E4E7EC] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        {/* Zone 1: Single-element brand wordmark */}
        <button
          type="button"
          onClick={() => onSelectView('quiz')}
          className="font-display shrink-0 whitespace-nowrap text-lg font-semibold tracking-tight text-[#141923] transition-colors hover:text-[#1E3A8A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A]"
        >
          Triết học Mác – Lênin
        </button>

        {/* Zone 2: 4 clean single-line navigation links */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden items-center gap-6 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectView(item.id)}
                className={`relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A] ${
                  isActive
                    ? 'text-[#1E3A8A]'
                    : 'text-[#526071] hover:text-[#141923]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[15px] h-[2px] bg-[#1E3A8A]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onShuffleRestart}
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#1E3A8A] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#172E6E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] sm:text-sm"
          >
            <Shuffle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Làm đề mới</span>
          </button>
        </div>
      </div>

      {/* Compact mobile nav bar */}
      <nav
        aria-label="Điều hướng di động"
        className="flex items-center gap-1 overflow-x-auto border-t border-[#EAECF0] px-3 py-1.5 md:hidden"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectView(item.id)}
              className={`shrink-0 whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                isActive
                  ? 'bg-[#EEF2FF] text-[#1E3A8A]'
                  : 'text-[#526071] hover:bg-[#F2F4F7] hover:text-[#141923]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
