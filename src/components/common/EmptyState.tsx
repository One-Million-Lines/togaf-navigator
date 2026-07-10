import { SearchX } from "lucide-react";

export function EmptyState({ message = "Nothing here yet.", hint }: { message?: string; hint?: string }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed py-16 text-center">
      <SearchX className="mb-2 h-8 w-8 text-muted-foreground/50" />
      <p className="text-sm font-medium text-foreground">{message}</p>
      {hint && <p className="mt-1 max-w-sm text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}
