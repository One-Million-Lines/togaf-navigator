import type { MemoryAid } from "@/types";

export const MEMORY_AIDS: MemoryAid[] = [
  {
    id: "bdat-one-line",
    title: "BDAT in one line",
    domain: "business",
    mnemonic:
      "Business decides, Data informs, Applications enable, Technology supports.",
    expansion: [
      {
        key: "B",
        meaning:
          "Business sets the purpose: strategy, capabilities, value, priorities, and the reason the change exists.",
      },
      {
        key: "D",
        meaning:
          "Data tells you what is true: definitions, ownership, quality, flows, and the facts decisions depend on.",
      },
      {
        key: "A",
        meaning:
          "Applications turn intent into usable services and processes that people and systems can actually work with.",
      },
      {
        key: "T",
        meaning:
          "Technology carries the load underneath: platforms, networks, hosting, security controls, and runtime reliability.",
      },
    ],
    why:
      "Use this when conversations jump too quickly into tools. It resets the order: start with business intent, test it with data, enable it with applications, then choose the technology that supports the whole picture.",
  },
  {
    id: "adm-five-verbs",
    title: "ADM as five verbs",
    domain: "governance",
    mnemonic: "Understand, design, plan, govern, adapt.",
    expansion: [
      {
        key: "Understand",
        meaning:
          "Preliminary and Phase A: understand the context, stakeholders, constraints, and why the work matters.",
      },
      {
        key: "Design",
        meaning:
          "Phases B, C, and D: design the business, information systems, and technology target states.",
      },
      {
        key: "Plan",
        meaning:
          "Phases E and F: turn the target into opportunities, work packages, sequencing, and migration choices.",
      },
      {
        key: "Govern",
        meaning:
          "Phase G: keep delivery aligned with the approved decisions instead of letting shortcuts redefine the architecture by accident.",
      },
      {
        key: "Adapt",
        meaning:
          "Phase H and the requirements flow: respond when reality changes, learn, and refresh the architecture rather than defending stale plans.",
      },
    ],
    why:
      "People often memorize ADM as a list of letters and forget the point of the cycle. These five verbs compress the method into actions you can explain in a meeting without sounding like you are reciting a framework manual.",
  },
  {
    id: "baseline-vs-target",
    title: "Baseline vs target",
    domain: "requirements",
    mnemonic: "Where we are vs where we need to be.",
    expansion: [
      {
        key: "Baseline",
        meaning:
          "The current reality: today's processes, systems, data problems, constraints, and operating habits.",
      },
      {
        key: "Target",
        meaning:
          "The future state you are aiming for: the intended capabilities, structure, controls, and outcomes.",
      },
      {
        key: "Gap",
        meaning:
          "The distance between the two: what is missing, duplicated, weak, too slow, too risky, or no longer fit.",
      },
    ],
    why:
      "Use this whenever architecture discussion becomes abstract. It forces a practical check: describe today clearly, describe tomorrow clearly, then make the change gap explicit instead of assuming everyone sees the same problem.",
  },
  {
    id: "gap-what-must-change",
    title: "Gap means change",
    domain: "requirements",
    mnemonic: "Gap = what must change.",
    expansion: [
      {
        key: "Missing",
        meaning:
          "Something the target needs does not exist yet, such as a capability, interface, policy, or data owner.",
      },
      {
        key: "Misaligned",
        meaning:
          "Something exists, but it works against the target because the design, process, or ownership is wrong.",
      },
      {
        key: "Migrate",
        meaning:
          "Something valuable exists today and must be moved, refactored, or transitioned without breaking the business.",
      },
    ],
    why:
      "This is useful when stakeholders say 'we have a gap' but cannot act on it. The phrase translates gap analysis into execution language by asking what must be created, corrected, or moved for the target to become real.",
  },
  {
    id: "roadmap-when-and-order",
    title: "Roadmap is timing plus sequence",
    domain: "technology",
    mnemonic: "Roadmap = when and in what order.",
    expansion: [
      {
        key: "When",
        meaning:
          "The timing dimension: now, next, later, and the dependencies that make those windows realistic.",
      },
      {
        key: "Order",
        meaning:
          "The sequence dimension: what must happen first so later work is possible, cheaper, or less risky.",
      },
      {
        key: "Why this order",
        meaning:
          "The rationale dimension: risk reduction, business value, platform readiness, funding, or operational constraints.",
      },
    ],
    why:
      "Architects often produce target states that look sensible but feel impossible. This memory aid reminds you that a roadmap is not a wish list; it is a deliberate sequence that explains timing and dependency logic.",
  },
  {
    id: "governance-no-drift",
    title: "Governance prevents drift",
    domain: "governance",
    mnemonic:
      "Governance = make sure delivery doesn't drift from the decisions.",
    expansion: [
      {
        key: "Decision",
        meaning:
          "Agree the architecture choices clearly enough that teams know what they are expected to preserve.",
      },
      {
        key: "Check",
        meaning:
          "Review designs and delivery regularly so hidden deviations surface early, while they are still cheap to correct.",
      },
      {
        key: "Correct",
        meaning:
          "If reality diverges for good reason, update the decision consciously; if not, steer delivery back before drift becomes permanent.",
      },
    ],
    why:
      "Use this when governance gets dismissed as bureaucracy. The phrase makes its value concrete: governance is how you stop urgent delivery pressure from quietly rewriting the architecture one exception at a time.",
  },
  {
    id: "architecture-is-decisions",
    title: "Architecture is structured decisions",
    domain: "governance",
    mnemonic:
      "Architecture is not diagrams; it is structured decision-making.",
    expansion: [
      {
        key: "Choices",
        meaning:
          "Architecture exists where real trade-offs are made: standardize or diversify, centralize or federate, buy or build.",
      },
      {
        key: "Rationale",
        meaning:
          "The decision matters because the reason is visible, testable, and reusable by future teams.",
      },
      {
        key: "Traceability",
        meaning:
          "Good architecture lets people see which decision shaped which process, system, cost, or risk outcome.",
      },
    ],
    why:
      "This helps when teams confuse architecture with drawing tools. Diagrams are useful only if they clarify a decision, a dependency, or a constraint; otherwise they are scenery, not architecture.",
  },
  {
    id: "adm-phase-letters",
    title: "ADM phase letters sentence",
    domain: "application",
    mnemonic:
      "Prepare A Business City; Data Engines Fuel Governed Harmony.",
    expansion: [
      {
        key: "P-A",
        meaning:
          "Preliminary, then Architecture Vision: prepare the practice and frame the change.",
      },
      {
        key: "B-C-D",
        meaning:
          "Business, Information Systems, Technology: design the target from business down through systems and infrastructure.",
      },
      {
        key: "E-F",
        meaning:
          "Opportunities and Solutions, then Migration Planning: package the work and decide the sequence.",
      },
      {
        key: "G-H",
        meaning:
          "Implementation Governance, then Architecture Change Management: keep delivery aligned and adjust when the world changes.",
      },
    ],
    why:
      "The sentence is intentionally visual and slightly odd, which makes it easier to remember under pressure. Use it when you need to recall the full ADM order quickly, then unpack each letter into its purpose instead of memorizing isolated phase names.",
  },
];
