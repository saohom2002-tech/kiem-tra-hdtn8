import { Download, Send } from 'lucide-react';
import type { SectionId } from '../data/quizData';

interface TopBarProps {
  submitted: boolean;
  onJumpSection: (sectionId: SectionId) => void;
  onPrimaryAction: () => void;
  confirmPartial: boolean;
  answeredCount: number;
}

const NAV_LINKS: Array<{ id: SectionId; label: string }> = [
  { id: 'consumer', label: 'Tiêu dùng' },
  { id: 'business', label: 'Kinh doanh' },
  { id: 'selfcontrol', label: 'Tự chủ' },
  { id: 'criteria', label: 'Tiêu chí' },
];

export function TopBar({
  submitted,
  onJumpSection,
  onPrimaryAction,
  confirmPartial,
  answeredCount,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#DCE2D8] bg-[#F8F9F6]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="font-serif text-lg font-semibold tracking-tight text-[#1D2420] whitespace-nowrap shrink-0"
        >
          HĐTN 8 · Chủ đề 4
        </a>

        <nav
          aria-label="Điều hướng các phần nội dung"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#4A554E]"
        >
          {NAV_LINKS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onJumpSection(item.id)}
              className="py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#1F5E3B] hover:underline underline-offset-4 cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="shrink-0">
          <button
            type="button"
            onClick={onPrimaryAction}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#1F5E3B] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#16462B] cursor-pointer"
          >
            {submitted ? (
              <>
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Tải phiếu điểm</span>
              </>
            ) : (
              <>
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>
                  {confirmPartial ? `Xác nhận nộp (${answeredCount}/30)` : 'Nộp bài'}
                </span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
