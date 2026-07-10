import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePreferences } from "@/store/usePreferences";
import type { ItemKind } from "@/types";

/** A titled block with a coloured left rule — the workhorse layout for dense content. */
export function InfoBlock({
  title,
  icon,
  accent = "border-l-border",
  children,
  className,
}: {
  title: string;
  icon?: ReactNode;
  accent?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("rounded-md border border-l-2 bg-card p-3", accent, className)}>
      <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
        {icon}
        {title}
      </div>
      <div className="text-sm leading-relaxed text-foreground/90">{children}</div>
    </div>
  );
}

/** Simple bulleted list with tight spacing. */
export function BulletList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("space-y-1", className)}>
      {items.map((it, i) => (
        <li key={i} className="flex gap-2 text-sm leading-relaxed text-foreground/90">
          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-muted-foreground/60" />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}

/** "Mark as learned" toggle that writes to the localStorage progress store. */
export function CompleteToggle({ kind, id, className }: { kind: ItemKind; id: string; className?: string }) {
  const { isComplete, toggleComplete } = usePreferences();
  const done = isComplete(kind, id);
  return (
    <button
      type="button"
      onClick={() => toggleComplete(kind, id)}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors",
        done
          ? "border-success/40 bg-success/10 text-success"
          : "border-input bg-background text-muted-foreground hover:bg-secondary hover:text-foreground",
        className,
      )}
    >
      <span
        className={cn(
          "flex h-3.5 w-3.5 items-center justify-center rounded-full border",
          done ? "border-success bg-success text-success-foreground" : "border-muted-foreground/50",
        )}
      >
        {done && <Check className="h-2.5 w-2.5" strokeWidth={3} />}
      </span>
      {done ? "Learned" : "Mark as learned"}
    </button>
  );
}

/** A compact "callout" line for one-sentence takeaways. */
export function Callout({
  label,
  children,
  tone = "accent",
}: {
  label: string;
  children: ReactNode;
  tone?: "accent" | "warning" | "success" | "info";
}) {
  const tones: Record<string, string> = {
    accent: "border-accent/30 bg-accent/5",
    warning: "border-warning/40 bg-warning/10",
    success: "border-success/30 bg-success/5",
    info: "border-info/30 bg-info/5",
  };
  return (
    <div className={cn("rounded-md border px-3 py-2", tones[tone])}>
      <span className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label}</span>
      <p className="mt-0.5 text-sm leading-relaxed text-foreground/90">{children}</p>
    </div>
  );
}
