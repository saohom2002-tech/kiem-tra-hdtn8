import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUp, CheckCircle2, Send } from 'lucide-react';
import { ControlDeck } from './components/ControlDeck';
import { QuestionCard } from './components/QuestionCard';
import { ResultsPanel } from './components/ResultsPanel';
import { SidebarPanel } from './components/SidebarPanel';
import { TopBar } from './components/TopBar';
import {
  QUESTIONS,
  SECTIONS,
  type QuizFilter,
  type QuizMode,
  type SectionId,
} from './data/quizData';
import {
  DEFAULT_QUIZ_STATE,
  downloadResultReport,
  formatQuestionNumber,
  getAnsweredCount,
  getCorrectCount,
  getSectionById,
  loadSavedQuizState,
  saveQuizState,
  type QuizState,
} from './utils/quizHelpers';

export default function App() {
  const [state, setState] = useState<QuizState>(() => loadSavedQuizState());
  const [confirmPartial, setConfirmPartial] = useState(false);
  const [resetArmed, setResetArmed] = useState(false);
  const [notice, setNotice] = useState('');
  const pendingScrollIdRef = useRef<string | null>(null);

  // Live timer (pauses automatically when submitted)
  useEffect(() => {
    if (state.submitted) return;
    const intervalId = window.setInterval(() => {
      setState((prev) => {
        if (prev.submitted) return prev;
        return { ...prev, elapsedSeconds: prev.elapsedSeconds + 1 };
      });
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, [state.submitted]);

  // Persist non-timer state immediately and timer periodically
  useEffect(() => {
    saveQuizState(state);
  }, [
    state.studentName,
    state.mode,
    state.filter,
    state.answers,
    state.submitted,
    state.criteriaChecks,
  ]);

  useEffect(() => {
    if (state.elapsedSeconds > 0 && state.elapsedSeconds % 10 === 0) {
      saveQuizState(state);
    }
  }, [state.elapsedSeconds, state]);

  // Handle deferred scroll after filter changes
  useEffect(() => {
    if (!pendingScrollIdRef.current) return;
    const targetId = pendingScrollIdRef.current;
    pendingScrollIdRef.current = null;
    requestAnimationFrame(() => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  }, [state.filter, state.submitted]);

  const answeredCount = useMemo(
    () => getAnsweredCount(state.answers),
    [state.answers],
  );
  const correctCount = useMemo(
    () => getCorrectCount(state.answers),
    [state.answers],
  );
  const wrongCount = QUESTIONS.length - correctCount;

  const filteredQuestions = useMemo(() => {
    return QUESTIONS.filter((q) => {
      if (state.filter === 'all') return true;
      if (state.filter === 'wrong') {
        return state.submitted && state.answers[q.id] !== q.correct;
      }
      return q.section === state.filter;
    });
  }, [state.filter, state.submitted, state.answers]);

  // Group filtered questions by section while preserving order
  const groupedSections = useMemo(() => {
    const groups: Array<{
      sectionId: SectionId;
      label: string;
      totalInSection: number;
      questions: typeof QUESTIONS;
    }> = [];

    for (const q of filteredQuestions) {
      const last = groups[groups.length - 1];
      if (!last || last.sectionId !== q.section) {
        const meta = getSectionById(q.section);
        const totalInSection = QUESTIONS.filter((item) => item.section === q.section).length;
        groups.push({
          sectionId: q.section,
          label: meta.label,
          totalInSection,
          questions: [q],
        });
      } else {
        last.questions.push(q);
      }
    }
    return groups;
  }, [filteredQuestions]);

  const handleNameChange = (studentName: string) => {
    setState((prev) => ({ ...prev, studentName }));
  };

  const handleModeChange = (mode: QuizMode) => {
    if (state.submitted) return;
    setConfirmPartial(false);
    setResetArmed(false);
    setState((prev) => ({ ...prev, mode }));
    setNotice(
      mode === 'practice'
        ? 'Đã bật chế độ Luyện tập: chọn đáp án sẽ hiện giải thích ngay.'
        : 'Đã bật chế độ Thi thử: nhấn Nộp bài để xem kết quả và giải thích.',
    );
  };

  const handleFilterChange = (filter: QuizFilter) => {
    setState((prev) => ({ ...prev, filter }));
  };

  const handleSelectOption = (questionId: number, optionIndex: number) => {
    if (state.submitted) return;
    if (state.mode === 'practice' && typeof state.answers[questionId] === 'number') {
      return;
    }
    setConfirmPartial(false);
    setResetArmed(false);
    setNotice('');
    setState((prev) => ({
      ...prev,
      answers: { ...prev.answers, [questionId]: optionIndex },
    }));
  };

  const handleJumpQuestion = (qId: number) => {
    const targetQ = QUESTIONS.find((q) => q.id === qId);
    if (!targetQ) return;
    const targetId = `question-card-${qId}`;

    const isVisibleUnderCurrentFilter =
      state.filter === 'all' ||
      state.filter === targetQ.section ||
      (state.filter === 'wrong' &&
        state.submitted &&
        state.answers[targetQ.id] !== targetQ.correct);

    if (!isVisibleUnderCurrentFilter) {
      pendingScrollIdRef.current = targetId;
      setState((prev) => ({ ...prev, filter: 'all' }));
      return;
    }

    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleJumpSection = (sectionId: SectionId) => {
    const targetId = `section-heading-${sectionId}`;
    if (state.filter !== 'all' && state.filter !== sectionId) {
      pendingScrollIdRef.current = targetId;
      setState((prev) => ({ ...prev, filter: 'all' }));
      return;
    }
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleJumpNextUnanswered = () => {
    const nextQ = QUESTIONS.find((q) => typeof state.answers[q.id] !== 'number');
    if (!nextQ) {
      setNotice('Em đã trả lời đủ 30/30 câu! Hãy kiểm tra lại hoặc nhấn Nộp bài.');
      return;
    }
    setNotice(`Đang chuyển đến Câu ${formatQuestionNumber(nextQ.id)}.`);
    handleJumpQuestion(nextQ.id);
  };

  const handleSubmit = () => {
    if (state.submitted) return;
    setResetArmed(false);

    if (answeredCount < QUESTIONS.length && !confirmPartial) {
      setConfirmPartial(true);
      setNotice(
        `Còn ${QUESTIONS.length - answeredCount} câu chưa chọn đáp án. Nhấn lại nút Nộp bài để xác nhận hoặc tiếp tục làm bài.`,
      );
      return;
    }

    setConfirmPartial(false);
    setNotice('Đã chấm bài xong! Em có thể xem phân tích từng phần và lời giải bên dưới.');
    pendingScrollIdRef.current = 'results-panel';
    setState((prev) => ({
      ...prev,
      submitted: true,
    }));
  };

  const handleReset = () => {
    setConfirmPartial(false);
    if (!resetArmed) {
      setResetArmed(true);
      setNotice('Thao tác này sẽ xóa toàn bộ đáp án đang chọn để làm lại từ đầu.');
      return;
    }

    setResetArmed(false);
    setNotice('Đã làm mới bài kiểm tra.');
    setState((prev) => ({
      ...DEFAULT_QUIZ_STATE,
      studentName: prev.studentName,
      mode: prev.mode,
    }));
  };

  const handleToggleCriterion = (idx: number, checked: boolean) => {
    setState((prev) => {
      const nextChecks = [...prev.criteriaChecks];
      nextChecks[idx] = checked;
      return { ...prev, criteriaChecks: nextChecks };
    });
  };

  const handleExport = () => {
    if (!state.submitted) return;
    downloadResultReport(state);
    setNotice('Đã tải phiếu kết quả (ket-qua-hdtn8-chu-de-4.txt).');
  };

  const handleTopBarPrimaryAction = () => {
    if (state.submitted) {
      handleExport();
    } else {
      handleSubmit();
    }
  };

  const score10 = ((correctCount / QUESTIONS.length) * 10).toFixed(1);

  return (
    <div id="top" className="min-h-screen bg-[#F8F9F6] text-[#1D2420]">
      <TopBar
        submitted={state.submitted}
        onJumpSection={handleJumpSection}
        onPrimaryAction={handleTopBarPrimaryAction}
        confirmPartial={confirmPartial}
        answeredCount={answeredCount}
      />

      <main className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 lg:px-8">
        {/* Editorial Hero Header */}
        <section className="max-w-3xl pb-6">
          <p className="text-xs font-semibold text-[#1F5E3B]">
            Hoạt động trải nghiệm, hướng nghiệp 8 · Chủ đề 4
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold leading-tight tracking-tight text-[#1D2420] sm:text-4xl">
            Rèn luyện bản thân — Kiểm tra trắc nghiệm 30 câu
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#4A554E]">
            Ôn tập và tự kiểm tra trực tiếp 4 nội dung trọng tâm: Người tiêu dùng thông thái,
            Nhà kinh doanh nhỏ, Rèn luyện sự tự chủ và Tiêu chí đánh giá chủ đề.
          </p>
        </section>

        {/* Two-column Desktop Workbench (Main Questions + Sticky Study Sidebar) */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_336px] lg:gap-8">
          {/* Primary Column */}
          <div className="grid gap-6">
            <ControlDeck
              studentName={state.studentName}
              elapsedSeconds={state.elapsedSeconds}
              mode={state.mode}
              filter={state.filter}
              submitted={state.submitted}
              wrongCount={wrongCount}
              onNameChange={handleNameChange}
              onModeChange={handleModeChange}
              onFilterChange={handleFilterChange}
            />

            {state.submitted && (
              <ResultsPanel
                studentName={state.studentName}
                answers={state.answers}
                elapsedSeconds={state.elapsedSeconds}
                correctCount={correctCount}
                criteriaChecks={state.criteriaChecks}
                onToggleCriterion={handleToggleCriterion}
                onFilterChange={handleFilterChange}
              />
            )}

            {/* Questions List */}
            <section aria-label="Danh sách câu hỏi trắc nghiệm" className="grid gap-6">
              {filteredQuestions.length === 0 ? (
                <div className="rounded-xl border border-[#DCE2D8] bg-white p-8">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-[#1F5E3B]"
                      aria-hidden="true"
                    />
                    <div>
                      <h2 className="font-serif text-xl font-semibold text-[#1D2420]">
                        Không có câu hỏi nào bị sai
                      </h2>
                      <p className="mt-1.5 text-sm text-[#4A554E]">
                        Tuyệt vời! Em đã trả lời đúng toàn bộ 30/30 câu hỏi trong bài kiểm tra.
                      </p>
                      <button
                        type="button"
                        onClick={() => handleFilterChange('all')}
                        className="mt-4 inline-flex min-h-[42px] items-center rounded-lg bg-[#1F5E3B] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#16462B] cursor-pointer"
                      >
                        Xem lại toàn bộ 30 câu
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                groupedSections.map((group, groupIdx) => (
                  <div key={group.sectionId} className="grid gap-4">
                    <div
                      id={`section-heading-${group.sectionId}`}
                      className={`scroll-mt-24 flex flex-wrap items-baseline justify-between gap-2 ${
                        groupIdx > 0 ? 'border-t border-[#DCE2D8] pt-6' : ''
                      }`}
                    >
                      <h2 className="font-serif text-xl font-semibold text-[#1D2420] sm:text-2xl">
                        {group.label}
                      </h2>
                      <span className="font-mono text-xs font-medium tabular-nums text-[#5A665F]">
                        {group.questions.length === group.totalInSection
                          ? `${group.totalInSection} câu hỏi`
                          : `Hiển thị ${group.questions.length}/${group.totalInSection} câu`}
                      </span>
                    </div>

                    <div className="grid gap-4">
                      {group.questions.map((q) => (
                        <QuestionCard
                          key={q.id}
                          question={q}
                          chosenOption={state.answers[q.id]}
                          mode={state.mode}
                          submitted={state.submitted}
                          onSelectOption={handleSelectOption}
                        />
                      ))}
                    </div>
                  </div>
                ))
              )}
            </section>

            {/* Bottom Summary & Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#DCE2D8] bg-white p-5">
              <p className="text-sm font-semibold text-[#1D2420] tabular-nums">
                {state.submitted
                  ? `Đã hoàn tất chấm điểm: ${correctCount}/${QUESTIONS.length} câu đúng (${score10} điểm)`
                  : `Đã hoàn thành ${answeredCount}/${QUESTIONS.length} câu hỏi`}
              </p>

              <div className="flex flex-wrap items-center gap-2.5">
                {!state.submitted && (
                  <button
                    type="button"
                    onClick={handleSubmit}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#1F5E3B] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#16462B] cursor-pointer"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {confirmPartial
                        ? `Xác nhận nộp (${answeredCount}/30 câu)`
                        : 'Nộp bài & Xem kết quả'}
                    </span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#DCE2D8] bg-[#F8F9F6] px-4 py-2 text-sm font-semibold text-[#1D2420] whitespace-nowrap transition-colors hover:bg-[#ECEFE9] cursor-pointer"
                >
                  <ArrowUp className="h-4 w-4" aria-hidden="true" />
                  <span>Về đầu trang</span>
                </button>
              </div>
            </div>
          </div>

          {/* Sticky Right Sidebar (stacks cleanly on mobile/tablet) */}
          <div className="order-first lg:order-last">
            <SidebarPanel
              mode={state.mode}
              answers={state.answers}
              submitted={state.submitted}
              elapsedSeconds={state.elapsedSeconds}
              answeredCount={answeredCount}
              correctCount={correctCount}
              confirmPartial={confirmPartial}
              resetArmed={resetArmed}
              notice={notice}
              onSubmit={handleSubmit}
              onJumpNextUnanswered={handleJumpNextUnanswered}
              onExport={handleExport}
              onReset={handleReset}
              onJumpQuestion={handleJumpQuestion}
            />
          </div>
        </div>

        {/* Clean Minimal Footer */}
        <footer className="mt-12 border-t border-[#DCE2D8] pt-6 text-xs text-[#5A665F]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span>
              Nguồn nội dung: Sách giáo khoa &amp; Sách giáo viên Hoạt động trải nghiệm, hướng
              nghiệp 8 — Chủ đề 4: Rèn luyện bản thân ({SECTIONS.length} nội dung · {QUESTIONS.length} câu hỏi).
            </span>
            <span>Bài làm được tự động lưu trên trình duyệt.</span>
          </div>
        </footer>
      </main>
    </div>
  );
}
