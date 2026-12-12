import { BookOpen, CheckCircle2, CircleDot, XCircle } from 'lucide-react';
import { LETTERS, type QuizMode, type QuizQuestion } from '../data/quizData';
import { formatQuestionNumber, getSectionById } from '../utils/quizHelpers';

interface QuestionCardProps {
  question: QuizQuestion;
  chosenOption: number | undefined;
  mode: QuizMode;
  submitted: boolean;
  onSelectOption: (questionId: number, optionIndex: number) => void;
}

export function QuestionCard({
  question,
  chosenOption,
  mode,
  submitted,
  onSelectOption,
}: QuestionCardProps) {
  const hasChosen = typeof chosenOption === 'number';
  const revealed = submitted || (mode === 'practice' && hasChosen);
  const isCorrect = hasChosen && chosenOption === question.correct;
  const isLocked = submitted || (mode === 'practice' && hasChosen);
  const sectionMeta = getSectionById(question.section);

  return (
    <article
      id={`question-card-${question.id}`}
      className="scroll-mt-24 rounded-xl border border-[#DCE2D8] bg-white p-5 sm:p-6 transition-shadow duration-200 hover:shadow-xs"
    >
      {/* Clean unboxed metadata row (zero pills) */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 text-[#5A665F]">
          <span className="font-mono font-semibold tabular-nums text-[#1D2420]">
            Câu {formatQuestionNumber(question.id)}/30
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-medium">{sectionMeta.short}</span>
        </div>

        {revealed ? (
          isCorrect ? (
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#1F5E3B]">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Đúng</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#B91C1C]">
              <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{hasChosen ? 'Chưa đúng' : 'Chưa trả lời'}</span>
            </span>
          )
        ) : hasChosen ? (
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#92400E]">
            <CircleDot className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Đã chọn {LETTERS[chosenOption]}</span>
          </span>
        ) : null}
      </div>

      {/* Question Stem */}
      <h3 className="mt-3 text-base font-semibold leading-relaxed text-[#1D2420] sm:text-[17px]">
        {question.stem}
      </h3>

      {/* Options */}
      <div
        role="group"
        aria-label={`Các lựa chọn cho câu ${question.id}`}
        className="mt-4 grid gap-2.5"
      >
        {question.options.map((optText, idx) => {
          const isThisChosen = hasChosen && chosenOption === idx;
          const isThisCorrect = idx === question.correct;

          let btnStyle =
            'border-[#DCE2D8] bg-[#FAFBF9] text-[#1D2420] hover:border-[#9CA89E] hover:bg-[#F1F3EE]';
          let keyStyle = 'bg-[#ECEFE9] text-[#39453E]';

          if (revealed) {
            if (isThisCorrect) {
              btnStyle =
                'border-[#1F5E3B] bg-[#EBF5EE] text-[#153E28] ring-1 ring-[#1F5E3B]/20';
              keyStyle = 'bg-[#1F5E3B] text-white';
            } else if (isThisChosen) {
              btnStyle =
                'border-[#B91C1C] bg-[#FEF2F2] text-[#7F1D1D] ring-1 ring-[#B91C1C]/20';
              keyStyle = 'bg-[#B91C1C] text-white';
            } else {
              btnStyle = 'border-[#E6EAE3] bg-white text-[#5A665F]';
              keyStyle = 'bg-[#F1F3EE] text-[#6B7870]';
            }
          } else if (isThisChosen) {
            btnStyle =
              'border-[#1F5E3B] bg-[#EBF5EE] text-[#153E28] ring-1 ring-[#1F5E3B]/20';
            keyStyle = 'bg-[#1F5E3B] text-white';
          }

          return (
            <button
              key={idx}
              type="button"
              disabled={isLocked}
              aria-pressed={isThisChosen}
              onClick={() => onSelectOption(question.id, idx)}
              className={`flex min-h-[48px] w-full items-start gap-3.5 rounded-lg border px-4 py-3 text-left text-sm leading-relaxed transition-colors duration-150 ${
                isLocked ? 'cursor-default' : 'cursor-pointer'
              } ${btnStyle}`}
            >
              <span
                className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-xs font-semibold ${keyStyle}`}
              >
                {LETTERS[idx]}
              </span>
              <span className="flex-1">{optText}</span>
              {revealed && isThisCorrect && (
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#1F5E3B]"
                  aria-label="Đáp án đúng"
                />
              )}
              {revealed && isThisChosen && !isThisCorrect && (
                <XCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#B91C1C]"
                  aria-label="Lựa chọn chưa đúng"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Pedagogical Explanation (clean hairline box, no thick left bar) */}
      {revealed && (
        <div
          className={`mt-4 rounded-lg border p-4 text-sm leading-relaxed ${
            isCorrect
              ? 'border-[#C6DBC9] bg-[#F4F9F5] text-[#1D3527]'
              : 'border-[#F3D8A8] bg-[#FDF9F0] text-[#4A3214]'
          }`}
        >
          <div
            className={`flex items-center gap-2 text-xs font-bold ${
              isCorrect ? 'text-[#1F5E3B]' : 'text-[#92400E]'
            }`}
          >
            <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {isCorrect
                ? `Giải thích · Đáp án đúng: ${LETTERS[question.correct]}`
                : `Đáp án đúng là ${LETTERS[question.correct]} · Giải thích`}
            </span>
          </div>
          <p className="mt-1.5">{question.explanation}</p>
        </div>
      )}
    </article>
  );
}
