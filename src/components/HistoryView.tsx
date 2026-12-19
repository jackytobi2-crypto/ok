import React, { useState } from 'react';
import { Trash2, Shuffle } from 'lucide-react';
import {
  QuizAttemptRecord,
  formatDuration,
  getGradeEvaluation,
} from '../utils/quiz';

interface HistoryViewProps {
  history: QuizAttemptRecord[];
  onClearHistory: () => void;
  onStartNewQuiz: () => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({
  history,
  onClearHistory,
  onStartNewQuiz,
}) => {
  const [confirmClear, setConfirmClear] = useState(false);

  const summary = history.reduce(
    (acc, rec) => {
      acc.count += 1;
      if (rec.score10 > acc.best) acc.best = rec.score10;
      acc.sum += rec.score10;
      return acc;
    },
    { count: 0, best: 0, sum: 0 }
  );
  const avg = summary.count > 0 ? summary.sum / summary.count : 0;

  return (
    <div className="space-y-6 animate-panel-enter">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium text-[#526071]">
            Lưu tự động trên trình duyệt của em
          </p>
          <h1 className="font-display mt-1.5 text-2xl font-semibold text-[#141923] sm:text-3xl">
            Lịch sử các lượt làm bài
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {history.length > 0 && (
            confirmClear ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onClearHistory();
                    setConfirmClear(false);
                  }}
                  className="whitespace-nowrap rounded-lg bg-[#B91C1C] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#991B1B]"
                >
                  Xác nhận xóa
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="whitespace-nowrap rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2 text-xs font-medium text-[#344054] hover:bg-[#F2F4F7]"
                >
                  Hủy
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2 text-xs font-medium text-[#526071] transition-colors hover:bg-[#F2F4F7] hover:text-[#B91C1C]"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Xóa lịch sử</span>
              </button>
            )
          )}
          <button
            type="button"
            onClick={onStartNewQuiz}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#1E3A8A] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#172E6E] sm:text-sm"
          >
            <Shuffle className="h-4 w-4" aria-hidden="true" />
            <span>Làm đề mới</span>
          </button>
        </div>
      </div>

      {history.length > 0 && (
        <div className="grid grid-cols-1 gap-4 rounded-xl border border-[#E4E7EC] bg-white p-5 sm:grid-cols-3">
          <div>
            <div className="text-xs text-[#526071]">Tổng số lượt hoàn thành</div>
            <div className="font-mono tabular-nums mt-1 text-2xl font-semibold text-[#141923]">
              {summary.count}
            </div>
          </div>
          <div>
            <div className="text-xs text-[#526071]">Điểm cao nhất</div>
            <div className="font-mono tabular-nums mt-1 text-2xl font-semibold text-[#047857]">
              {summary.best.toFixed(1)} / 10
            </div>
          </div>
          <div>
            <div className="text-xs text-[#526071]">Điểm trung bình</div>
            <div className="font-mono tabular-nums mt-1 text-2xl font-semibold text-[#1E3A8A]">
              {avg.toFixed(1)} / 10
            </div>
          </div>
        </div>
      )}

      <div className="overflow-hidden rounded-xl border border-[#E4E7EC] bg-white">
        {history.length === 0 ? (
          <div className="p-12 text-center">
            <p className="font-display text-lg font-semibold text-[#141923]">
              Chưa có lượt làm bài nào được ghi lại
            </p>
            <p className="mt-1.5 text-sm text-[#526071]">
              Hoàn thành một lượt Trắc nghiệm hoặc Đúng / Sai để theo dõi sự tiến bộ của em qua từng lần xáo trộn đề.
            </p>
            <button
              type="button"
              onClick={onStartNewQuiz}
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#1E3A8A] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#172E6E]"
            >
              <Shuffle className="h-4 w-4" aria-hidden="true" />
              <span>Bắt đầu lượt đầu tiên</span>
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E4E7EC] bg-[#F8FAFC] text-xs font-medium text-[#526071]">
                  <th className="px-5 py-3">Thời gian nộp</th>
                  <th className="px-5 py-3">Nội dung</th>
                  <th className="px-5 py-3">Số câu đúng</th>
                  <th className="px-5 py-3">Điểm /10</th>
                  <th className="px-5 py-3">Xếp loại</th>
                  <th className="px-5 py-3">Thời lượng</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAECF0]">
                {history.map((rec) => {
                  const grade = getGradeEvaluation(rec.score10);
                  const dateLabel = new Date(rec.timestamp).toLocaleString(
                    'vi-VN',
                    {
                      hour: '2-digit',
                      minute: '2-digit',
                      day: '2-digit',
                      month: '2-digit',
                      year: 'numeric',
                    }
                  );
                  return (
                    <tr key={rec.id} className="hover:bg-[#F9FAFB]">
                      <td className="font-mono tabular-nums whitespace-nowrap px-5 py-3.5 text-xs text-[#526071]">
                        {dateLabel}
                      </td>
                      <td className="px-5 py-3.5 text-[#141923]">
                        <div>
                          {!rec.modeLabel.startsWith('Phần ') && (
                            <>
                              <span className="font-semibold text-[#1E3A8A]">
                                {rec.chapter
                                  ? `Chương ${rec.chapter}`
                                  : 'Trộn Ch.1 & 2'}
                              </span>
                              <span
                                aria-hidden="true"
                                className="mx-1.5 text-[#CBD5E1]"
                              >
                                ·
                              </span>
                            </>
                          )}
                          <span
                            className={
                              rec.modeLabel.startsWith('Phần ')
                                ? 'font-medium text-[#141923]'
                                : ''
                            }
                          >
                            {rec.modeLabel}
                          </span>
                        </div>
                        {rec.answerSource && (
                          <div className="text-xs text-[#667085]">
                            {rec.answerSource === 'image'
                              ? 'Đáp án theo hình chụp'
                              : 'Đáp án chuẩn giáo trình'}
                          </div>
                        )}
                      </td>
                      <td className="font-mono tabular-nums whitespace-nowrap px-5 py-3.5 font-medium text-[#141923]">
                        {rec.score}/{rec.total}
                      </td>
                      <td className="font-mono tabular-nums whitespace-nowrap px-5 py-3.5 font-semibold text-[#1E3A8A]">
                        {rec.score10.toFixed(1)}
                      </td>
                      <td
                        className={`whitespace-nowrap px-5 py-3.5 font-medium ${
                          grade.tone === 'excellent' || grade.tone === 'good'
                            ? 'text-[#047857]'
                            : grade.tone === 'fair'
                              ? 'text-[#B45309]'
                              : 'text-[#B91C1C]'
                        }`}
                      >
                        {grade.label}
                      </td>
                      <td className="font-mono tabular-nums whitespace-nowrap px-5 py-3.5 text-xs text-[#526071]">
                        {formatDuration(rec.durationSec)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
