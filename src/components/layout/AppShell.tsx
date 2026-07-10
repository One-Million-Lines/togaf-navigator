import type { ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";
import { ContextPanel } from "./ContextPanel";
import { ContextPanelProvider } from "./context-panel-store";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <ContextPanelProvider>
      <div className="flex min-h-screen bg-background">
        <Sidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <TopBar />
          <div className="flex min-w-0 flex-1">
            <main className="min-w-0 flex-1 px-4 py-5 md:px-6">{children}</main>
            <ContextPanel />
          </div>
        </div>
      </div>
    </ContextPanelProvider>
  );
}
