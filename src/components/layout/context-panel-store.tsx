import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Domain } from "@/types";

export interface ContextPanelData {
  title: string;
  domain?: Domain;
  /** The single most important takeaway. */
  keyIdea: string;
  /** A real-life analogy. */
  analogy: string;
  /** A common mistake to avoid. */
  mistake: string;
  /** A useful artifact/deliverable to reach for. */
  artifact: string;
  /** How to explain it in an interview. */
  interview: string;
}

interface Ctx {
  data: ContextPanelData | null;
  setData: (d: ContextPanelData | null) => void;
}

const ContextPanelContext = createContext<Ctx | null>(null);

export function ContextPanelProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<ContextPanelData | null>(null);
  return (
    <ContextPanelContext.Provider value={{ data, setData }}>{children}</ContextPanelContext.Provider>
  );
}

export function useContextPanel() {
  const ctx = useContext(ContextPanelContext);
  if (!ctx) throw new Error("useContextPanel must be used within ContextPanelProvider");
  return ctx;
}

/** Pages call this to populate the right context rail; it clears on unmount. */
export function useSetContextPanel(data: ContextPanelData | null, deps: unknown[] = []) {
  const { setData } = useContextPanel();
  useEffect(() => {
    setData(data);
    return () => setData(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
