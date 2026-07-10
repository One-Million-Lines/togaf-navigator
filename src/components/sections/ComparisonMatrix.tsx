import { GitCompare, Handshake, Lightbulb } from "lucide-react";
import { BookmarkButton } from "@/components/common/BookmarkButton";
import type { Comparison } from "@/types";

export function ComparisonMatrix({ comparison }: { comparison: Comparison }) {
  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <GitCompare className="h-4 w-4 text-accent" />
          <h2 className="text-base font-semibold text-foreground">{comparison.title}</h2>
        </div>
        <BookmarkButton kind="comparison" id={comparison.id} />
      </div>

      {/* Good for — two columns */}
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-md border border-l-2 border-l-primary bg-primary/5 p-3">
          <p className="text-xs font-semibold text-primary">{comparison.a} is good for</p>
          <p className="mt-1 text-sm leading-relaxed text-foreground/90">{comparison.aGoodFor}</p>
        </div>
        <div className="rounded-md border border-l-2 border-l-accent bg-accent/5 p-3">
          <p className="text-xs font-semibold text-accent">{comparison.b} is good for</p>
          <p className="mt-1 text-sm leading-relaxed text-foreground/90">{comparison.bGoodFor}</p>
        </div>
      </div>

      {/* Difference table */}
      <div className="overflow-hidden rounded-md border">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-muted/40 text-left text-[11px] uppercase tracking-wide text-muted-foreground">
              <th className="px-3 py-2 font-semibold">Aspect</th>
              <th className="px-3 py-2 font-semibold text-primary">{comparison.a}</th>
              <th className="px-3 py-2 font-semibold text-accent">{comparison.b}</th>
            </tr>
          </thead>
          <tbody>
            {comparison.differences.map((d, i) => (
              <tr key={i} className="border-b last:border-0">
                <td className="px-3 py-2 align-top text-xs font-medium text-foreground">{d.aspect}</td>
                <td className="px-3 py-2 align-top text-xs text-foreground/85">{d.a}</td>
                <td className="px-3 py-2 align-top text-xs text-foreground/85">{d.b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Overlap + together */}
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-md border bg-muted/20 p-3">
          <p className="mb-0.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Where they overlap</p>
          <p className="text-sm leading-relaxed text-foreground/90">{comparison.overlap}</p>
        </div>
        <div className="rounded-md border border-l-2 border-l-success bg-success/5 p-3">
          <p className="mb-0.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-success">
            <Handshake className="h-3.5 w-3.5" /> How they work together
          </p>
          <p className="text-sm leading-relaxed text-foreground/90">{comparison.together}</p>
        </div>
      </div>

      <div className="flex items-start gap-2 rounded-md bg-accent/5 p-3">
        <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
        <p className="text-sm text-foreground/90">
          <span className="font-medium text-accent">In practice: </span>
          {comparison.example}
        </p>
      </div>
    </div>
  );
}
