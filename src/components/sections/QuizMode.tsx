import { useMemo, useState } from "react";
import { Check, X, Mic, MessageSquareText, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { DifficultyBadge } from "@/components/common/DifficultyBadge";
import { Flashcard } from "./Flashcard";
import { FLASHCARDS, MCQS, SCENARIO_QUESTIONS, EXPLAIN60 } from "@/data/quizzes";
import type { LearnFilter, Mcq, ScenarioQuestion } from "@/types";

const FILTERS: { key: LearnFilter; label: string }[] = [
  { key: "beginner", label: "Beginner" },
  { key: "practitioner", label: "Practitioner" },
  { key: "interview", label: "Interview prep" },
  { key: "real-work", label: "Real work" },
];

export function QuizMode() {
  const [filter, setFilter] = useState<LearnFilter | "all">("all");

  const cards = useMemo(
    () => FLASHCARDS.filter((c) => filter === "all" || c.filters.includes(filter)),
    [filter],
  );
  const mcqs = useMemo(
    () => MCQS.filter((m) => filter === "all" || m.filters.includes(filter)),
    [filter],
  );
  const scenarios = useMemo(
    () => SCENARIO_QUESTIONS.filter((s) => filter === "all" || s.filters.includes(filter)),
    [filter],
  );
  const explain = useMemo(
    () => EXPLAIN60.filter((e) => filter === "all" || e.filters.includes(filter)),
    [filter],
  );

  return (
    <div>
      {/* Learning-path filter */}
      <div className="mb-4 flex flex-wrap items-center gap-1.5">
        <span className="mr-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Filter:</span>
        <FilterChip active={filter === "all"} onClick={() => setFilter("all")}>
          All
        </FilterChip>
        {FILTERS.map((f) => (
          <FilterChip key={f.key} active={filter === f.key} onClick={() => setFilter(f.key)}>
            {f.label}
          </FilterChip>
        ))}
      </div>

      <Tabs defaultValue="flashcards">
        <TabsList className="flex-wrap">
          <TabsTrigger value="flashcards">Flashcards ({cards.length})</TabsTrigger>
          <TabsTrigger value="mcq">Multiple choice ({mcqs.length})</TabsTrigger>
          <TabsTrigger value="scenarios">Scenarios ({scenarios.length})</TabsTrigger>
          <TabsTrigger value="explain">Explain in 60s ({explain.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="flashcards">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map((c) => (
              <Flashcard key={c.id} card={c} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="mcq">
          <div className="grid gap-3 md:grid-cols-2">
            {mcqs.map((m) => (
              <McqCard key={m.id} mcq={m} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="scenarios">
          <div className="space-y-3">
            {scenarios.map((s) => (
              <ScenarioQuestionCard key={s.id} q={s} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="explain">
          <div className="grid gap-3 md:grid-cols-2">
            {explain.map((e) => (
              <Card key={e.id} className="border-l-2 border-l-application p-4">
                <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-application">
                  <Mic className="h-3.5 w-3.5" /> Explain in 60 seconds
                </div>
                <h3 className="text-sm font-semibold text-foreground">{e.term}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-foreground/90">{e.answer}</p>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function McqCard({ mcq }: { mcq: Mcq }) {
  const [picked, setPicked] = useState<number | null>(null);
  const answered = picked !== null;

  return (
    <Card className="p-4">
      <div className="mb-2 flex items-start justify-between gap-2">
        <p className="text-sm font-medium text-foreground">{mcq.question}</p>
        <DifficultyBadge level={mcq.difficulty} />
      </div>
      <div className="space-y-1.5">
        {mcq.options.map((opt, i) => {
          const isCorrect = i === mcq.answer;
          const isPicked = i === picked;
          return (
            <button
              key={i}
              disabled={answered}
              onClick={() => setPicked(i)}
              className={cn(
                "flex w-full items-center gap-2 rounded-md border px-3 py-2 text-left text-sm transition-colors",
                !answered && "hover:bg-secondary",
                answered && isCorrect && "border-success/50 bg-success/10 text-foreground",
                answered && isPicked && !isCorrect && "border-destructive/50 bg-destructive/10 text-foreground",
                answered && !isCorrect && !isPicked && "opacity-60",
              )}
            >
              <span
                className={cn(
                  "flex h-4 w-4 shrink-0 items-center justify-center rounded-full border text-[10px]",
                  answered && isCorrect && "border-success bg-success text-success-foreground",
                  answered && isPicked && !isCorrect && "border-destructive bg-destructive text-destructive-foreground",
                )}
              >
                {answered && isCorrect && <Check className="h-2.5 w-2.5" strokeWidth={3} />}
                {answered && isPicked && !isCorrect && <X className="h-2.5 w-2.5" strokeWidth={3} />}
              </span>
              {opt}
            </button>
          );
        })}
      </div>
      {answered && (
        <div className="mt-2 rounded-md bg-muted/40 px-3 py-2 text-xs leading-relaxed text-foreground/90">
          <span className="font-semibold">Why: </span>
          {mcq.explanation}
        </div>
      )}
    </Card>
  );
}

function ScenarioQuestionCard({ q }: { q: ScenarioQuestion }) {
  const [open, setOpen] = useState(false);
  return (
    <Card className="border-l-2 border-l-business p-4">
      <div className="mb-1.5 flex items-start justify-between gap-2">
        <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-business">
          <MessageSquareText className="h-3.5 w-3.5" /> {q.topic}
        </div>
        <DifficultyBadge level={q.difficulty} />
      </div>
      <p className="text-sm font-medium leading-snug text-foreground">{q.prompt}</p>
      <button
        onClick={() => setOpen((v) => !v)}
        className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
      >
        <ChevronRight className={cn("h-3.5 w-3.5 transition-transform", open && "rotate-90")} />
        {open ? "Hide model answer" : "Show what a strong answer covers"}
      </button>
      {open && (
        <p className="mt-2 rounded-md bg-muted/40 px-3 py-2 text-sm leading-relaxed text-foreground/90">
          {q.guidance}
        </p>
      )}
    </Card>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors",
        active
          ? "border-accent/40 bg-accent/10 text-accent"
          : "border-input bg-card text-muted-foreground hover:bg-secondary hover:text-foreground",
      )}
    >
      {children}
    </button>
  );
}
