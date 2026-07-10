import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Compass, Sparkles, Wand2, Hammer, Bookmark, Route } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/common/Icon";
import { DomainBadge } from "@/components/common/DomainBadge";
import { AdmWheel } from "@/components/sections/AdmWheel";
import { ProgressTracker } from "@/components/sections/ProgressTracker";
import { useSetContextPanel } from "@/components/layout/context-panel-store";
import { usePreferences } from "@/store/usePreferences";
import { cn } from "@/lib/utils";
import { DOMAINS, DOMAIN_ORDER } from "@/lib/domains";
import { NAV_GROUPS } from "@/components/layout/nav";
import { CONCEPTS } from "@/data/concepts";
import { ADM_PHASES } from "@/data/admPhases";
import { TECHNIQUES } from "@/data/techniques";
import { SCENARIOS } from "@/data/scenarios";
import { TEMPLATES } from "@/data/templates";
import { FLASHCARDS, MCQS } from "@/data/quizzes";

const SECTIONS = NAV_GROUPS.flatMap((g) => g.items).filter((i) => i.to !== "/" && i.to !== "/bookmarks");

const STATS = [
  { label: "Concepts", value: CONCEPTS.length },
  { label: "ADM phases", value: ADM_PHASES.length },
  { label: "Techniques", value: TECHNIQUES.length },
  { label: "Scenarios", value: SCENARIOS.length },
  { label: "Templates", value: TEMPLATES.length },
  { label: "Quiz items", value: FLASHCARDS.length + MCQS.length },
];

export function HomePage() {
  const navigate = useNavigate();
  const { bookmarks, explainSimply, practicalMode } = usePreferences();

  useSetContextPanel({
    title: "Welcome to TOGAF Navigator",
    domain: "governance",
    keyIdea: "TOGAF is a decision-making and change-management framework. This app makes it concrete, scannable and practical.",
    analogy: "Think of it as well-organised docs for enterprise architecture — with a getting-started path and worked examples.",
    mistake: "Trying to read it front-to-back. Start with the Map, learn the Concepts, then explore the ADM.",
    artifact: "Your own learning path — bookmarks and progress are saved on this device.",
    interview: "Everything here maps to how EA is discussed in interviews: define, exemplify, and connect to real change.",
  });

  return (
    <div>
      <PageHeader
        kicker="Start here"
        title="TOGAF Navigator"
        domain="governance"
        description="A practical, frontend-only learning center for TOGAF 10 — built for architects, tech leads and CTOs who want the framework decoded, not recited."
      />

      {/* Hero */}
      <div className="grid gap-4 lg:grid-cols-[1fr_minmax(0,300px)]">
        <Card className="relative overflow-hidden bg-primary text-primary-foreground">
          <div className="togaf-grid absolute inset-0 opacity-10" />
          <div className="relative p-6">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium">
              <Compass className="h-3.5 w-3.5" /> Enterprise Architecture, decoded
            </div>
            <h2 className="max-w-xl text-xl font-semibold leading-tight">
              Understand the whole of TOGAF 10 in an afternoon — then use it at work the next day.
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-primary-foreground/80">
              Every concept comes with a plain-English definition, a technical analogy, a real example,
              the common mistake, and how to say it in an interview. No fluff, no copied standard text.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                onClick={() => navigate("/map")}
                className="inline-flex items-center gap-1.5 rounded-md bg-white px-3.5 py-2 text-sm font-medium text-primary transition-colors hover:bg-white/90"
              >
                Open the TOGAF Map <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={() => navigate("/adm")}
                className="inline-flex items-center gap-1.5 rounded-md border border-white/20 px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-white/10"
              >
                Explore the ADM
              </button>
            </div>

            {/* stats */}
            <div className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-6">
              {STATS.map((s) => (
                <div key={s.label}>
                  <p className="text-lg font-bold tabular-nums">{s.value}</p>
                  <p className="text-[10px] uppercase tracking-wide text-primary-foreground/70">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Progress */}
        <Card className="p-5">
          <div className="mb-3 flex items-center gap-2">
            <Route className="h-4 w-4 text-accent" />
            <h3 className="text-sm font-semibold text-foreground">Your learning path</h3>
          </div>
          <ProgressTracker />
        </Card>
      </div>

      {/* Feature toggles hint */}
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <HintCard
          icon={<Wand2 className="h-4 w-4 text-accent" />}
          title="Explain simply"
          body="Toggle in the top bar to strip content back to the essentials."
          active={explainSimply}
        />
        <HintCard
          icon={<Hammer className="h-4 w-4 text-accent" />}
          title="Practical mode"
          body="Highlights examples and artifacts over theory."
          active={practicalMode}
        />
        <HintCard
          icon={<Bookmark className="h-4 w-4 text-accent" />}
          title={`Bookmarks (${bookmarks.length})`}
          body="Star anything to build your own revision list."
          to="/bookmarks"
        />
      </div>

      {/* Domain legend */}
      <Card className="mt-4 p-4">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-muted-foreground" />
          <h3 className="text-sm font-semibold text-foreground">Colour code — six lenses used everywhere</h3>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {DOMAIN_ORDER.map((d) => (
            <DomainBadge key={d} domain={d} />
          ))}
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Business, Data, Application and Technology are the four BDAT domains; Requirements sits at the
          centre of the ADM; Governance wraps everything.
        </p>
      </Card>

      {/* Section grid */}
      <div className="mt-6 mb-2 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-foreground">Explore all 13 sections</h3>
        <Link to="/map" className="text-xs font-medium text-accent hover:underline">
          Or start with the map →
        </Link>
      </div>
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {SECTIONS.map((s) => (
          <button
            key={s.to}
            onClick={() => navigate(s.to)}
            className="group flex items-center gap-3 rounded-lg border bg-card p-3 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-secondary text-muted-foreground group-hover:bg-accent/10 group-hover:text-accent">
              <Icon name={s.icon} className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-foreground group-hover:text-accent">{s.label}</p>
            </div>
            <span className="text-xs tabular-nums text-muted-foreground/50">{s.index}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function HintCard({
  icon,
  title,
  body,
  active,
  to,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
  active?: boolean;
  to?: string;
}) {
  const inner = (
    <div
      className={cn(
        "flex h-full items-start gap-2.5 rounded-lg border p-3 transition-colors",
        active ? "border-accent/40 bg-accent/5" : "bg-card",
        to && "hover:bg-secondary/50",
      )}
    >
      <span className="mt-0.5">{icon}</span>
      <div>
        <p className="text-sm font-medium text-foreground">
          {title}
          {active && <span className="ml-1.5 text-[10px] font-semibold uppercase text-accent">on</span>}
        </p>
        <p className="mt-0.5 text-xs text-muted-foreground">{body}</p>
      </div>
    </div>
  );
  return to ? <Link to={to}>{inner}</Link> : inner;
}
