import { HelpCircle, FileText } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/common/Icon";
import { DomainBadge } from "@/components/common/DomainBadge";
import { BookmarkButton } from "@/components/common/BookmarkButton";
import { DOMAINS } from "@/lib/domains";
import { usePreferences } from "@/store/usePreferences";
import type { Role } from "@/types";

export function RoleLens({ roles }: { roles: Role[] }) {
  const { roleFilter } = usePreferences();

  return (
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
      {roles.map((r) => {
        const highlighted = roleFilter !== "all" && r.key === roleFilter;
        return (
          <Card
            key={r.id}
            className={cn(
              "border-l-2 transition-all",
              DOMAINS[r.domain].border,
              highlighted && "ring-2 ring-accent/40",
            )}
          >
            <div className="p-4">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2.5">
                  <span className={cn("flex h-9 w-9 items-center justify-center rounded-md", DOMAINS[r.domain].surface, DOMAINS[r.domain].text)}>
                    <Icon name={roleIcon(r.key)} className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold leading-tight text-foreground">{r.name}</h3>
                    <p className="mt-0.5 text-[11px] text-muted-foreground">{r.focus}</p>
                  </div>
                </div>
                <BookmarkButton kind="role" id={r.id} />
              </div>

              <div className="mt-3 space-y-2.5">
                <div>
                  <p className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Cares about</p>
                  <div className="flex flex-wrap gap-1">
                    {r.cares.map((c) => (
                      <span key={c} className="rounded-md bg-secondary px-1.5 py-0.5 text-[11px] text-secondary-foreground">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-md bg-muted/30 p-2.5">
                  <p className="mb-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">How they use TOGAF</p>
                  <p className="text-xs leading-relaxed text-foreground/90">{r.usesTogaf}</p>
                </div>

                <div>
                  <p className="mb-1 flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                    <FileText className="h-3 w-3" /> Artifacts they own
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {r.artifacts.map((a) => (
                      <span key={a} className={cn("rounded border px-1.5 py-0.5 text-[11px]", DOMAINS[r.domain].chip)}>
                        {a}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-1 flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                    <HelpCircle className="h-3 w-3" /> Questions they ask
                  </p>
                  <ul className="space-y-0.5">
                    {r.questions.map((q) => (
                      <li key={q} className="flex gap-1.5 text-xs text-foreground/80">
                        <span className="text-muted-foreground">“</span>
                        <span className="italic">{q}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}

function roleIcon(key: Role["key"]): string {
  const map: Record<string, string> = {
    ea: "Landmark",
    domain: "Layers",
    solution: "Boxes",
    business: "Building2",
    "data-arch": "Database",
    security: "ShieldCheck",
    it: "Server",
    product: "Target",
  };
  return map[key] ?? "Users";
}
