import { CheckSquare, Compass, Square } from 'lucide-react';
import {
  CRITERIA_ITEMS,
  QUESTIONS,
  SECTIONS,
  type QuizFilter,
} from '../data/quizData';
import {
  formatTime,
  getSelfAssessmentVerdict,
} from '../utils/quizHelpers';

interface ResultsPanelProps {
  studentName: string;
  answers: Record<number, number>;
  elapsedSeconds: number;
  correctCount: number;
  criteriaChecks: boolean[];
  onToggleCriterion: (idx: number, checked: boolean) => void;
  onFilterChange: (filter: QuizFilter) => void;
}

export function ResultsPanel({
  studentName,
  answers,
  elapsedSeconds,
  correctCount,
  criteriaChecks,
  onToggleCriterion,
  onFilterChange,
}: ResultsPanelProps) {
  const score10 = ((correctCount / QUESTIONS.length) * 10).toFixed(1);
  const displayName = studentName.trim() || 'Học sinh';

  const domainStats = SECTIONS.map((sec) => {
    const secQuestions = QUESTIONS.filter((q) => q.section === sec.id);
    const secCorrect = secQuestions.filter((q) => answers[q.id] === q.correct).length;
    const pct = Math.round((secCorrect / secQuestions.length) * 100);
    return {
      section: sec,
      total: secQuestions.length,
      correct: secCorrect,
      pct,
    };
  });

  const bestDomain = domainStats.reduce((best, cur) =>
    cur.pct > best.pct ? cur : best,
  );
  const weakDomain = domainStats.reduce((weak, cur) =>
    cur.pct < weak.pct ? cur : weak,
  );

  const wrongCount = QUESTIONS.length - correctCount;

  return (
    <section
      id="results-panel"
      aria-label="Phân tích kết quả và bảng tự đánh giá"
      className="grid gap-6 scroll-mt-20"
    >
      {/* Domain Breakdown Card */}
      <div className="rounded-xl border border-[#DCE2D8] bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-serif text-xl font-semibold text-[#1D2420]">
            Phân tích kết quả theo 4 nội dung
          </h2>
          <span className="font-mono text-xs font-medium tabular-nums text-[#5A665F]">
            {score10} điểm · {correctCount}/{QUESTIONS.length} câu · {formatTime(elapsedSeconds)}
          </span>
        </div>

        <p className="mt-1.5 text-sm text-[#4A554E]">
          {displayName} đã hoàn thành bài kiểm tra Chủ đề 4 với {correctCount} câu trả lời chính xác.
        </p>

        <div className="mt-5 grid gap-4">
          {domainStats.map(({ section, total, correct, pct }) => (
            <div key={section.id} className="grid gap-1.5">
              <div className="flex items-baseline justify-between gap-3 text-sm">
                <span className="font-semibold text-[#1D2420]">
                  {section.order}. {section.short}
                </span>
                <span className="font-mono text-xs font-medium tabular-nums text-[#4A554E]">
                  {correct}/{total} câu ({pct}%)
                </span>
              </div>
              <div
                className="h-2.5 w-full overflow-hidden rounded-full bg-[#ECEFE9]"
                aria-hidden="true"
              >
                <div
                  className={`h-full rounded-full transition-[width] duration-500 ease-out ${section.barColorClass}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Study Recommendation Box (hairline border, no thick left bar) */}
        <div className="mt-5 rounded-lg border border-[#DCE2D8] bg-[#F8F9F6] p-4">
          <div className="flex items-start gap-3">
            <Compass className="mt-0.5 h-4 w-4 shrink-0 text-[#1F5E3B]" aria-hidden="true" />
            <div className="grid gap-2 text-sm text-[#2E3832]">
              {weakDomain.pct === 100 ? (
                <p>
                  <strong className="font-semibold text-[#1D2420]">Nhận xét:</strong> Em nắm vững toàn bộ cả 4 nội dung của Chủ đề 4. Hãy tiếp tục duy trì thói quen tiêu dùng thông thái, tư duy lập kế hoạch và sự tự chủ trong học tập hằng ngày.
                </p>
              ) : (
                <>
                  <p>
                    <strong className="font-semibold text-[#1D2420]">Gợi ý ôn tập:</strong> Em làm tốt nhất phần{' '}
                    <strong className="font-semibold">{bestDomain.section.short}</strong> ({bestDomain.pct}%). Nên xem lại phần{' '}
                    <strong className="font-semibold">{weakDomain.section.short}</strong> ({weakDomain.pct}%) để củng cố kiến thức.
                  </p>
                  {wrongCount > 0 && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => onFilterChange('wrong')}
                        className="inline-flex min-h-[36px] items-center rounded-md border border-[#FECACA] bg-[#FEF2F2] px-3 py-1.5 text-xs font-semibold text-[#991B1B] transition-colors hover:bg-[#FEE2E2] cursor-pointer"
                      >
                        Xem ngay {wrongCount} câu chưa đúng
                      </button>
                      <button
                        type="button"
                        onClick={() => onFilterChange(weakDomain.section.id)}
                        className="inline-flex min-h-[36px] items-center rounded-md border border-[#DCE2D8] bg-white px-3 py-1.5 text-xs font-semibold text-[#1D2420] transition-colors hover:bg-[#F1F3EE] cursor-pointer"
                      >
                        Ôn phần {weakDomain.section.short}
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Self-Assessment Criteria Checklist Card */}
      <div className="rounded-xl border border-[#DCE2D8] bg-white p-5 sm:p-6">
        <h2 className="font-serif text-xl font-semibold text-[#1D2420]">
          Bảng tự đối chiếu Tiêu chí đánh giá Chủ đề 4
        </h2>
        <p className="mt-1.5 text-sm text-[#4A554E]">
          Đánh dấu các tiêu chí thực hành mà em đã thực hiện tốt trong đời sống và học tập:
        </p>

        <div className="mt-4 divide-y divide-[#ECEFE9] rounded-lg border border-[#DCE2D8]">
          {CRITERIA_ITEMS.map((item, idx) => {
            const checked = Boolean(criteriaChecks[idx]);
            return (
              <label
                key={item.id}
                className="flex min-h-[52px] cursor-pointer items-start gap-3 p-3.5 transition-colors hover:bg-[#F8F9F6]"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={(e) => onToggleCriterion(idx, e.target.checked)}
                  className="sr-only"
                />
                <span className="mt-0.5 shrink-0 text-[#1F5E3B]" aria-hidden="true">
                  {checked ? (
                    <CheckSquare className="h-5 w-5" />
                  ) : (
                    <Square className="h-5 w-5 text-[#9CA89E]" />
                  )}
                </span>
                <span className="text-sm leading-relaxed text-[#2E3832]">
                  <strong className="font-semibold text-[#1D2420]">{item.title}:</strong>{' '}
                  {item.description}
                </span>
              </label>
            );
          })}
        </div>

        <div className="mt-4 rounded-lg bg-[#F1F3EE] px-4 py-3 text-sm font-semibold text-[#1D2420]">
          Tự đánh giá thực hành: {getSelfAssessmentVerdict(criteriaChecks)}
        </div>
      </div>
    </section>
  );
}
