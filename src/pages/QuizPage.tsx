import { PageHeader } from "@/components/common/PageHeader";
import { QuizMode } from "@/components/sections/QuizMode";
import { useSetContextPanel } from "@/components/layout/context-panel-store";

export function QuizPage() {
  useSetContextPanel({
    title: "Quiz / Interview Mode",
    domain: "requirements",
    keyIdea:
      "Active recall beats re-reading. Flip flashcards, answer MCQs, tackle scenario questions, and rehearse 60-second explanations until they're automatic.",
    analogy: "Like running the test suite on your own understanding before shipping it to an interview.",
    mistake: "Only reading answers. Try to answer first — the struggle is what makes it stick.",
    artifact: "A spaced-repetition habit: bookmark the cards you miss and revisit them.",
    interview: "These are the exact formats interviewers use — definitions, trade-offs, and 'walk me through how you'd…'.",
  });

  return (
    <div>
      <PageHeader
        kicker="Section 13"
        title="Quiz / Interview Mode"
        domain="requirements"
        description="Test yourself the way interviews and real work do. Flashcards, multiple choice, scenario questions and 60-second explanations — filter by where you are in your journey."
      />
      <QuizMode />
    </div>
  );
}
