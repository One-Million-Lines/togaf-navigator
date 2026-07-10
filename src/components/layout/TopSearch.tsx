import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, CornerDownLeft } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { SEARCH_DOCS } from "@/data";
import type { SearchDoc } from "@/types";

const KIND_LABEL: Record<string, string> = {
  concept: "Concept",
  phase: "ADM Phase",
  domain: "Domain",
  technique: "Technique",
  scenario: "Scenario",
  comparison: "Comparison",
  template: "Template",
  role: "Role",
  quiz: "Quiz",
};

export function TopSearch() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open) {
      setQ("");
      setActive(0);
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  const results = useMemo<SearchDoc[]>(() => {
    const term = q.trim().toLowerCase();
    if (!term) return SEARCH_DOCS.slice(0, 8);
    const scored = SEARCH_DOCS.map((d) => {
      const hay = `${d.title} ${d.subtitle} ${d.keywords}`.toLowerCase();
      let score = 0;
      if (d.title.toLowerCase().includes(term)) score += 5;
      if (d.subtitle.toLowerCase().includes(term)) score += 2;
      if (hay.includes(term)) score += 1;
      return { d, score };
    })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 12);
    return scored.map((x) => x.d);
  }, [q]);

  const go = (d: SearchDoc) => {
    navigate(d.to);
    setOpen(false);
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex h-8 w-full items-center gap-2 rounded-md border border-input bg-background px-3 text-xs text-muted-foreground transition-colors hover:bg-secondary md:w-72"
        aria-label="Open search"
      >
        <Search className="h-3.5 w-3.5" />
        <span className="flex-1 text-left">Search concepts, phases, templates…</span>
        <kbd className="hidden rounded border bg-muted px-1.5 py-0.5 text-[10px] font-medium sm:inline">⌘K</kbd>
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent hideClose className="top-[12%] max-w-xl overflow-hidden p-0">
          <div className="flex items-center gap-2 border-b px-3">
            <Search className="h-4 w-4 text-muted-foreground" />
            <Input
              ref={inputRef}
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setActive(0);
              }}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown") {
                  e.preventDefault();
                  setActive((a) => Math.min(a + 1, results.length - 1));
                } else if (e.key === "ArrowUp") {
                  e.preventDefault();
                  setActive((a) => Math.max(a - 1, 0));
                } else if (e.key === "Enter" && results[active]) {
                  go(results[active]);
                }
              }}
              placeholder="Search everything…"
              className="h-12 border-0 bg-transparent px-0 text-sm shadow-none focus-visible:ring-0"
            />
          </div>
          <div className="max-h-80 overflow-y-auto p-1.5">
            {results.length === 0 && (
              <p className="px-3 py-6 text-center text-sm text-muted-foreground">No matches for “{q}”.</p>
            )}
            {results.map((d, i) => (
              <button
                key={`${d.kind}:${d.id}`}
                onMouseEnter={() => setActive(i)}
                onClick={() => go(d)}
                className={`flex w-full items-center gap-3 rounded-md px-3 py-2 text-left transition-colors ${
                  i === active ? "bg-secondary" : "hover:bg-secondary/60"
                }`}
              >
                <span className="w-20 shrink-0 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                  {KIND_LABEL[d.kind] ?? d.kind}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm text-foreground">{d.title}</span>
                  <span className="block truncate text-[11px] text-muted-foreground">{d.subtitle}</span>
                </span>
                {i === active && <CornerDownLeft className="h-3.5 w-3.5 text-muted-foreground" />}
              </button>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
