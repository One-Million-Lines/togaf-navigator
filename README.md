# TOGAF Navigator

A highly navigable, **frontend-only** learning center that explains **TOGAF 10 end-to-end** for technical people — enterprise architects, domain and solution architects, IT managers, tech leads and CTO-level readers.

Everything runs in the browser. No backend, no authentication, no external API calls, no copied standard text. Every concept is explained in original, practical language and made concrete with analogies, examples, templates and interview answers.

> Part of a small series of open-source demo apps — `ai-orchestration`, `ai-maturity`, `ai-business-roadmap`, `ai-data-governance` — sharing the same architecture, design system and `FloatingNav` cross-links.

---

## What it does

TOGAF Navigator turns a dense framework into something you can understand in an afternoon and use at work the next day. It is organised as **13 sections** plus a home dashboard and a personal bookmarks workspace:

1. **TOGAF Map** — the whole framework on one screen: the ADM cycle (with Requirements Management at its centre), the four BDAT domains, governance, and the seven modular library parts.
2. **Core Concepts** — the vocabulary that makes everything click. Each concept has a one-sentence definition, a technical analogy, a real example, and the common confusion to avoid.
3. **ADM Explorer** — an interactive Architecture Development Method explorer. Click any phase (Preliminary, A–H, Requirements Management) on the wheel or flow to see purpose, questions answered, inputs, activities, outputs, stakeholders, artifacts, common mistakes, a practical example, a shortcut and an interview answer.
4. **BDAT Domains** — deep dives into Business, Data, Application and Technology using a consistent **city-planning analogy** (needs & zoning / maps & records / buildings & services / roads & utilities).
5. **Techniques** — the practical toolkit (stakeholder management, gap analysis, migration planning, capability-based planning, trade-offs, reviews…). Each answers: when, how, example, output, and the mistake to avoid.
6. **Applying the ADM** — a *choose-your-context* selector (Agile, digital transformation, cloud migration, data platform, SaaS, M&A, security-heavy, small vs large) that changes the recommendations.
7. **Architecture Content** — deliverables, artifacts, building blocks, the repository and reference library, plus a mini **content metamodel** showing how the pieces connect.
8. **EA Capability & Governance** — the operating model (board, compliance, checkpoints, contracts, decision rights, maturity) and **role cards** for eight roles.
9. **Real Scenarios** — six end-to-end walkthroughs (bank card platform, enterprise SSO, martech re-platform, ERP, cloud migration, enterprise AI assistant) covering problem → stakeholders → ADM phases → BDAT impact → artifacts → roadmap → risks → governance → final story.
10. **Comparisons** — TOGAF next to Agile, SAFe, Zachman, ArchiMate, ITIL, DDD, Cloud Well-Architected and Product Management.
11. **Templates** — reusable, filled-in templates (vision one-pager, stakeholder map, capability map, application landscape, data-flow inventory, standards checklist, gap table, migration roadmap, ADR, principles, governance checklist, risk register).
12. **Tricks & Memory Aids** — the one-liners and mnemonics that make TOGAF stick.
13. **Quiz / Interview Mode** — flashcards, multiple-choice, scenario questions and 60-second explanations, filterable by Beginner / Practitioner / Interview prep / Real work.

## Cross-cutting features

- **Global search** (`⌘K` / `Ctrl+K`) across concepts, ADM phases, domains, techniques, scenarios, comparisons, templates, roles and flashcards.
- **Bookmarks / favourites** and a **learning-path progress tracker**, both stored in `localStorage`.
- **Difficulty badges** — Beginner, Practitioner, Advanced.
- **Role filter** — EA, Domain Architect, Solution Architect, IT Manager, CTO — that spotlights the matching role card.
- **"Explain simply" toggle** — strips content back to the essentials.
- **"Practical mode" toggle** — emphasises examples and artifacts.
- **Right-hand Context Panel** — follows you around and always shows the five things that help you remember and explain the current topic: key idea, real-life analogy, common mistake, useful artifact and interview explanation.
- **Colour-coded domains** used everywhere: Business, Data, Application, Technology, Governance, Requirements.

## Tech stack

- **React 19** + **TypeScript** + **Vite 6**
- **Tailwind CSS 4** (via `@tailwindcss/vite`)
- **shadcn/ui** components (Radix primitives) + **lucide-react** icons
- **react-router-dom** for section routing
- **zustand** (with `persist`) for local preferences — no backend

## Getting started

```bash
npm ci --include=dev
npm run dev       # http://localhost:5312
```

Other scripts:

```bash
npm run build     # production build
npm run preview   # preview the production build
npm run lint      # eslint
```

The app is designed **desktop-first** but is fully usable on tablet and mobile (collapsible sidebar, mobile nav drawer, responsive grids).

## Project structure

```
src/
  components/
    ui/          shadcn primitives (card, badge, button, tabs, tooltip, accordion, dialog, …)
    common/      PageHeader, Icon, DomainBadge, DifficultyBadge, BookmarkButton, FilterBar, Blocks…
    layout/      AppShell, Sidebar, TopBar, TopSearch, ContextPanel, nav
    sections/    AdmWheel, AdmPhaseDetail, ConceptCard, DomainDeepDive, TechniqueCard,
                 ScenarioWalkthrough, ComparisonMatrix, TemplateLibrary, QuizMode, Flashcard,
                 RoleLens, ProgressTracker
    FloatingNav.tsx
  data/          concepts, admPhases, domains, techniques, scenarios, comparisons, templates,
                 quizzes, roles, governance, content, applying, memoryAids, togafMap, index (search)
  pages/         one page per section + HomePage + BookmarksPage
  store/         usePreferences (localStorage-persisted)
  types/         all content interfaces
  lib/           utils, domains (colour + difficulty metadata)
```

## Data model

All content lives in strongly-typed TypeScript files under `src/data/`, validated against the interfaces in `src/types/index.ts`. Components render from this data — there is no hard-coded prose in the UI layer, which keeps the app easy to extend: add an entry to a data file and it shows up (and becomes searchable) automatically.

## Design

Clean enterprise-dashboard style: muted off-white background, deep-navy sidebar, restrained accent, strong hierarchy and dense-but-scannable cards. Diagrams (the ADM wheel, the metamodel, BDAT layers) are built with CSS and components — no images.

## Disclaimer

TOGAF® is a registered trademark of The Open Group. This project is an **independent, unofficial** learning aid, is not affiliated with or endorsed by The Open Group, and contains **no official standard text** — all explanations are original. Use it to learn and prepare; consult the official TOGAF documentation for authoritative definitions.
