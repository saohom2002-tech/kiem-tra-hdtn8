import {
  CRITERIA_ITEMS,
  LETTERS,
  QUESTIONS,
  SECTIONS,
  type QuizFilter,
  type QuizMode,
  type QuizSection,
  type SectionId,
} from '../data/quizData';

export interface QuizState {
  studentName: string;
  mode: QuizMode;
  filter: QuizFilter;
  answers: Record<number, number>;
  submitted: boolean;
  elapsedSeconds: number;
  criteriaChecks: boolean[];
}

export const STORAGE_KEY = 'hdtn8_chude4_quiz_state_v1';

export const DEFAULT_QUIZ_STATE: QuizState = {
  studentName: '',
  mode: 'exam',
  filter: 'all',
  answers: {},
  submitted: false,
  elapsedSeconds: 0,
  criteriaChecks: [false, false, false, false],
};

export function loadSavedQuizState(): QuizState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_QUIZ_STATE };
    const parsed = JSON.parse(raw) as Partial<QuizState>;
    return {
      studentName: typeof parsed.studentName === 'string' ? parsed.studentName : '',
      mode: parsed.mode === 'practice' ? 'practice' : 'exam',
      filter:
        parsed.filter &&
        ['all', 'consumer', 'business', 'selfcontrol', 'criteria', 'wrong'].includes(parsed.filter)
          ? parsed.filter
          : 'all',
      answers:
        parsed.answers && typeof parsed.answers === 'object' && !Array.isArray(parsed.answers)
          ? parsed.answers
          : {},
      submitted: Boolean(parsed.submitted),
      elapsedSeconds:
        typeof parsed.elapsedSeconds === 'number' && parsed.elapsedSeconds >= 0
          ? Math.floor(parsed.elapsedSeconds)
          : 0,
      criteriaChecks:
        Array.isArray(parsed.criteriaChecks) && parsed.criteriaChecks.length === CRITERIA_ITEMS.length
          ? parsed.criteriaChecks.map(Boolean)
          : [false, false, false, false],
    };
  } catch {
    return { ...DEFAULT_QUIZ_STATE };
  }
}

export function saveQuizState(state: QuizState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

export function formatTime(totalSec: number): string {
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${mins < 10 ? `0${mins}` : mins}:${secs < 10 ? `0${secs}` : secs}`;
}

export function formatQuestionNumber(num: number): string {
  return num < 10 ? `0${num}` : `${num}`;
}

export function getSectionById(sectionId: SectionId): QuizSection {
  return SECTIONS.find((s) => s.id === sectionId) ?? SECTIONS[0];
}

export function getAnsweredCount(answers: Record<number, number>): number {
  return QUESTIONS.reduce((acc, q) => (typeof answers[q.id] === 'number' ? acc + 1 : acc), 0);
}

export function getCorrectCount(answers: Record<number, number>): number {
  return QUESTIONS.reduce((acc, q) => (answers[q.id] === q.correct ? acc + 1 : acc), 0);
}

export interface RankInfo {
  label: string;
  tone: 'positive' | 'warning' | 'error';
}

export function getRankInfo(correctCount: number): RankInfo {
  const score10 = (correctCount / QUESTIONS.length) * 10;
  if (score10 >= 8.0) {
    return { label: 'Hoàn thành tốt', tone: 'positive' };
  }
  if (score10 >= 5.0) {
    return { label: 'Hoàn thành', tone: 'warning' };
  }
  return { label: 'Cần rèn luyện thêm', tone: 'error' };
}

export function getSelfAssessmentVerdict(criteriaChecks: boolean[]): string {
  const count = criteriaChecks.filter(Boolean).length;
  if (count === 4) {
    return 'Hoàn thành tốt — Đạt đủ 4/4 tiêu chí thực hành rèn luyện.';
  }
  if (count >= 2) {
    return `Hoàn thành — Đạt ${count}/4 tiêu chí, tiếp tục rèn thêm các tiêu chí còn lại.`;
  }
  if (count === 1) {
    return 'Cần cố gắng thêm — Đạt 1/4 tiêu chí rèn luyện.';
  }
  return 'Chưa đánh dấu tiêu chí thực hành nào (0/4).';
}

export function downloadResultReport(state: QuizState): void {
  const correctCount = getCorrectCount(state.answers);
  const score10 = ((correctCount / QUESTIONS.length) * 10).toFixed(1);
  const rank = getRankInfo(correctCount);
  const nameLine = state.studentName.trim() || 'Học sinh lớp 8';

  const lines: string[] = [
    'PHIẾU KẾT QUẢ BÀI KIỂM TRA — HĐTN, HN 8 (CHỦ ĐỀ 4: RÈN LUYỆN BẢN THÂN)',
    `Họ và tên: ${nameLine}`,
    `Thời gian làm bài: ${formatTime(state.elapsedSeconds)}`,
    `Số câu đúng: ${correctCount}/${QUESTIONS.length}`,
    `Điểm quy đổi (thang 10): ${score10}`,
    `Xếp loại: ${rank.label}`,
    '',
    'PHÂN TÍCH THEO 4 NỘI DUNG:',
  ];

  for (const sec of SECTIONS) {
    const secQuestions = QUESTIONS.filter((q) => q.section === sec.id);
    const secCorrect = secQuestions.filter((q) => state.answers[q.id] === q.correct).length;
    lines.push(`- ${sec.short}: ${secCorrect}/${secQuestions.length} câu đúng`);
  }

  lines.push('');
  lines.push('TỰ ĐỐI CHIẾU TIÊU CHÍ THỰC HÀNH:');
  CRITERIA_ITEMS.forEach((item, idx) => {
    const mark = state.criteriaChecks[idx] ? '[x]' : '[ ]';
    lines.push(`${mark} ${item.title}: ${item.description}`);
  });
  lines.push(`Nhận định tự đánh giá: ${getSelfAssessmentVerdict(state.criteriaChecks)}`);

  lines.push('');
  lines.push('CHI TIẾT 30 CÂU HỎI:');
  for (const q of QUESTIONS) {
    const chosen = state.answers[q.id];
    const chosenChar = typeof chosen === 'number' ? LETTERS[chosen] : 'Chưa chọn';
    const correctChar = LETTERS[q.correct];
    const status = chosen === q.correct ? 'Đúng' : 'Chưa đúng';
    lines.push(`Câu ${formatQuestionNumber(q.id)}: Chọn ${chosenChar} | Đáp án ${correctChar} (${status})`);
  }

  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'ket-qua-hdtn8-chu-de-4.txt';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
