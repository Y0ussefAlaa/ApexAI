/**
 * <SuggestedQuestions> — follow-up questions under an answer.
 * Static on the landing. In the real chat, turn each row into a <button>
 * inside a client component that sends the question.
 */
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type SuggestedQuestionsProps = {
  label: string;
  questions: { key: string; text: string }[];
  className?: string;
};

export function SuggestedQuestions({ label, questions, className }: SuggestedQuestionsProps) {
  return (
    <div className={cn("border-t border-line/7 pt-[17px]", className)}>
      <p className="font-display text-caption tracking-[0.14em] text-muted-foreground ltr:uppercase rtl:tracking-normal">
        {label}
      </p>
      <ul className="mt-[7px] flex flex-col gap-2">
        {questions.map(({ key, text }) => (
          <li
            key={key}
            className="flex min-h-[46px] items-center justify-between gap-3 rounded-lg border border-line/10 px-[15px] py-3 text-ui text-foreground-secondary"
          >
            {text}
            <ArrowRight aria-hidden className="size-4 shrink-0 text-muted-foreground rtl:rotate-180" />
          </li>
        ))}
      </ul>
    </div>
  );
}
