import type { AdmPhase } from "@/types";

export const ADM_PHASES: AdmPhase[] = [
  {
    id: "preliminary",
    code: "P",
    name: "Preliminary",
    domain: "governance",
    difficulty: "practitioner",
    purpose:
      "Set up the architecture capability itself: agree why you're doing EA, tailor the framework, pick tools, and establish the principles and governance you'll work under.",
    questions: [
      "Why are we doing architecture here, and for whom?",
      "How will we tailor TOGAF to fit this organisation?",
      "What principles and governance will constrain our decisions?",
      "Who is on the architecture team and what mandate do they have?",
    ],
    inputs: [
      "Business strategy and drivers",
      "Existing frameworks, standards and tools already in use",
      "Organisational structure and budget context",
    ],
    activities: [
      "Scope which parts of the enterprise the architecture will cover",
      "Tailor the ADM: drop, merge and rename phases to fit reality",
      "Establish or refresh architecture principles",
      "Stand up the architecture governance model and tooling",
    ],
    outputs: [
      "Tailored architecture framework and method",
      "Architecture principles",
      "Initial Architecture Repository and governance model",
      "Request for Architecture Work (to kick off a cycle)",
    ],
    stakeholders: ["CIO / CTO", "Enterprise Architect", "EA sponsor", "PMO / governance lead"],
    artifacts: ["Architecture Principles", "Tailored ADM description", "Governance framework", "Architecture Repository skeleton"],
    mistakes: [
      "Treating TOGAF as a fixed checklist instead of tailoring it",
      "Standing up heavy governance before any value is delivered",
      "Writing principles nobody will ever use to settle a decision",
    ],
    example:
      "A retailer starting its first real EA function uses Preliminary to agree a lightweight ADM (skip formal contracts, keep a simple decision log), set five principles, and put standards in a shared repository.",
    shortcut: "This is the 'set up the workshop before you build' phase — you're preparing the capability, not designing a solution yet.",
    interview:
      "Preliminary is where you prepare to do architecture: you tailor the method, set principles and governance, and establish the repository — so every later cycle runs the same disciplined way.",
  },
  {
    id: "phase-a",
    code: "A",
    name: "Phase A — Architecture Vision",
    domain: "business",
    difficulty: "beginner",
    purpose:
      "Define the scope, stakeholders and a compelling high-level vision for a specific change, and secure approval and resources to proceed.",
    questions: [
      "What problem are we solving and what does success look like?",
      "Who are the stakeholders and what do they care about?",
      "What's in and out of scope?",
      "Is this worth doing — and are we allowed to proceed?",
    ],
    inputs: ["Request for Architecture Work", "Architecture principles", "Business strategy and drivers"],
    activities: [
      "Identify stakeholders and their concerns",
      "Confirm business goals, drivers and constraints",
      "Sketch the baseline and target at a high level",
      "Assess business value, risk and readiness; get sign-off",
    ],
    outputs: [
      "Architecture Vision document",
      "Refined Statement of Architecture Work (approved)",
      "Stakeholder map and communications approach",
    ],
    stakeholders: ["Sponsor / exec", "Enterprise Architect", "Business owners", "Key domain leads"],
    artifacts: ["Architecture Vision", "Statement of Architecture Work", "Stakeholder Map", "Value Proposition / Business Case input"],
    mistakes: [
      "Jumping into detailed design before scope and buy-in exist",
      "A vision so vague it can't guide any real decision",
      "Ignoring stakeholders whose concerns will later block delivery",
    ],
    example:
      "For 'add enterprise SSO', Phase A frames the goal (win enterprise deals), names stakeholders (security, sales, support), sets scope (SAML + SCIM, not social login), and gets the sponsor's approval to invest.",
    shortcut: "This is the 'elevator pitch + scope + approval' phase — you're selling the change and getting permission, not building it.",
    interview:
      "Phase A produces the Architecture Vision: a crisp, stakeholder-aware picture of the change and its value, plus formal approval to spend effort on the detailed phases.",
  },
  {
    id: "phase-b",
    code: "B",
    name: "Phase B — Business Architecture",
    domain: "business",
    difficulty: "practitioner",
    purpose:
      "Describe how the business needs to work to reach the vision — its capabilities, value streams, processes, organisation and the business-level gaps.",
    questions: [
      "What capabilities and processes must exist to deliver the vision?",
      "How does work flow and where is value created?",
      "What changes in roles, org structure or operating model?",
      "What are the business-level gaps between today and the target?",
    ],
    inputs: ["Architecture Vision", "Architecture principles", "Baseline business information"],
    activities: [
      "Model baseline and target business capabilities and value streams",
      "Map processes, organisation units and roles",
      "Run business scenarios to surface requirements",
      "Perform gap analysis at the business layer",
    ],
    outputs: [
      "Target Business Architecture",
      "Capability map and value streams",
      "Business gap analysis and updated requirements",
    ],
    stakeholders: ["Business Architect", "Business unit leaders", "Process owners", "Enterprise Architect"],
    artifacts: ["Capability Map", "Value Stream map", "Business Process models", "Organisation/Functional model"],
    mistakes: [
      "Skipping straight to systems and treating business change as an afterthought",
      "Modelling the org chart instead of capabilities (what the business does vs who reports to whom)",
      "Boiling the ocean — modelling every process instead of the ones the change touches",
    ],
    example:
      "For an ERP rollout, Phase B maps capabilities like 'order-to-cash' and 'procure-to-pay', shows target standardised processes across plants, and exposes gaps like inconsistent master-data ownership.",
    shortcut: "Phase B is 'what the business does and how it must change' — capabilities and processes, before any system talk.",
    interview:
      "Phase B defines the target Business Architecture — capabilities, value streams and processes — and the business gaps. It anchors everything technical in an actual business need.",
  },
  {
    id: "phase-c",
    code: "C",
    name: "Phase C — Information Systems Architecture",
    domain: "application",
    difficulty: "practitioner",
    purpose:
      "Define the Data and Application architectures that support the business: what information exists and who owns it, and what applications manage that information.",
    questions: [
      "What data entities matter, and who owns and governs them?",
      "What applications create, read and update that data?",
      "How do applications integrate and where is data duplicated?",
      "What are the data and application gaps to the target?",
    ],
    inputs: ["Target Business Architecture", "Architecture principles", "Baseline data and application landscape"],
    activities: [
      "Model target Data Architecture: entities, ownership, flows, lifecycle",
      "Model target Application Architecture: components, services, integration",
      "Rationalise duplicate and overlapping applications",
      "Perform gap analysis for data and applications",
    ],
    outputs: [
      "Target Data Architecture and Application Architecture",
      "Application landscape and integration model",
      "Data and application gap analysis",
    ],
    stakeholders: ["Data Architect", "Application/Solution Architects", "System owners", "Integration lead"],
    artifacts: ["Data Entity model", "Data flow / lifecycle diagrams", "Application/Component model", "Integration & interface catalogue"],
    mistakes: [
      "Designing applications without first agreeing the data model and ownership",
      "Treating data as an application detail rather than a first-class architecture",
      "Point-to-point integration sprawl instead of clear interfaces",
    ],
    example:
      "Replacing a marketing platform, Phase C defines the 'Customer' and 'Consent' data entities and their owner, then the target apps (CDP + campaign tool) and clean interfaces that end the old point-to-point mess.",
    shortcut: "Phase C = 'data + apps'. Do data first (what information and who owns it), then applications (what manages it).",
    interview:
      "Phase C covers two linked architectures: Data (entities, ownership, flows) and Application (components and integration). Data leads, applications follow — both driven by the business architecture from Phase B.",
  },
  {
    id: "phase-d",
    code: "D",
    name: "Phase D — Technology Architecture",
    domain: "technology",
    difficulty: "practitioner",
    purpose:
      "Define the technology foundation — compute, storage, network, platforms and standards — that the applications and data need to run reliably and securely.",
    questions: [
      "What platforms and infrastructure must the applications run on?",
      "What technology standards and reference patterns apply?",
      "How do we meet non-functionals: performance, resilience, security, cost?",
      "What are the technology gaps to the target?",
    ],
    inputs: ["Target Application and Data Architectures", "Architecture principles", "Baseline technology landscape"],
    activities: [
      "Define target platforms, infrastructure and network",
      "Select technology standards and reference architectures",
      "Address non-functional requirements and constraints",
      "Perform technology gap analysis",
    ],
    outputs: [
      "Target Technology Architecture",
      "Technology standards and platform decisions",
      "Technology gap analysis",
    ],
    stakeholders: ["Infrastructure/Platform Architect", "Security Architect", "SRE / Operations", "Cloud lead"],
    artifacts: ["Technology Standards Catalogue", "Platform / Environments diagram", "Network & deployment model", "Non-functional requirements"],
    mistakes: [
      "Picking technology by hype rather than the requirements from earlier phases",
      "Ignoring non-functionals until late, then retrofitting resilience and security",
      "Letting every team choose its own stack, creating an unsupportable zoo",
    ],
    example:
      "For the cloud migration, Phase D defines the landing zone, standard compute (containers on Kubernetes), network segmentation, and the security baseline every workload must meet.",
    shortcut: "Phase D is 'what it runs on' — the platforms, infrastructure and standards beneath the apps and data.",
    interview:
      "Phase D defines the Technology Architecture: the platforms, infrastructure and standards that satisfy the applications' and data's non-functional needs, plus the gaps to reach that target.",
  },
  {
    id: "phase-e",
    code: "E",
    name: "Phase E — Opportunities & Solutions",
    domain: "requirements",
    difficulty: "practitioner",
    purpose:
      "Turn the gaps from B, C and D into a coherent set of work packages and candidate solutions, grouping them into deliverable increments and transition states.",
    questions: [
      "How do we group the gaps into buildable work packages?",
      "What are the transition (intermediate) architectures on the way to target?",
      "Build, buy or reuse for each capability?",
      "What delivers value first and what depends on what?",
    ],
    inputs: ["Gap analyses from Phases B/C/D", "Architecture principles", "Existing project/portfolio context"],
    activities: [
      "Consolidate gaps across domains into work packages",
      "Identify solution options (build/buy/reuse) and dependencies",
      "Define transition architectures and increments",
      "Assess value and risk to prioritise",
    ],
    outputs: [
      "Consolidated work packages",
      "Transition Architectures",
      "Implementation and Migration Strategy (draft)",
    ],
    stakeholders: ["Enterprise Architect", "Portfolio / delivery leads", "Solution Architects", "Sponsor"],
    artifacts: ["Work Package definitions", "Transition Architecture states", "Solution options / trade-off analysis"],
    mistakes: [
      "Treating the target as one big-bang delivery with no transition states",
      "Grouping work by system convenience instead of value and dependencies",
      "Deciding build-vs-buy without a real trade-off analysis",
    ],
    example:
      "The bank's gaps become work packages: 'stand up fraud-scoring service', 'expose card APIs', 'migrate issuing'. Phase E sequences them into transition states so the old and new run side by side safely.",
    shortcut: "Phase E is the bridge from 'what must change' (gaps) to 'chunks of work' — it invents the work packages and stepping-stone states.",
    interview:
      "Phase E converts gaps into work packages and transition architectures, and sets build/buy/reuse direction. It's where architecture starts becoming a delivery plan.",
  },
  {
    id: "phase-f",
    code: "F",
    name: "Phase F — Migration Planning",
    domain: "technology",
    difficulty: "practitioner",
    purpose:
      "Turn the work packages into a detailed, prioritised, resourced roadmap that the business agrees to fund and deliver.",
    questions: [
      "In what order do we deliver, and by when?",
      "What is each work package worth versus its cost and risk?",
      "How does this align with budgets and the project portfolio?",
      "Who commits to delivering each part?",
    ],
    inputs: ["Work packages and transition architectures", "Business value and risk assessments", "Portfolio and budget constraints"],
    activities: [
      "Prioritise work packages by value, cost and risk",
      "Produce the detailed Implementation & Migration Plan",
      "Confirm resourcing and funding with the business",
      "Finalise the Architecture Roadmap",
    ],
    outputs: [
      "Implementation & Migration Plan",
      "Finalised Architecture Roadmap",
      "Agreed, funded transition sequence",
    ],
    stakeholders: ["Enterprise Architect", "PMO / portfolio", "Finance", "Delivery owners"],
    artifacts: ["Architecture Roadmap", "Implementation & Migration Plan", "Cost/value prioritisation"],
    mistakes: [
      "A roadmap of dates with no dependency logic behind it",
      "Ignoring funding and resource reality, producing an unfundable plan",
      "Front-loading risky work with no early value to build confidence",
    ],
    example:
      "Phase F sequences the SSO work: SCIM provisioning first (unblocks enterprise onboarding), then MFA, then legacy user migration — each funded, owned and scheduled with clear dependencies.",
    shortcut: "Phase F is 'the funded, ordered plan' — E makes the chunks, F sequences and pays for them.",
    interview:
      "Phase F produces the detailed, prioritised and funded migration plan and the final roadmap. It aligns architecture with budgets and delivery so the plan is actually executable.",
  },
  {
    id: "phase-g",
    code: "G",
    name: "Phase G — Implementation Governance",
    domain: "governance",
    difficulty: "practitioner",
    purpose:
      "Stay involved during delivery to make sure what gets built matches the agreed architecture, granting exceptions deliberately and catching drift early.",
    questions: [
      "Is delivery conforming to the target architecture?",
      "Where do we need exceptions, and on what terms?",
      "Are non-functionals and standards actually being met?",
      "What decisions and trade-offs must be recorded?",
    ],
    inputs: ["Architecture Roadmap and plan", "Architecture contracts", "Delivery project outputs"],
    activities: [
      "Run architecture compliance reviews at checkpoints",
      "Issue and manage architecture contracts with delivery teams",
      "Approve or reject exceptions, recording decisions",
      "Guide teams to keep implementation aligned",
    ],
    outputs: [
      "Compliance assessments",
      "Signed architecture contracts",
      "Decision and exception log entries",
    ],
    stakeholders: ["Architecture board", "Enterprise/Solution Architects", "Delivery teams", "QA / security"],
    artifacts: ["Architecture Contract", "Compliance Review reports", "Decision / Exception Log"],
    mistakes: [
      "Architects disappearing after design, so delivery quietly drifts",
      "Governance that only says 'no' instead of enabling teams",
      "Granting exceptions with no expiry or pay-down plan",
    ],
    example:
      "During the ERP build, Phase G reviews confirm each plant configures the standard order-to-cash process; one plant gets a time-boxed exception for a local tax rule, logged with a removal date.",
    shortcut: "Phase G is 'make sure they build what we agreed' — architecture stays in the room during delivery.",
    interview:
      "Phase G is implementation governance: compliance reviews, architecture contracts and a decision log keep delivery aligned to the target and make exceptions explicit rather than accidental.",
  },
  {
    id: "phase-h",
    code: "H",
    name: "Phase H — Architecture Change Management",
    domain: "governance",
    difficulty: "advanced",
    purpose:
      "Keep the architecture relevant after go-live: monitor change, decide whether a new requirement is a tweak or triggers a new ADM cycle, and manage the target's evolution.",
    questions: [
      "What's changing — in technology, business or regulation — that affects us?",
      "Is this change a small update or does it need a new architecture cycle?",
      "Is the architecture still delivering its intended value?",
      "What should feed back into principles, standards and the repository?",
    ],
    inputs: ["Live architecture and operational feedback", "Change requests", "Technology and market signals"],
    activities: [
      "Monitor the architecture landscape and performance",
      "Triage change requests: incremental change vs new cycle",
      "Manage risk from drift and technical debt",
      "Update principles, standards and the repository",
    ],
    outputs: [
      "Change requests and dispositions",
      "Updated architecture and repository",
      "New Requests for Architecture Work when needed",
    ],
    stakeholders: ["Enterprise Architect", "Architecture board", "Operations / SRE", "Business owners"],
    artifacts: ["Change Request log", "Updated Architecture Definition", "Refreshed standards and principles"],
    mistakes: [
      "Letting the architecture rot because 'the project is done'",
      "Running a full ADM cycle for a trivial change (or vice versa)",
      "Never feeding lessons back into principles and standards",
    ],
    example:
      "A new privacy regulation lands; Phase H decides it's material, so it triggers a fresh ADM cycle for the data platform rather than being patched informally.",
    shortcut: "Phase H is 'keep it alive' — deciding when a change is a patch versus a reason to loop back to Phase A.",
    interview:
      "Phase H manages the architecture after delivery: it monitors change, distinguishes minor updates from triggers for a new ADM cycle, and keeps the target and standards current.",
  },
  {
    id: "requirements-management",
    code: "RM",
    name: "Requirements Management",
    domain: "requirements",
    difficulty: "practitioner",
    purpose:
      "The continuous process at the centre of the ADM: capture, store, prioritise and trace requirements as they flow into and out of every phase.",
    questions: [
      "What does each stakeholder actually require, and why?",
      "How do requirements change as we learn more in each phase?",
      "Can we trace every design decision back to a requirement?",
      "Which requirements are in, deferred, or out — and who agreed?",
    ],
    inputs: ["Requirements from every ADM phase", "Business scenarios", "Stakeholder concerns"],
    activities: [
      "Capture and document requirements continuously",
      "Prioritise and manage change to requirements",
      "Maintain traceability from requirement to design to delivery",
      "Feed requirements into and out of each phase",
    ],
    outputs: [
      "Requirements Repository",
      "Prioritised, traceable requirements",
      "Change records for requirements",
    ],
    stakeholders: ["Enterprise Architect", "Business analysts", "All phase stakeholders"],
    artifacts: ["Requirements Repository / catalogue", "Requirements Impact Assessment", "Traceability matrix"],
    mistakes: [
      "Treating requirements as a one-off gate instead of a living, central process",
      "No traceability, so nobody can say why a design choice exists",
      "Letting scope creep in unmanaged because changes aren't recorded",
    ],
    example:
      "As the SSO design evolves, a new requirement for audit logging appears in Phase C; Requirements Management captures it, prioritises it, and traces it through to a specific work package.",
    shortcut: "It sits in the middle of the ADM wheel for a reason: every phase reads from and writes to it. It's the hub, not a phase you 'finish'.",
    interview:
      "Requirements Management is the continuous engine at the centre of the ADM. Every phase feeds requirements in and takes them out, with traceability so design always ties back to a real need.",
  },
];
