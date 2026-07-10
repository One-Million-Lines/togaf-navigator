import { cn } from "@/lib/utils";
import { DOMAINS } from "@/lib/domains";
import { ADM_RING } from "@/data/togafMap";
import type { Domain } from "@/types";

interface AdmWheelProps {
  activeCode?: string;
  onSelect?: (code: string) => void;
  size?: number;
}

/**
 * The signature ADM diagram: 9 lettered phases arranged in a circle with
 * Requirements Management pinned in the centre. Pure CSS/JS, no images.
 */
export function AdmWheel({ activeCode, onSelect, size = 340 }: AdmWheelProps) {
  const radius = size / 2 - 34;
  const cx = size / 2;
  const cy = size / 2;
  const n = ADM_RING.length;

  return (
    <div className="relative mx-auto" style={{ width: size, height: size }}>
      {/* guide ring */}
      <div
        className="absolute rounded-full border-2 border-dashed border-border"
        style={{ left: 34, top: 34, width: size - 68, height: size - 68 }}
      />

      {/* centre: Requirements Management */}
      <button
        onClick={() => onSelect?.("RM")}
        className={cn(
          "absolute z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-2 text-center shadow-sm transition-transform hover:scale-105",
          activeCode === "RM" ? "ring-2 ring-requirements ring-offset-2" : "",
        )}
        style={{
          left: cx,
          top: cy,
          width: 96,
          height: 96,
          background: "hsl(var(--requirements) / 0.1)",
          borderColor: "hsl(var(--requirements) / 0.5)",
        }}
        title="Requirements Management — the hub of the ADM"
      >
        <span className="text-[10px] font-bold uppercase tracking-wide text-requirements">Requirements</span>
        <span className="text-[10px] font-medium text-requirements/80">Management</span>
        <span className="mt-0.5 text-[9px] text-muted-foreground">the hub</span>
      </button>

      {ADM_RING.map((phase, i) => {
        // start at top (-90deg) and go clockwise
        const angle = (i / n) * 2 * Math.PI - Math.PI / 2;
        const x = cx + radius * Math.cos(angle);
        const y = cy + radius * Math.sin(angle);
        const meta = DOMAINS[phase.domain as Domain];
        const active = activeCode === phase.code;
        return (
          <button
            key={phase.code}
            onClick={() => onSelect?.(phase.code)}
            className={cn(
              "absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-2 bg-card text-center shadow-sm transition-transform hover:scale-110",
              active ? "scale-110 ring-2 ring-offset-2" : "",
            )}
            style={{
              left: x,
              top: y,
              width: 62,
              height: 62,
              borderColor: `hsl(var(--${phase.domain}) / 0.55)`,
              // @ts-expect-error CSS var for ring colour
              "--tw-ring-color": `hsl(var(--${phase.domain}))`,
            }}
            title={`Phase ${phase.code} — ${phase.short}`}
          >
            <span className={cn("text-sm font-bold", meta.text)}>{phase.code}</span>
            <span className="px-0.5 text-[8px] font-medium leading-tight text-muted-foreground">
              {phase.short}
            </span>
          </button>
        );
      })}
    </div>
  );
}
