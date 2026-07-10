import type { ReactNode } from "react";
import { DomainBadge } from "./DomainBadge";
import type { Domain } from "@/types";

interface PageHeaderProps {
  title: string;
  description?: string;
  domain?: Domain;
  kicker?: string;
  actions?: ReactNode;
  children?: ReactNode;
}

/** Sticky page header used across every section. */
export function PageHeader({ title, description, domain, kicker, actions, children }: PageHeaderProps) {
  return (
    <div className="sticky top-0 z-30 -mx-4 mb-5 border-b bg-background/90 px-4 py-4 backdrop-blur supports-[backdrop-filter]:bg-background/70 md:-mx-6 md:px-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            {kicker && (
              <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                {kicker}
              </span>
            )}
            {domain && <DomainBadge domain={domain} />}
          </div>
          <h1 className="mt-0.5 text-lg font-semibold tracking-tight text-foreground">{title}</h1>
          {description && (
            <p className="mt-0.5 max-w-3xl text-sm text-muted-foreground">{description}</p>
          )}
        </div>
        {actions && <div className="flex flex-shrink-0 items-center gap-2">{actions}</div>}
      </div>
      {children && <div className="mt-3">{children}</div>}
    </div>
  );
}
