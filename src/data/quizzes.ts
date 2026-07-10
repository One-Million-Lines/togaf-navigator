import type { Flashcard, Mcq, ScenarioQuestion, Explain60 } from "@/types";

export const FLASHCARDS: Flashcard[] = [
  {
    id: "fc-ea-purpose",
    front: "What is Enterprise Architecture in practical terms?",
    back:
      "It is a structured way to describe how the business, data, applications and technology fit together so leaders can change the organisation deliberately instead of project by project. In practice, it gives decision-makers a map, not just diagrams.",
    difficulty: "beginner",
    filters: ["beginner", "interview"],
    topic: "Core Concepts",
  },
  {
    id: "fc-adm-preliminary",
    front: "What is the goal of the Preliminary phase?",
    back:
      "Preliminary sets up the architecture capability before a delivery cycle starts. It defines principles, governance, scope, roles, and how TOGAF will be tailored for the organisation.",
    difficulty: "practitioner",
    filters: ["practitioner", "real-work"],
    topic: "ADM",
  },
  {
    id: "fc-phase-a",
    front: "What does Phase A produce that gets stakeholders aligned?",
    back:
      "Phase A shapes the Architecture Vision: the scope, business drivers, stakeholders, constraints, and the high-level value story for the change. Its job is to get agreement to continue, not to detail the full design.",
    difficulty: "beginner",
    filters: ["beginner", "interview"],
    topic: "ADM",
  },
  {
    id: "fc-bdat",
    front: "What does BDAT stand for and why does it matter?",
    back:
      "BDAT stands for Business, Data, Application, and Technology architecture. It matters because a sound architecture change has to connect business intent to information, systems, and platforms rather than optimizing only one layer.",
    difficulty: "beginner",
    filters: ["beginner", "interview"],
    topic: "BDAT",
  },
  {
    id: "fc-phase-b",
    front: "What is Phase B mainly concerned with?",
    back:
      "Phase B defines the Baseline and Target Business Architecture. It focuses on capabilities, value streams, organisation, processes, and where the business needs to change before jumping into systems or platforms.",
    difficulty: "beginner",
    filters: ["beginner", "practitioner"],
    topic: "ADM",
  },
  {
    id: "fc-phase-c",
    front: "Why is Phase C often split into two views?",
    back:
      "Phase C covers Data Architecture and Application Architecture, which are closely related but answer different questions. One defines information structures and ownership; the other defines application services, interactions, and system responsibilities.",
    difficulty: "practitioner",
    filters: ["practitioner", "real-work"],
    topic: "ADM",
  },
  {
    id: "fc-phase-d",
    front: "What is the point of Phase D?",
    back:
      "Phase D turns the target direction into a Technology Architecture: platforms, infrastructure, integration foundations, and technical standards. It ensures the technology landscape can actually support the business and application intent.",
    difficulty: "beginner",
    filters: ["beginner", "interview"],
    topic: "ADM",
  },
  {
    id: "fc-requirements-mgmt",
    front: "What sits at the center of the ADM cycle?",
    back:
      "Requirements Management sits at the center because requirements are discovered, refined, and validated throughout every phase. It is not a one-time document; it is the thread that keeps architecture work tied to real needs.",
    difficulty: "beginner",
    filters: ["beginner", "interview"],
    topic: "ADM",
  },
  {
    id: "fc-baseline-target",
    front: "Baseline architecture vs target architecture: what is the difference?",
    back:
      "Baseline describes the current state; target describes the desired future state. The useful insight comes from comparing them so you can see exactly what must change, retire, keep, or introduce.",
    difficulty: "beginner",
    filters: ["beginner", "interview"],
    topic: "Core Concepts",
  },
  {
    id: "fc-gap-analysis",
    front: "What does gap analysis actually do?",
    back:
      "Gap analysis compares baseline and target to identify missing capabilities, missing building blocks, redundancies, and transition work. It turns a vision into a specific list of change items.",
    difficulty: "practitioner",
    filters: ["practitioner", "interview", "real-work"],
    topic: "Core Concepts",
  },
  {
    id: "fc-phase-e-roadmap",
    front: "What happens in Phase E and how is it linked to a roadmap?",
    back:
      "Phase E identifies candidate solutions, major work packages, and possible transition architectures. It is where architects start shaping the change journey that later becomes a formal roadmap and migration plan.",
    difficulty: "practitioner",
    filters: ["practitioner", "real-work"],
    topic: "ADM",
  },
  {
    id: "fc-phase-f",
    front: "What is the role of Phase F?",
    back:
      "Phase F turns architectural intent into a sequenced implementation and migration plan. It prioritizes work packages, groups them into increments, and makes the transformation executable within budget and timing constraints.",
    difficulty: "practitioner",
    filters: ["practitioner", "real-work"],
    topic: "ADM",
  },
  {
    id: "fc-phase-g",
    front: "What is Phase G really governing?",
    back:
      "Phase G governs implementation so delivery teams stay aligned with the approved architecture. It checks conformance, handles justified deviations, and keeps architecture from becoming shelfware.",
    difficulty: "practitioner",
    filters: ["practitioner", "real-work", "interview"],
    topic: "Governance",
  },
  {
    id: "fc-phase-h",
    front: "Why does Phase H matter after delivery starts?",
    back:
      "Phase H manages architectural change once reality starts moving again. It monitors whether the architecture is still fit, whether new drivers have appeared, and whether a new ADM cycle should be launched.",
    difficulty: "advanced",
    filters: ["practitioner", "real-work"],
    topic: "ADM",
  },
  {
    id: "fc-abb-sbb",
    front: "ABB vs SBB: what is the practical distinction?",
    back:
      "An Architecture Building Block defines the capability or function the architecture needs, in a solution-neutral way. A Solution Building Block is the concrete implementation choice that realizes it, such as a product, service, component, or configured platform.",
    difficulty: "practitioner",
    filters: ["practitioner", "interview"],
    topic: "Core Concepts",
  },
  {
    id: "fc-viewpoint-view",
    front: "What is the difference between a viewpoint and a view?",
    back:
      "A viewpoint is the template or rule set for addressing a certain stakeholder concern. A view is the actual architecture representation built using that viewpoint for a specific case.",
    difficulty: "practitioner",
    filters: ["practitioner", "interview"],
    topic: "Core Concepts",
  },
  {
    id: "fc-architecture-repository",
    front: "What belongs in the Architecture Repository?",
    back:
      "It stores reusable standards, reference models, approved patterns, architectural descriptions, and governance records. A good repository helps teams reuse decisions instead of rediscovering them.",
    difficulty: "practitioner",
    filters: ["practitioner", "real-work"],
    topic: "Governance",
  },
  {
    id: "fc-principles",
    front: "What makes an architecture principle useful?",
    back:
      "A useful principle is durable, actionable, and tied to rationale and implications. It should help settle real trade-offs such as integration style, data ownership, or reuse expectations.",
    difficulty: "beginner",
    filters: ["beginner", "real-work", "interview"],
    topic: "Governance",
  },
  {
    id: "fc-board-governance",
    front: "What does an architecture board actually do?",
    back:
      "It provides oversight for major architecture decisions, reviews compliance, approves exceptions, and escalates cross-domain trade-offs. The board is most valuable when it improves decision quality without blocking delivery for low-risk changes.",
    difficulty: "advanced",
    filters: ["practitioner", "real-work", "interview"],
    topic: "Governance",
  },
  {
    id: "fc-deliverable-artifact-concerns",
    front: "How do deliverables, artifacts, and stakeholder concerns connect?",
    back:
      "Stakeholder concerns drive what information must be shown. Artifacts are the specific catalogs, matrices, or diagrams created to express that information, and deliverables are the packaged outputs formally reviewed or handed over.",
    difficulty: "advanced",
    filters: ["practitioner", "interview", "real-work"],
    topic: "Core Concepts",
  },
];

export const MCQS: Mcq[] = [
  {
    id: "mcq-phase-b-target-business",
    question: "Which ADM phase first defines the Target Business Architecture in detail?",
    options: [
      "Phase A — Architecture Vision",
      "Phase B — Business Architecture",
      "Phase D — Technology Architecture",
      "Phase F — Migration Planning",
    ],
    answer: 1,
    explanation:
      "Phase A frames the vision and scope, but Phase B is where the Baseline and Target Business Architecture are described in a structured way.",
    difficulty: "beginner",
    filters: ["beginner", "interview"],
    topic: "ADM",
  },
  {
    id: "mcq-phase-e-purpose",
    question: "What is the main purpose of Phase E — Opportunities and Solutions?",
    options: [
      "Approve implementation contracts with suppliers",
      "Capture new change requests after go-live",
      "Identify major work packages and possible transition architectures",
      "Create the first draft of architecture principles",
    ],
    answer: 2,
    explanation:
      "Phase E looks across the target architectures and shapes practical solution groupings, work packages, and transition states that can move the enterprise forward.",
    difficulty: "practitioner",
    filters: ["practitioner", "interview", "real-work"],
    topic: "ADM",
  },
  {
    id: "mcq-adm-center",
    question: "What sits at the center of the ADM cycle?",
    options: [
      "Architecture Board",
      "Business Architecture",
      "Migration Planning",
      "Requirements Management",
    ],
    answer: 3,
    explanation:
      "Requirements Management sits in the middle because requirements are continually identified, tested, and updated throughout the whole ADM cycle.",
    difficulty: "beginner",
    filters: ["beginner", "interview"],
    topic: "ADM",
  },
  {
    id: "mcq-preliminary-outcome",
    question: "Which outcome best fits the Preliminary phase?",
    options: [
      "A tailored architecture capability with principles and governance in place",
      "A detailed implementation schedule for all projects",
      "A completed target application portfolio",
      "A post-implementation compliance report",
    ],
    answer: 0,
    explanation:
      "Preliminary is about preparing the architecture function itself: tailoring the method, establishing principles, roles, governance, and repository foundations.",
    difficulty: "practitioner",
    filters: ["practitioner", "interview"],
    topic: "Governance",
  },
  {
    id: "mcq-baseline-vs-target",
    question: "Which statement best describes baseline and target architecture?",
    options: [
      "Baseline is the approved budget and target is the approved roadmap",
      "Baseline is the current state and target is the desired future state",
      "Baseline is the business view and target is the technology view",
      "Baseline is mandatory and target is optional",
    ],
    answer: 1,
    explanation:
      "The baseline captures where the enterprise is now; the target captures where it intends to be. The comparison between the two drives gap analysis and planning.",
    difficulty: "beginner",
    filters: ["beginner", "interview"],
    topic: "Core Concepts",
  },
  {
    id: "mcq-abb-sbb",
    question: "Which option correctly contrasts an ABB with an SBB?",
    options: [
      "An ABB is always a vendor product; an SBB is always a business capability",
      "An ABB is used only in Phase B; an SBB is used only in Phase D",
      "An ABB expresses needed capability logically; an SBB expresses a concrete implementation choice",
      "An ABB is for governance; an SBB is for requirements capture",
    ],
    answer: 2,
    explanation:
      "ABBs describe what the architecture needs in a solution-neutral way. SBBs describe how that need is realized in actual components, services, or products.",
    difficulty: "practitioner",
    filters: ["practitioner", "interview"],
    topic: "Core Concepts",
  },
  {
    id: "mcq-view-vs-viewpoint",
    question: "Which statement about views and viewpoints is correct?",
    options: [
      "A viewpoint defines how to construct a view for certain concerns",
      "A view is the stakeholder and a viewpoint is the diagram they prefer",
      "A viewpoint is always a matrix and a view is always a diagram",
      "A view replaces the need for stakeholder analysis",
    ],
    answer: 0,
    explanation:
      "A viewpoint is the pattern or convention for addressing specific concerns; the view is the actual representation produced from it.",
    difficulty: "practitioner",
    filters: ["practitioner", "interview"],
    topic: "Core Concepts",
  },
  {
    id: "mcq-repository-purpose",
    question: "Why is the Architecture Repository important in day-to-day architecture work?",
    options: [
      "It replaces the need for architecture governance",
      "It stores only project budgets and delivery plans",
      "It is used only after Phase H is complete",
      "It keeps reusable assets, standards, and architecture knowledge accessible",
    ],
    answer: 3,
    explanation:
      "The repository is valuable because it lets teams reuse patterns, standards, and approved decisions instead of recreating them from scratch.",
    difficulty: "practitioner",
    filters: ["practitioner", "real-work"],
    topic: "Governance",
  },
  {
    id: "mcq-phase-g-focus",
    question: "What is the main focus of Phase G — Implementation Governance?",
    options: [
      "Defining the initial business case",
      "Ensuring implementation stays aligned with the approved architecture",
      "Creating the first baseline data model",
      "Selecting the enterprise architecture framework",
    ],
    answer: 1,
    explanation:
      "Phase G is where architecture meets delivery discipline: compliance reviews, exception handling, and governance over implementation decisions.",
    difficulty: "practitioner",
    filters: ["practitioner", "interview", "real-work"],
    topic: "Governance",
  },
  {
    id: "mcq-deliverable-vs-artifact",
    question: "How should you distinguish a deliverable from an artifact in TOGAF terms?",
    options: [
      "A deliverable is informal; an artifact is always contractually binding",
      "A deliverable exists only in Phase A; artifacts exist in all other phases",
      "A deliverable is a packaged output for review or handover; an artifact is a specific architecture work product inside it",
      "A deliverable is for business architecture; an artifact is for technology architecture",
    ],
    answer: 2,
    explanation:
      "Artifacts are the building pieces such as catalogs, matrices, and diagrams. Deliverables package relevant artifacts into outputs that are reviewed, approved, or handed over.",
    difficulty: "advanced",
    filters: ["practitioner", "interview"],
    topic: "Core Concepts",
  },
  {
    id: "mcq-stakeholder-concerns",
    question: "What is the practical use of stakeholder concerns during architecture work?",
    options: [
      "They replace requirements once Phase A is complete",
      "They help determine what the architecture must address and which views to produce",
      "They are used only to rank technology products",
      "They are recorded only for governance audits",
    ],
    answer: 1,
    explanation:
      "Concerns help architects decide what information matters to whom, which directly shapes requirements, viewpoints, and the architecture outputs created.",
    difficulty: "practitioner",
    filters: ["practitioner", "interview", "real-work"],
    topic: "Core Concepts",
  },
  {
    id: "mcq-phase-h",
    question: "Which statement best captures Phase H — Architecture Change Management?",
    options: [
      "It monitors change drivers and determines when architecture needs to be updated or restarted",
      "It finalizes the first target technology stack",
      "It documents only lessons learned from the Preliminary phase",
      "It is where the Architecture Vision is first approved",
    ],
    answer: 0,
    explanation:
      "Phase H keeps architecture alive after implementation by handling new drivers, assessing impact, and deciding whether another ADM cycle is needed.",
    difficulty: "advanced",
    filters: ["practitioner", "interview", "real-work"],
    topic: "ADM",
  },
];

export const SCENARIO_QUESTIONS: ScenarioQuestion[] = [
  {
    id: "sq-skip-phase-b",
    prompt: "Your CTO wants to skip Phase B and jump straight to technology choices because the delivery deadline is tight. What do you do and why?",
    guidance:
      "A strong answer explains that skipping Business Architecture increases the risk of solving the wrong problem quickly. It should show how you would keep momentum by running a lightweight Phase B focused on capabilities, business outcomes, and key stakeholder concerns rather than creating heavy documentation. Mention that technology decisions are safer when traceable to business drivers and target operating changes. A strong candidate balances pragmatism with governance instead of saying a rigid no.",
    difficulty: "practitioner",
    filters: ["interview", "real-work"],
    topic: "ADM",
  },
  {
    id: "sq-fragmented-crm",
    prompt: "A company has three customer platforms with overlapping data and inconsistent ownership. You are asked to propose an architecture response using TOGAF thinking. How would you structure your approach?",
    guidance:
      "A strong answer covers baseline assessment first: business processes, customer journeys, data entities, application responsibilities, and integration pain points. It should connect BDAT domains by showing that data ownership, process design, application boundaries, and enabling technology all need alignment. Good answers mention gap analysis, candidate transition architectures, and a roadmap that reduces risk rather than forcing a big-bang replacement. Governance and stakeholder buy-in should appear, especially around data ownership and phased migration.",
    difficulty: "advanced",
    filters: ["interview", "real-work"],
    topic: "BDAT",
  },
  {
    id: "sq-architecture-board-exception",
    prompt: "A product team wants an exception to the standard integration pattern because they claim their deadline is unique. How would you handle it as part of architecture governance?",
    guidance:
      "A strong answer shows you would evaluate the request against principles, constraints, risk, and long-term impact rather than relying on opinion. It should mention documenting the rationale, understanding whether the exception is temporary or strategic, and taking the decision through the appropriate governance path such as an architecture board review. Good answers avoid being purely bureaucratic: they consider delivery pressure while protecting enterprise coherence. Mentioning follow-up conditions, expiry dates, or remediation plans strengthens the response.",
    difficulty: "advanced",
    filters: ["interview", "real-work"],
    topic: "Governance",
  },
  {
    id: "sq-weak-requirements",
    prompt: "Midway through the ADM cycle, stakeholders keep changing what success means. How do you use Requirements Management to keep the architecture effort under control?",
    guidance:
      "A strong answer explains that requirements are managed continuously, not frozen once. It should cover capturing changes formally, tracing them to stakeholders and concerns, checking their impact on scope and architecture decisions, and feeding approved changes back into the relevant ADM phases. Good answers also mention distinguishing real business change from noise and escalating major trade-offs early. The best responses show calm control, not frustration with changing requirements.",
    difficulty: "practitioner",
    filters: ["interview", "real-work"],
    topic: "ADM",
  },
  {
    id: "sq-roadmap-prioritization",
    prompt: "You have identified ten architecture gaps, but funding only exists for three initiatives this year. How would you decide what goes onto the roadmap first?",
    guidance:
      "A strong answer discusses prioritization using business value, risk reduction, dependencies, readiness, and strategic fit. It should connect Phase E and Phase F by showing how gaps become work packages and then a sequenced migration plan. Good answers mention transition architectures, quick wins, and avoiding choices that lock the enterprise into a dead end. Stakeholder alignment and transparent trade-off reasoning are important parts of a mature answer.",
    difficulty: "advanced",
    filters: ["interview", "real-work"],
    topic: "Core Concepts",
  },
  {
    id: "sq-viewpoints-for-execs",
    prompt: "Senior executives say architecture materials are too technical and not useful. How would you respond using the concept of stakeholders, concerns, viewpoints, and views?",
    guidance:
      "A strong answer says the problem is not that architecture is unnecessary, but that the outputs are mismatched to the audience. It should explain how executive concerns such as investment choices, risk, operating model impact, and delivery sequencing require different viewpoints from those used by engineers. Good answers mention tailoring views so they answer decisions, not just describe systems. The best responses show that stakeholder analysis drives architecture communication quality.",
    difficulty: "practitioner",
    filters: ["interview", "real-work"],
    topic: "Core Concepts",
  },
];

export const EXPLAIN60: Explain60[] = [
  {
    id: "explain-togaf",
    term: "TOGAF",
    answer:
      "TOGAF is an enterprise architecture framework: basically a structured way to plan and govern change across the business, data, applications, and technology landscape. What makes it useful is not a single diagram set, but the method behind it, especially the ADM cycle. In practice, teams tailor TOGAF to fit their organization rather than using it as a rigid script. I usually describe it as a decision framework that helps large organizations change coherently instead of through disconnected projects.",
    filters: ["beginner", "interview"],
  },
  {
    id: "explain-adm",
    term: "ADM",
    answer:
      "The ADM is the core method inside TOGAF. It takes you from setting up the architecture capability, through vision, business, data, application, and technology design, then into opportunities, roadmap planning, governance, and change management. The important point is that it is iterative and requirements sit at the center, so you refine as you learn. I think of it as the operating system for architecture work.",
    filters: ["beginner", "interview"],
  },
  {
    id: "explain-ea",
    term: "Enterprise Architecture",
    answer:
      "Enterprise Architecture is the discipline of describing how an organization works and how it should change. It connects strategy to execution by showing the relationships between business capabilities, information, applications, and technology. Done well, it improves decision quality, reduces accidental complexity, and makes transformation roadmaps more defensible. It is less about drawing pictures and more about enabling better change decisions.",
    filters: ["beginner", "interview", "real-work"],
  },
  {
    id: "explain-bdat",
    term: "BDAT",
    answer:
      "BDAT stands for Business, Data, Application, and Technology architecture. It is a helpful way to remember that enterprise change has multiple connected layers: what the business needs to do, what information it depends on, which systems support it, and what technical platforms enable those systems. A common mistake is to optimize only the technology layer and ignore the others. BDAT keeps the architecture conversation end to end.",
    filters: ["beginner", "interview"],
  },
  {
    id: "explain-gap-analysis",
    term: "Gap Analysis",
    answer:
      "Gap analysis compares the baseline architecture with the target architecture to identify what is missing, what should change, and what can be retired. It turns a high-level future vision into a concrete change backlog. In practice, this is where architects start making transformation actionable because gaps can be grouped into work packages and roadmap items. It is one of the bridges between architecture description and delivery planning.",
    filters: ["practitioner", "interview", "real-work"],
  },
  {
    id: "explain-governance",
    term: "Architecture Governance",
    answer:
      "Architecture governance is how an organization makes sure important change decisions stay aligned with agreed principles and target architecture. That includes review forums, decision rights, compliance checks, and a managed way to handle exceptions. Good governance is not just policing; it helps teams make faster, better decisions with clearer guardrails. If governance becomes only paperwork, it usually means the process is too detached from delivery reality.",
    filters: ["practitioner", "interview", "real-work"],
  },
  {
    id: "explain-building-blocks",
    term: "Building Blocks",
    answer:
      "In TOGAF, building blocks are reusable pieces of architecture thinking and implementation. Architecture Building Blocks describe needed capability in a logical, solution-neutral way, while Solution Building Blocks describe how that capability is actually realized. This distinction is useful because it separates design intent from product choice too early. It also makes reuse easier across different solutions and transition states.",
    filters: ["practitioner", "interview"],
  },
  {
    id: "explain-repository",
    term: "Architecture Repository",
    answer:
      "The Architecture Repository is the organized home for architecture assets such as standards, reference models, approved patterns, current-state descriptions, and governance records. Its value is practical: architects and delivery teams can reuse trusted material instead of reinventing it for every initiative. A repository should be curated and easy to navigate, not just a folder full of old documents. When it works well, it becomes shared memory for the architecture function.",
    filters: ["practitioner", "interview", "real-work"],
  },
];
