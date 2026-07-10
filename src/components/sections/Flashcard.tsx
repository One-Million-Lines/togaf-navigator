import { useState } from "react";
import { RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";
import { DifficultyBadge } from "@/components/common/DifficultyBadge";
import { BookmarkButton } from "@/components/common/BookmarkButton";
import type { Flashcard as FlashcardType } from "@/types";

export function Flashcard({ card }: { card: FlashcardType }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => setFlipped((v) => !v)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setFlipped((v) => !v);
        }
      }}
      className={cn(
        "group relative flex min-h-[180px] w-full cursor-pointer flex-col rounded-lg border p-4 text-left shadow-sm transition-all hover:shadow-md focus:outline-none focus-visible:ring-1 focus-visible:ring-ring",
        flipped ? "border-accent/40 bg-accent/5" : "bg-card",
      )}
    >
      <div className="mb-2 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] font-medium text-secondary-foreground">
            {card.topic}
          </span>
          <DifficultyBadge level={card.difficulty} />
        </div>
        <BookmarkButton kind="quiz" id={card.id} />
      </div>

      <div className="flex flex-1 items-center">
        {!flipped ? (
          <p className="text-sm font-medium leading-snug text-foreground">{card.front}</p>
        ) : (
          <p className="text-sm leading-relaxed text-foreground/90">{card.back}</p>
        )}
      </div>

      <div className="mt-2 flex items-center gap-1 text-[11px] font-medium text-muted-foreground group-hover:text-accent">
        <RefreshCw className="h-3 w-3" />
        {flipped ? "Show question" : "Reveal answer"}
      </div>
    </div>
  );
}
