import type { Technique } from "@/types";

export const TECHNIQUES: Technique[] = [
  {
    id: "stakeholder-management",
    name: "Stakeholder management",
    domain: "business",
    difficulty: "beginner",
    whenToUse:
      "Use this when the architecture touches multiple teams with different success measures, budgets or risk concerns. It is especially useful at the start of an ADM cycle or before a contentious design decision.",
    howToUse: [
      "List every stakeholder group that can approve, block, fund, operate or be disrupted by the change.",
      "Map each stakeholder to concerns, decision rights, preferred evidence and likely resistance.",
      "Separate executive outcomes from working-level needs so strategy slides do not replace delivery detail.",
      "Set a communication cadence for each group, such as weekly design reviews for engineers and monthly decision checkpoints for executives.",
      "Track open concerns in an issue log and close the loop visibly after each workshop or review.",
    ],
    example:
      "A manufacturer replacing Oracle EBS with SAP S/4HANA had finance pushing for standard processes, plant managers asking for local exceptions and the CISO insisting on tighter segregation of duties. The lead architect created a stakeholder map that linked each group to decisions on process fit, data ownership and identity controls, which stopped meetings from drifting into unowned objections.",
    output:
      "A stakeholder map with concerns, influence, engagement approach, decision owners and a live communications plan.",
    mistake:
      "Treating all stakeholders as equal audiences and sending the same message to the CFO, integration team and service desk.",
  },
  {
    id: "architecture-principles",
    name: "Architecture principles",
    domain: "governance",
    difficulty: "practitioner",
    whenToUse:
      "Use this when teams need repeatable decision rules before solution designs branch in different directions. Principles are most valuable when a program spans many products, vendors or delivery teams.",
    howToUse: [
      "Define a short set of principles that express a decision rule, not a slogan.",
      "Write the rationale and the practical implication so teams know what changes in design and funding decisions.",
      "Test each principle against a real upcoming choice such as buy-versus-build, cloud pattern selection or integration style.",
      "Remove overlaps and contradictions until the set can be applied quickly in governance forums.",
      "Publish the principles where delivery teams work and reference them in review templates and exception requests.",
    ],
    example:
      "A SaaS company standardizing on Okta SSO, Stripe billing and a Snowflake data platform adopted principles such as \"systems expose APIs before direct database access\" and \"customer identity is mastered once.\" When a product team proposed a point-to-point export from Salesforce into a support tool, the principles gave reviewers a clear basis to redirect the design toward event-driven integration.",
    output:
      "An agreed architecture principles set with rationale, implications and an exception path.",
    mistake:
      "Writing vague principles like \"be scalable\" that sound sensible but do not help choose between two concrete options.",
  },
  {
    id: "business-scenarios",
    name: "Business scenarios",
    domain: "business",
    difficulty: "practitioner",
    whenToUse:
      "Use this when stakeholders agree that change is needed but talk past each other about what success looks like. It works well for turning abstract strategy into testable architecture requirements.",
    howToUse: [
      "Describe the business trigger in operational terms, including who is affected and what is failing today.",
      "Name the actors, business processes, systems, information and external events involved in the scenario.",
      "Walk through the end-to-end sequence from trigger to outcome and note pain points, delays and controls.",
      "Extract measurable requirements such as cycle time, accuracy, resilience or auditability from the scenario.",
      "Validate the scenario with business and technical stakeholders until they recognize it as real work, not a slideware story.",
    ],
    example:
      "An insurer used a business scenario for broker onboarding across Salesforce, Guidewire and DocuSign. By tracing how a regional sales manager submitted a broker request, how compliance checked licensing and how operations provisioned access, the team exposed that the real problem was not forms but a three-day delay between approval and policy-system enablement.",
    output:
      "A structured business scenario that links business context to explicit architecture requirements and constraints.",
    mistake:
      "Keeping the scenario too generic, so it reads like a mission statement instead of a concrete operating situation.",
  },
  {
    id: "gap-analysis",
    name: "Gap analysis",
    domain: "requirements",
    difficulty: "beginner",
    whenToUse:
      "Use this after the baseline and target states are clear enough to compare. It is the fastest way to turn architecture ambition into a list of missing capabilities, controls and transition needs.",
    howToUse: [
      "Define the comparison scope, such as processes, applications, interfaces, data objects, platforms or skills.",
      "List what exists today and what must exist in the target, using the same level of detail on both sides.",
      "Mark each item as retain, change, create or retire so the portfolio impact becomes explicit.",
      "Identify dependencies and hidden work, including migration tooling, training, data remediation and contract changes.",
      "Convert each meaningful gap into requirement statements or work packages with an owner.",
    ],
    example:
      "A retail bank moving reporting from legacy Oracle marts to a Snowflake data platform compared current feeds, data-quality controls and regulatory report outputs. The analysis showed the real gaps were not storage features but lineage metadata, reconciliations with SAP S/4HANA and a missing control for privileged access to analyst workspaces.",
    output:
      "A gap matrix that shows baseline items, target items, disposition, dependency notes and resulting requirements.",
    mistake:
      "Comparing diagrams at different levels of abstraction, which produces false gaps and hides real ones.",
  },
  {
    id: "migration-planning",
    name: "Migration planning",
    domain: "technology",
    difficulty: "advanced",
    whenToUse:
      "Use this when the target architecture is sound but business value depends on the order of change. It is critical when legacy platforms, cutover windows or regulatory dates limit how fast you can move.",
    howToUse: [
      "Break the target into transition states that can operate safely and deliver value on their own.",
      "Sequence work by dependency, risk reduction, business priority and operational readiness rather than by org chart.",
      "Define cutover patterns for each domain, such as dual run, pilot tenant, region-first rollout or data backfill.",
      "Reserve explicit work for environment setup, observability, rollback, training and service-management handover.",
      "Align the roadmap with external constraints such as vendor contract exits, fiscal cycles and certification windows.",
      "Review the plan with delivery leads and operations teams until each wave is executable, not just desirable.",
    ],
    example:
      "A payments company replacing a card-issuing platform planned migration by BIN range, card product and scheme certification slot instead of by microservice team. That approach let it move virtual cards first, prove dual-run authorization stability, then retire the mainframe settlement interfaces in later waves.",
    output:
      "A migration roadmap with transition architectures, wave sequencing, dependencies, cutover approach and rollback points.",
    mistake:
      "Planning only the target-state build and assuming the move there will happen naturally during delivery.",
  },
  {
    id: "risk-management",
    name: "Risk management",
    domain: "governance",
    difficulty: "practitioner",
    whenToUse:
      "Use this whenever the architecture introduces uncertainty around security, delivery, operations, compliance or business adoption. It matters most when a decision is irreversible or expensive to unwind.",
    howToUse: [
      "Identify risks by category, including commercial, technical, operational, security, regulatory and change-adoption risks.",
      "Write each risk as a cause-and-effect statement so the exposure is clear and actionable.",
      "Score likelihood and impact using criteria the program already uses for investment and control decisions.",
      "Define mitigation, contingency and ownership for the top risks rather than filling a register with passive observations.",
      "Review risks at each architecture checkpoint and update them when design assumptions or delivery conditions change.",
    ],
    example:
      "During a move to Microsoft Entra ID and Okta federation, a healthcare platform team identified a risk that emergency clinician access could fail if tenant-level conditional-access rules were misconfigured. The mitigation was not just documentation: they added break-glass accounts, rehearsed failover and required a staged rollout by hospital group.",
    output:
      "A prioritized risk register with exposure ratings, owners, mitigations, contingencies and review triggers.",
    mistake:
      "Using the risk log as a dumping ground for issues already happening instead of managing forward-looking uncertainty.",
  },
  {
    id: "capability-based-planning",
    name: "Capability-based planning",
    domain: "business",
    difficulty: "advanced",
    whenToUse:
      "Use this when executives want investment choices framed around business outcomes instead of solution components. It is especially effective for multi-year transformation where many projects compete for the same funding.",
    howToUse: [
      "Define the business capabilities at a level decision-makers can fund and leaders can own.",
      "Assess each capability for business value, current maturity, pain level and strategic urgency.",
      "Map applications, data, processes and teams that enable each capability so investment impact is visible.",
      "Identify which capabilities need to be built, modernized, stabilized or retired to support the target strategy.",
      "Package initiatives around capability outcomes and sequence them by dependency and value realization.",
      "Use the capability view to challenge projects that consume budget without improving a priority capability.",
    ],
    example:
      "A telecom group used capability-based planning to focus on order capture, service activation and partner settlement rather than arguing first about CRM replacement. That exposed that Salesforce, a custom provisioning layer and the network inventory platform all constrained activation, so funding shifted toward the end-to-end capability instead of a standalone front-end redesign.",
    output:
      "A capability heatmap and investment roadmap that links strategic priorities to architecture change.",
    mistake:
      "Labeling existing departments or systems as capabilities, which turns the method into an org chart with nicer colors.",
  },
  {
    id: "architecture-trade-offs",
    name: "Architecture trade-offs",
    domain: "governance",
    difficulty: "advanced",
    whenToUse:
      "Use this when two or more viable options optimize different qualities such as speed, cost, resilience, control or time to market. It is essential when stakeholders keep debating preferences without agreed evaluation criteria.",
    howToUse: [
      "Define the decision question narrowly enough that the options are comparable.",
      "List the evaluation criteria and weight them using business priorities, not personal taste.",
      "Score each option against the criteria with evidence, assumptions and known unknowns.",
      "Explore sensitivity by asking which recommendation changes if one assumption or weight moves materially.",
      "Record the decision, trade-offs accepted and follow-up actions needed to manage the downsides.",
    ],
    example:
      "A retailer compared building a custom pricing engine on Kubernetes versus extending SAP Commerce and delegating promotions to a SaaS tool. The trade-off analysis showed the custom option won on flexibility for flash campaigns, but the hybrid option won on delivery speed and supportability for the first 18 months, which matched the board's growth target.",
    output:
      "A trade-off decision record with options, weighted criteria, evidence, recommendation and accepted consequences.",
    mistake:
      "Pretending there is an objectively best option when the real choice depends on which qualities the business is willing to prioritize.",
  },
  {
    id: "readiness-assessment",
    name: "Readiness assessment",
    domain: "business",
    difficulty: "practitioner",
    whenToUse:
      "Use this before launching a transformation wave that depends on process change, sponsorship, skills or operating-model shifts. A strong target architecture can still fail if the organization is not ready to absorb it.",
    howToUse: [
      "Assess readiness across sponsorship, funding, skills, governance, delivery capacity, operations and business adoption.",
      "Interview both formal leaders and the teams who will live with the new process or platform every day.",
      "Look for hard evidence such as training plans, backfill budgets, support models and named product owners.",
      "Score the current state, highlight blockers and separate fixable gaps from structural constraints.",
      "Recommend entry criteria for the transformation wave and actions needed before go-live or scale-out.",
    ],
    example:
      "A logistics company preparing to roll out SAP S/4HANA warehouse processes found that the software design was ready but site readiness was not. The assessment showed two distribution centers lacked super-user coverage, handheld device refreshes and a local incident path for integration failures with Manhattan WMS.",
    output:
      "A transformation readiness report with scores, blockers, entry criteria and remediation actions.",
    mistake:
      "Confusing executive enthusiasm with organizational readiness and ignoring whether frontline teams can operate the change.",
  },
  {
    id: "interoperability",
    name: "Interoperability",
    domain: "application",
    difficulty: "advanced",
    whenToUse:
      "Use this when value depends on systems exchanging information reliably across products, vendors or business boundaries. It becomes critical when teams are modernizing one domain at a time but need the whole landscape to keep working.",
    howToUse: [
      "Identify the business interactions that need interoperability, not just the systems with APIs.",
      "Define the contracts for data, events, identity, error handling, versioning and service levels.",
      "Choose the right integration style for each interaction, such as synchronous API, event stream, file exchange or replicated view.",
      "Standardize where it reduces friction, including canonical identifiers, security patterns and observability metadata.",
      "Test interoperability with realistic edge cases like partial failure, duplicate events, late data and schema evolution.",
      "Assign ownership for each interface so compatibility is governed over time, not only at initial delivery.",
    ],
    example:
      "A travel platform had booking flows crossing Salesforce, a custom pricing engine, Navitaire and a Snowflake data platform. The interoperability work defined common customer and itinerary identifiers, event contracts for booking-state changes and a token-based identity pattern, which stopped downstream systems from inventing incompatible versions of the same booking record.",
    output:
      "An interoperability specification covering interfaces, data contracts, security pattern, non-functional expectations and ownership.",
    mistake:
      "Assuming interoperability means only format mapping, while ignoring identity, timing, semantics and operational behavior.",
  },
  {
    id: "architecture-reviews-compliance-reviews",
    name: "Architecture reviews / compliance reviews",
    domain: "governance",
    difficulty: "practitioner",
    whenToUse:
      "Use this when a delivery team is about to commit to a design, spend budget or release into production. Reviews keep local implementation decisions aligned with enterprise standards, principles and risk appetite.",
    howToUse: [
      "Define the review scope and decision gate so teams know whether the goal is guidance, approval or exception handling.",
      "Check the solution against principles, target architecture, security controls, data rules and operational standards.",
      "Ask for concrete evidence such as sequence diagrams, NFR test results, deployment topology and support ownership.",
      "Record findings as pass, condition, waiver or redesign, with a named owner and due date for each action.",
      "Follow up after delivery milestones to confirm the implemented solution still matches what was reviewed.",
    ],
    example:
      "Before production launch, an enterprise review board assessed a new customer portal integrating React, Okta SSO, MuleSoft APIs and SAP S/4HANA order data. The review approved the design with conditions to add rate-limit telemetry, tighten PII masking in logs and document fallback behavior if the order-status API degraded.",
    output:
      "A review record with compliance status, findings, waivers, remediation actions and decision evidence.",
    mistake:
      "Running reviews as architecture theater where teams present polished diagrams but no operational or control evidence.",
  },
];
