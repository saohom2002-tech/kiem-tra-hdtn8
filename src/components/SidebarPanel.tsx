import {
  AlertCircle,
  ArrowRight,
  Award,
  CheckCircle2,
  Download,
  RotateCcw,
  Send,
} from 'lucide-react';
import { QUESTIONS, type QuizMode } from '../data/quizData';
import {
  formatQuestionNumber,
  formatTime,
  getRankInfo,
} from '../utils/quizHelpers';

interface SidebarPanelProps {
  mode: QuizMode;
  answers: Record<number, number>;
  submitted: boolean;
  elapsedSeconds: number;
  answeredCount: number;
  correctCount: number;
  confirmPartial: boolean;
  resetArmed: boolean;
  notice: string;
  onSubmit: () => void;
  onJumpNextUnanswered: () => void;
  onExport: () => void;
  onReset: () => void;
  onJumpQuestion: (qId: number) => void;
}

export function SidebarPanel({
  mode,
  answers,
  submitted,
  elapsedSeconds,
  answeredCount,
  correctCount,
  confirmPartial,
  resetArmed,
  notice,
  onSubmit,
  onJumpNextUnanswered,
  onExport,
  onReset,
  onJumpQuestion,
}: SidebarPanelProps) {
  const score10 = ((correctCount / QUESTIONS.length) * 10).toFixed(1);
  const rank = getRankInfo(correctCount);
  const progressPct = submitted
    ? Math.round((correctCount / QUESTIONS.length) * 100)
    : Math.round((answeredCount / QUESTIONS.length) * 100);

  const isRevealed = (qId: number) =>
    submitted || (mode === 'practice' && typeof answers[qId] === 'number');

  const rankTextTone =
    rank.tone === 'positive'
      ? 'text-[#16462B]'
      : rank.tone === 'warning'
        ? 'text-[#92400E]'
        : 'text-[#991B1B]';

  return (
    <aside
      aria-label="Tiến độ làm bài và bản đồ 30 câu hỏi"
      className="lg:sticky lg:top-20 rounded-xl border border-[#DCE2D8] bg-white overflow-hidden"
    >
      {/* Top progress / score section */}
      <div className="bg-[#EBF5EE] p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-[#1F5E3B]">
              {submitted ? 'Kết quả bài kiểm tra' : 'Tiến độ bài làm'}
            </p>
            <p className="mt-1 font-serif text-3xl font-semibold tracking-tight tabular-nums text-[#153E28]">
              {submitted ? `${score10} / 10` : `${answeredCount} / ${QUESTIONS.length}`}
            </p>
          </div>

          {submitted && (
            <div className={`inline-flex items-center gap-1.5 text-xs font-bold ${rankTextTone}`}>
              {rank.tone === 'positive' ? (
                <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
              ) : rank.tone === 'warning' ? (
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              ) : (
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              )}
              <span>{rank.label}</span>
            </div>
          )}
        </div>

        <p className="mt-2 text-xs leading-relaxed text-[#254B36]">
          {submitted
            ? `Đúng ${correctCount}/${QUESTIONS.length} câu · Thời gian ${formatTime(elapsedSeconds)}.`
            : mode === 'practice'
              ? 'Chế độ Luyện tập: chọn đáp án để xem giải thích ngay lập tức.'
              : 'Chọn đáp án cho từng câu, sau đó nhấn Nộp bài để xem điểm thang 10.'}
        </p>

        {/* Progress track */}
        <div
          className="mt-4 h-2 w-full overflow-hidden rounded-full bg-white"
          role="progressbar"
          aria-valuenow={progressPct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={submitted ? 'Tỉ lệ câu trả lời đúng' : 'Tiến độ hoàn thành bài làm'}
        >
          <div
            className="h-full rounded-full bg-[#1F5E3B] transition-[width] duration-300 ease-out"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Action stack */}
        <div className="mt-4 grid gap-2">
          {!submitted ? (
            <>
              <button
                type="button"
                onClick={onSubmit}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#1F5E3B] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#16462B] cursor-pointer"
              >
                <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {confirmPartial
                    ? `Xác nhận nộp (${answeredCount}/30 câu)`
                    : 'Nộp bài & Xem kết quả'}
                </span>
              </button>

              <button
                type="button"
                onClick={onJumpNextUnanswered}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[#C6DBC9] bg-white px-4 py-2 text-sm font-semibold text-[#153E28] transition-colors hover:bg-[#F5FAF7] cursor-pointer"
              >
                <span>Đến câu chưa làm</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={onExport}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#1F5E3B] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#16462B] cursor-pointer"
            >
              <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Tải phiếu kết quả (.txt)</span>
            </button>
          )}

          <button
            type="button"
            onClick={onReset}
            className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
              resetArmed
                ? 'bg-[#B91C1C] text-white hover:bg-[#991B1B]'
                : 'border border-transparent bg-[#DCECE1] text-[#153E28] hover:bg-[#CFE3D5]'
            }`}
          >
            <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{resetArmed ? 'Nhấn lần nữa để làm lại' : 'Làm lại từ đầu'}</span>
          </button>
        </div>

        {notice && (
          <p
            role="status"
            aria-live="polite"
            className="mt-3 text-xs font-medium leading-relaxed text-[#153E28]"
          >
            {notice}
          </p>
        )}
      </div>

      {/* Divider + 30-Question Map */}
      <div className="border-t border-[#DCE2D8] p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-xs font-semibold text-[#1D2420]">
            Bản đồ câu hỏi (01–30)
          </h2>
          <span className="font-mono text-xs tabular-nums text-[#5A665F]">
            {answeredCount}/30
          </span>
        </div>

        <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1.5 text-[11px] font-medium text-[#5A665F]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-[#E8ECE6]" aria-hidden="true" />
            Chưa làm
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-[#FEF3C7] border border-[#F59E0B]" aria-hidden="true" />
            Đã chọn
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-[#1F5E3B]" aria-hidden="true" />
            Đúng
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-[#B91C1C]" aria-hidden="true" />
            Chưa đúng
          </span>
        </div>

        <div className="mt-4 grid grid-cols-6 gap-1.5 sm:grid-cols-10 lg:grid-cols-6">
          {QUESTIONS.map((q) => {
            const chosen = answers[q.id];
            const hasChosen = typeof chosen === 'number';
            const revealed = isRevealed(q.id);

            let cellClass =
              'bg-[#F1F3EE] text-[#4A554E] hover:bg-[#E4E8E0]';
            let statusLabel = 'chưa làm';

            if (revealed && hasChosen) {
              if (chosen === q.correct) {
                cellClass = 'bg-[#1F5E3B] text-white hover:bg-[#16462B]';
                statusLabel = 'trả lời đúng';
              } else {
                cellClass = 'bg-[#B91C1C] text-white hover:bg-[#991B1B]';
                statusLabel = 'trả lời chưa đúng';
              }
            } else if (submitted && !hasChosen) {
              cellClass = 'bg-[#B91C1C] text-white hover:bg-[#991B1B]';
              statusLabel = 'chưa trả lời';
            } else if (hasChosen) {
              cellClass =
                'bg-[#FEF3C7] text-[#92400E] border border-[#F59E0B] hover:bg-[#FDE68A]';
              statusLabel = 'đã chọn đáp án';
            }

            return (
              <button
                key={q.id}
                type="button"
                onClick={() => onJumpQuestion(q.id)}
                aria-label={`Đi tới câu ${q.id}, trạng thái ${statusLabel}`}
                className={`flex min-h-[40px] items-center justify-center rounded-md font-mono text-xs font-semibold tabular-nums transition-colors cursor-pointer ${cellClass}`}
              >
                {formatQuestionNumber(q.id)}
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
