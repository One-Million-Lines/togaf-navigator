import { Bookmark } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePreferences } from "@/store/usePreferences";
import type { ItemKind } from "@/types";

interface BookmarkButtonProps {
  kind: ItemKind;
  id: string;
  className?: string;
  size?: number;
}

/** Toggles a bookmark stored in localStorage. */
export function BookmarkButton({ kind, id, className, size = 15 }: BookmarkButtonProps) {
  const { isBookmarked, toggleBookmark } = usePreferences();
  const active = isBookmarked(kind, id);

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        e.preventDefault();
        toggleBookmark(kind, id);
      }}
      aria-label={active ? "Remove bookmark" : "Add bookmark"}
      title={active ? "Bookmarked" : "Bookmark"}
      className={cn(
        "inline-flex h-7 w-7 items-center justify-center rounded-md transition-colors",
        active
          ? "text-accent hover:bg-accent/10"
          : "text-muted-foreground hover:bg-secondary hover:text-foreground",
        className,
      )}
    >
      <Bookmark size={size} className={active ? "fill-accent" : ""} />
    </button>
  );
}
