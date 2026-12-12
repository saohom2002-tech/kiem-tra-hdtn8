import { Clock } from 'lucide-react';
import { QUESTIONS, SECTIONS, type QuizFilter, type QuizMode } from '../data/quizData';
import { formatTime } from '../utils/quizHelpers';

interface ControlDeckProps {
  studentName: string;
  elapsedSeconds: number;
  mode: QuizMode;
  filter: QuizFilter;
  submitted: boolean;
  wrongCount: number;
  onNameChange: (name: string) => void;
  onModeChange: (mode: QuizMode) => void;
  onFilterChange: (filter: QuizFilter) => void;
}

export function ControlDeck({
  studentName,
  elapsedSeconds,
  mode,
  filter,
  submitted,
  wrongCount,
  onNameChange,
  onModeChange,
  onFilterChange,
}: ControlDeckProps) {
  return (
    <section
      aria-label="Thiết lập bài làm và bộ lọc nội dung"
      className="rounded-xl border border-[#DCE2D8] bg-white p-5 sm:p-6"
    >
      <div className="grid gap-5">
        {/* Row 1: Student name & live timer */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="student-name"
              className="text-xs font-semibold text-[#4A554E]"
            >
              Họ và tên học sinh (không bắt buộc)
            </label>
            <input
              id="student-name"
              type="text"
              maxLength={60}
              value={studentName}
              onChange={(e) => onNameChange(e.target.value)}
              placeholder="Nhập họ và tên để in trên phiếu kết quả..."
              className="min-h-[44px] w-full rounded-lg border border-[#CFD7CC] bg-[#F8F9F6] px-3.5 py-2 text-sm text-[#1D2420] placeholder:text-[#738078] transition-colors hover:border-[#9CA89E] focus:border-[#1F5E3B] focus:bg-white focus:outline-none"
            />
          </div>

          <div
            className="inline-flex min-h-[44px] items-center justify-between gap-2.5 rounded-lg border border-[#DCE2D8] bg-[#F1F3EE] px-4 py-2 text-sm font-medium text-[#1D2420]"
            title="Thời gian làm bài"
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4A554E] whitespace-nowrap">
              <Clock className="h-4 w-4 text-[#1F5E3B]" aria-hidden="true" />
              Thời gian
            </span>
            <span className="font-mono text-base font-semibold tabular-nums text-[#1D2420]">
              {formatTime(elapsedSeconds)}
            </span>
          </div>
        </div>

        {/* Row 2: Mode selector */}
        <div className="flex flex-col gap-2">
          <span className="text-xs font-semibold text-[#4A554E]">Chế độ làm bài</span>
          <div
            role="group"
            aria-label="Chọn chế độ làm bài"
            className="inline-flex flex-wrap gap-1.5 rounded-lg bg-[#F1F3EE] p-1"
          >
            <button
              type="button"
              disabled={submitted}
              onClick={() => onModeChange('exam')}
              className={`min-h-[40px] flex-1 rounded-md px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-60 ${
                mode === 'exam'
                  ? 'bg-[#1F5E3B] text-white shadow-xs'
                  : 'text-[#39453E] hover:bg-white/70 hover:text-[#1D2420]'
              }`}
            >
              Thi thử (Nộp bài chấm điểm)
            </button>
            <button
              type="button"
              disabled={submitted}
              onClick={() => onModeChange('practice')}
              className={`min-h-[40px] flex-1 rounded-md px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-60 ${
                mode === 'practice'
                  ? 'bg-[#1F5E3B] text-white shadow-xs'
                  : 'text-[#39453E] hover:bg-white/70 hover:text-[#1D2420]'
              }`}
            >
              Luyện tập (Xem giải thích ngay)
            </button>
          </div>
        </div>

        {/* Row 3: Section filters */}
        <div className="flex flex-col gap-2">
          <span className="text-xs font-semibold text-[#4A554E]">Lọc theo nội dung</span>
          <div
            role="group"
            aria-label="Lọc câu hỏi theo nội dung"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              onClick={() => onFilterChange('all')}
              className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                filter === 'all'
                  ? 'bg-[#1D2420] text-white'
                  : 'bg-[#F1F3EE] text-[#39453E] hover:bg-[#E4E8E0]'
              }`}
            >
              Tất cả ({QUESTIONS.length})
            </button>

            {SECTIONS.map((sec) => {
              const count = QUESTIONS.filter((q) => q.section === sec.id).length;
              const isActive = filter === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => onFilterChange(sec.id)}
                  className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#1D2420] text-white'
                      : 'bg-[#F1F3EE] text-[#39453E] hover:bg-[#E4E8E0]'
                  }`}
                >
                  {sec.order}. {sec.short} ({count})
                </button>
              );
            })}

            {submitted && (
              <button
                type="button"
                onClick={() => onFilterChange('wrong')}
                className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  filter === 'wrong'
                    ? 'bg-[#B91C1C] text-white'
                    : 'bg-[#FEF2F2] text-[#991B1B] border border-[#FECACA] hover:bg-[#FEE2E2]'
                }`}
              >
                Chỉ xem câu sai ({wrongCount})
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
