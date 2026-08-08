import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { NavLink } from "react-router-dom";
import { Menu, X, Wand2, Hammer, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/common/Icon";
import { usePreferences, type RoleFilter } from "@/store/usePreferences";
import { NAV_GROUPS } from "./nav";
import { TopSearch } from "./TopSearch";

const ROLES: { value: RoleFilter; label: string }[] = [
  { value: "all", label: "All roles" },
  { value: "ea", label: "Enterprise Architect" },
  { value: "domain", label: "Domain Architect" },
  { value: "solution", label: "Solution Architect" },
  { value: "it", label: "IT Manager" },
  { value: "cto", label: "CTO / Exec" },
];

export function TopBar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [roleOpen, setRoleOpen] = useState(false);
  const { explainSimply, practicalMode, roleFilter, setExplainSimply, setPracticalMode, setRoleFilter } =
    usePreferences();

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [mobileOpen]);

  const activeRole = ROLES.find((r) => r.value === roleFilter) ?? ROLES[0];

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="flex h-14 items-center gap-3 px-4">
        <button className="md:hidden" onClick={() => setMobileOpen(true)} aria-label="Open navigation">
          <Menu className="h-5 w-5" />
        </button>

        <div className="hidden flex-1 sm:block md:flex-none">
          <TopSearch />
        </div>

        <div className="ml-auto flex items-center gap-2">
          {/* Explain simply toggle */}
          <ToggleChip
            active={explainSimply}
            onClick={() => setExplainSimply(!explainSimply)}
            icon={<Wand2 className="h-3.5 w-3.5" />}
            label="Explain simply"
          />
          {/* Practical mode toggle */}
          <ToggleChip
            active={practicalMode}
            onClick={() => setPracticalMode(!practicalMode)}
            icon={<Hammer className="h-3.5 w-3.5" />}
            label="Practical mode"
          />

          {/* Role lens */}
          <div className="relative">
            <button
              onClick={() => setRoleOpen((v) => !v)}
              onBlur={() => setTimeout(() => setRoleOpen(false), 150)}
              className="flex h-8 items-center gap-1.5 rounded-md border border-input bg-background px-2.5 text-xs font-medium text-foreground transition-colors hover:bg-secondary"
            >
              <span className="hidden text-muted-foreground lg:inline">Role:</span>
              <span className="max-w-[7rem] truncate">{activeRole.label}</span>
              <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
            </button>
            {roleOpen && (
              <div className="absolute right-0 z-50 mt-1 w-52 overflow-hidden rounded-md border bg-popover shadow-md">
                {ROLES.map((r) => (
                  <button
                    key={r.value}
                    onClick={() => {
                      setRoleFilter(r.value);
                      setRoleOpen(false);
                    }}
                    className={cn(
                      "flex w-full items-center px-3 py-2 text-left text-sm transition-colors hover:bg-secondary",
                      r.value === roleFilter && "font-medium text-accent",
                    )}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile search */}
      <div className="border-t px-4 py-2 sm:hidden">
        <TopSearch />
      </div>

      {/* Mobile nav drawer */}
      {mobileOpen &&
        createPortal(
          <div className="fixed inset-0 z-[70] md:hidden">
            <div className="absolute inset-0 bg-primary/40" onClick={() => setMobileOpen(false)} />
            <div className="absolute inset-y-0 left-0 w-72 overflow-y-auto bg-sidebar p-4 text-sidebar-foreground shadow-xl">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm font-semibold text-white">TOGAF Navigator</span>
                <button onClick={() => setMobileOpen(false)} aria-label="Close navigation">
                  <X className="h-5 w-5" />
                </button>
              </div>
              {NAV_GROUPS.map((group) => (
                <div key={group.label} className="mb-3">
                  <p className="px-1 pb-1 text-[10px] font-semibold uppercase tracking-wider text-sidebar-muted">
                    {group.label}
                  </p>
                  {group.items.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === "/"}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        cn(
                          "flex items-center gap-2.5 rounded-md px-2 py-2 text-sm",
                          isActive ? "bg-sidebar-accent/15 text-white" : "text-sidebar-foreground/80",
                        )
                      }
                    >
                      <Icon name={item.icon} className="h-4 w-4" />
                      {item.label}
                    </NavLink>
                  ))}
                </div>
              ))}
            </div>
          </div>,
          document.body,
        )}
    </header>
  );
}

function ToggleChip({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      title={label}
      className={cn(
        "flex h-8 items-center gap-1.5 rounded-md border px-2.5 text-xs font-medium transition-colors",
        active
          ? "border-accent/40 bg-accent/10 text-accent"
          : "border-input bg-background text-muted-foreground hover:bg-secondary hover:text-foreground",
      )}
    >
      {icon}
      <span className="hidden lg:inline">{label}</span>
    </button>
  );
}
