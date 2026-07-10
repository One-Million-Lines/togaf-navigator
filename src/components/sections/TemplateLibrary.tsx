import { Table as TableIcon, FileText, ListChecks, ClipboardList } from "lucide-react";
import { cn } from "@/lib/utils";
import { DomainBadge } from "@/components/common/DomainBadge";
import { DifficultyBadge } from "@/components/common/DifficultyBadge";
import { BookmarkButton } from "@/components/common/BookmarkButton";
import type { Template } from "@/types";

const KIND_META: Record<Template["kind"], { icon: React.ReactNode; label: string }> = {
  table: { icon: <TableIcon className="h-3.5 w-3.5" />, label: "Table" },
  onepager: { icon: <FileText className="h-3.5 w-3.5" />, label: "One-pager" },
  checklist: { icon: <ListChecks className="h-3.5 w-3.5" />, label: "Checklist" },
  record: { icon: <ClipboardList className="h-3.5 w-3.5" />, label: "Record" },
};

export function TemplateLibrary({ template }: { template: Template }) {
  const kind = KIND_META[template.kind];
  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
            <DomainBadge domain={template.domain} />
            <DifficultyBadge level={template.difficulty} />
            <span className="inline-flex items-center gap-1 rounded-full border bg-secondary px-2 py-0.5 text-[11px] font-medium text-secondary-foreground">
              {kind.icon}
              {kind.label}
            </span>
          </div>
          <h2 className="text-base font-semibold text-foreground">{template.name}</h2>
          <p className="mt-0.5 text-sm text-muted-foreground">{template.purpose}</p>
        </div>
        <BookmarkButton kind="template" id={template.id} />
      </div>

      <div className="rounded-md border border-l-2 border-l-accent bg-accent/5 px-3 py-2 text-xs text-foreground/90">
        <span className="font-semibold text-accent">When to use: </span>
        {template.whenToUse}
      </div>

      <div className="rounded-md border bg-muted/10 p-1">
        <div className="border-b bg-muted/40 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
          Example — filled in
        </div>
        <div className="p-3">
          {template.kind === "table" && template.table && <TableView table={template.table} />}
          {(template.kind === "onepager" || template.kind === "record") && template.sections && (
            <SectionsView sections={template.sections} />
          )}
          {template.kind === "checklist" && template.checklist && <ChecklistView items={template.checklist} />}
        </div>
      </div>
    </div>
  );
}

function TableView({ table }: { table: NonNullable<Template["table"]> }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-xs">
        <thead>
          <tr className="border-b text-left text-[10px] uppercase tracking-wide text-muted-foreground">
            {table.columns.map((c) => (
              <th key={c} className="whitespace-nowrap px-2 py-1.5 font-semibold">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, i) => (
            <tr key={i} className="border-b last:border-0">
              {row.map((cell, j) => (
                <td key={j} className={cn("px-2 py-1.5 align-top", j === 0 && "font-medium text-foreground")}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function SectionsView({ sections }: { sections: NonNullable<Template["sections"]> }) {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {sections.map((s) => (
        <div key={s.label} className="rounded-md border bg-card p-2.5">
          <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{s.label}</p>
          <p className="mt-0.5 text-sm text-foreground/90">{s.value}</p>
        </div>
      ))}
    </div>
  );
}

function ChecklistView({ items }: { items: NonNullable<Template["checklist"]> }) {
  return (
    <ul className="space-y-1.5">
      {items.map((it, i) => (
        <li key={i} className="flex items-start gap-2">
          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border border-muted-foreground/40 text-[10px]">
            ✓
          </span>
          <span className="text-sm text-foreground/90">
            <span className="font-medium">{it.item}</span>
            <span className="text-muted-foreground"> — {it.hint}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
