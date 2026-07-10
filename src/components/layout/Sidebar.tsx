import { NavLink } from "react-router-dom";
import { useState } from "react";
import { Compass, PanelLeftClose, PanelLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/common/Icon";
import { usePreferences } from "@/store/usePreferences";
import { ALL_NAV_ITEMS, NAV_GROUPS } from "./nav";

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const { completed } = usePreferences();

  // Progress across the 13 core sections (exclude Home + Bookmarks).
  const learnable = ALL_NAV_ITEMS.filter((i) => i.to !== "/" && i.to !== "/bookmarks").length;

  return (
    <aside
      className={cn(
        "sticky top-0 hidden h-screen shrink-0 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground md:flex",
        collapsed ? "w-[64px]" : "w-64",
      )}
    >
      <div className="flex h-14 items-center gap-2 border-b border-sidebar-border px-4">
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-sidebar-accent/20 text-sidebar-accent">
          <Compass className="h-4 w-4" />
        </div>
        {!collapsed && (
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">TOGAF Navigator</p>
            <p className="truncate text-[10px] text-sidebar-muted">Enterprise Architecture, decoded</p>
          </div>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto px-2 py-3">
        {NAV_GROUPS.map((group) => (
          <div key={group.label} className="mb-3">
            {!collapsed && (
              <p className="px-2 pb-1 text-[10px] font-semibold uppercase tracking-wider text-sidebar-muted">
                {group.label}
              </p>
            )}
            <ul className="space-y-0.5">
              {group.items.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === "/"}
                    title={item.label}
                    className={({ isActive }) =>
                      cn(
                        "flex items-center gap-2.5 rounded-md px-2 py-1.5 text-[13px] font-medium transition-colors",
                        collapsed && "justify-center",
                        isActive
                          ? "bg-sidebar-accent/15 text-white"
                          : "text-sidebar-foreground/80 hover:bg-white/5 hover:text-white",
                      )
                    }
                  >
                    <Icon name={item.icon} className="h-4 w-4 shrink-0" />
                    {!collapsed && <span className="flex-1 truncate">{item.label}</span>}
                    {!collapsed && (
                      <span className="text-[10px] font-normal text-sidebar-muted">{item.index}</span>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      {!collapsed && (
        <div className="border-t border-sidebar-border px-3 py-2.5">
          <div className="flex items-center justify-between text-[10px] text-sidebar-muted">
            <span>Learning progress</span>
            <span className="tabular-nums text-sidebar-foreground/80">
              {completed.length}/{learnable}
            </span>
          </div>
          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-sidebar-border">
            <div
              className="h-full rounded-full bg-sidebar-accent transition-all"
              style={{ width: `${Math.min(100, (completed.length / learnable) * 100)}%` }}
            />
          </div>
        </div>
      )}

      <button
        onClick={() => setCollapsed((v) => !v)}
        className="flex items-center gap-2 border-t border-sidebar-border px-4 py-2.5 text-xs text-sidebar-muted transition-colors hover:text-white"
      >
        {collapsed ? <PanelLeft className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
        {!collapsed && <span>Collapse</span>}
      </button>
    </aside>
  );
}
