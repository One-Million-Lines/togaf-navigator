import type { Scenario } from "@/types";

export const SCENARIOS: Scenario[] = [
  {
    id: "bank-card-platform",
    title: "Bank modernizes its card platform",
    tagline: "From COBOL batch windows to always-on card issuing and authorization.",
    difficulty: "advanced",
    problem:
      "A retail bank runs card issuing, authorization and dispute handling on a mainframe stack that struggles with peak volumes, slow product launches and rising vendor cost. The bank needs PCI-DSS-aligned cloud-native processing with active-active resilience, API-based partner integration and recovery targets measured in minutes, not overnight restarts.",
    stakeholders: [
      "Chief Architect",
      "Cards Product Director",
      "CIO",
      "CISO",
      "Head of Operations",
      "Payments Engineering Lead",
      "Risk and Compliance Manager",
      "Vendor Management Lead",
    ],
    phases: [
      {
        code: "P",
        note: "Set architecture principles for regulated cloud use, data residency, crypto ownership and platform engineering standards.",
      },
      {
        code: "A",
        note: "Define the target card-business vision: faster product launch, higher approval rates and lower change lead time.",
      },
      {
        code: "B",
        note: "Model issuing, fraud, disputes, settlement and customer-service capabilities to show what changes versus what stays stable.",
      },
      {
        code: "C",
        note: "Map cardholder, account, token and authorization data plus event-driven services, APIs and scheme interfaces.",
      },
      {
        code: "D",
        note: "Design the runtime stack across cloud regions, HSM integration, observability, network segmentation and DR patterns.",
      },
      {
        code: "E",
        note: "Package transition options such as processor replacement, phased domain carve-out and dual-run authorization.",
      },
      {
        code: "F",
        note: "Sequence migration around BIN ranges, card products, scheme certification slots and operational readiness windows.",
      },
      {
        code: "G",
        note: "Govern delivery with control gates for PCI scope, non-functional testing, certification evidence and cutover rehearsal.",
      },
      {
        code: "H",
        note: "Feed production insights back into the architecture for cost tuning, fraud controls and next-wave product features.",
      },
      {
        code: "RM",
        note: "Track regulatory, resilience and business requirements as live constraints across every design and release decision.",
      },
    ],
    bdat: {
      business:
        "Card product setup moves from long release trains to configurable products, clearer service ownership and measurable customer-impact SLAs. Operations shift from heroic incident handling to controlled runbooks and SRE-style accountability.",
      data:
        "Cardholder, PAN-adjacent, token, transaction and dispute data are classified by PCI zone, retention rule and lineage. The design separates operational stores from analytics feeds so fraud, finance and customer service use trusted data without widening sensitive scope.",
      application:
        "The monolith is decomposed into issuing, authorization, token lifecycle, disputes and clearing services connected through APIs and event streams. External dependencies such as card schemes, fraud engines and digital-wallet providers are wrapped behind stable integration services.",
      technology:
        "The target stack uses multi-region Kubernetes or managed compute, HSM-backed key management, zero-trust networking and deep telemetry. Resilience patterns focus on sub-second failover for critical paths, controlled degradation and tested recovery playbooks.",
    },
    artifacts: [
      "Capability map for issuing, authorization, disputes and settlement",
      "PCI scope and trust-zone model",
      "Authorization domain service decomposition",
      "Target integration matrix for schemes, fraud and wallets",
      "Resilience NFR catalog with RTO and RPO targets",
      "Migration roadmap by BIN range and card product",
      "Architecture contract for processor and cloud vendors",
    ],
    roadmap: [
      {
        wave: "Wave 1 — Foundation",
        horizon: "0-4 months",
        items: [
          "Landing zone for regulated workloads with segmented PCI networks",
          "Reference architecture for authorization and event streaming",
          "Initial HSM and key-management integration",
        ],
      },
      {
        wave: "Wave 2 — Core Migration",
        horizon: "4-10 months",
        items: [
          "Dual-run authorization for selected BINs",
          "New issuer APIs for mobile app and contact center",
          "Disputes and token services migrated off the mainframe",
        ],
      },
      {
        wave: "Wave 3 — Scale and Optimize",
        horizon: "10-18 months",
        items: [
          "Main card products fully processed on the new platform",
          "Automated resilience drills and certification evidence packs",
          "Product-config tooling for launch times under two weeks",
        ],
      },
    ],
    risks: [
      "Scheme certification timelines delay cutover even when engineering is ready.",
      "PCI scope expands if observability, support tooling or analytics touch sensitive payloads.",
      "Approval-rate regression appears during dual-run because legacy and new fraud logic diverge.",
      "Hidden batch dependencies in settlement or reconciliation break end-of-day finance controls.",
      "Operational teams are not ready for always-on support and multi-region incident response.",
    ],
    governance: [
      "Approve the target PCI trust-boundary and ownership model for keys, logs and support access.",
      "Decide whether authorization remains in-house or is partially outsourced to a processor partner.",
      "Gate release on non-functional evidence for throughput, failover, scheme certification and DR.",
      "Review each migration wave against customer-impact metrics such as approval rate, decline accuracy and dispute SLA.",
    ],
    story:
      "The bank keeps product and risk logic under its own control while replacing the fragile mainframe core with modular, event-driven services. Sensitive data stays inside tightly defined PCI zones, while customer channels and partner APIs consume safer tokens and reference data. Migration happens product by product with dual-run controls, not a single high-risk weekend. The result is a card platform that can survive regional failure, launch offers faster and reduce operational drag without compromising compliance.",
  },
  {
    id: "saas-enterprise-sso",
    title: "SaaS company adds enterprise SSO",
    tagline: "Identity becomes a sales enabler, not a support escalation queue.",
    difficulty: "practitioner",
    problem:
      "A growing B2B SaaS vendor wins SMB deals with local accounts but loses enterprise bids because buyers require SAML or OIDC SSO, automated user lifecycle management and stronger auditability. The company needs multi-tenant identity architecture that supports SCIM provisioning, role mapping and customer-by-customer policy control without breaking existing self-serve onboarding.",
    stakeholders: [
      "CTO",
      "Chief Product Officer",
      "Security Lead",
      "IAM Engineer",
      "Enterprise Sales Director",
      "Customer Success Manager",
      "Support Lead",
    ],
    phases: [
      {
        code: "A",
        note: "Set the business outcome around enterprise deal conversion, admin trust and reduced identity-related support tickets.",
      },
      {
        code: "B",
        note: "Define tenant onboarding, admin delegation, access approval and user-lifecycle capabilities for enterprise customers.",
      },
      {
        code: "C",
        note: "Design identity data, tenant policy metadata, SCIM payload handling and the authentication and authorization service split.",
      },
      {
        code: "D",
        note: "Select the runtime pattern for identity brokering, secret handling, audit logging and tenant-isolated configuration storage.",
      },
      {
        code: "E",
        note: "Group work into capabilities such as SSO bootstrap, JIT access, SCIM sync, role governance and admin UX.",
      },
      {
        code: "F",
        note: "Plan releases so early enterprise tenants onboard first while preserving backward compatibility for local-login customers.",
      },
      {
        code: "G",
        note: "Apply governance on protocol correctness, tenant isolation, audit evidence and support runbooks.",
      },
      {
        code: "RM",
        note: "Continuously reconcile buyer security questionnaires, SOC 2 commitments and product requirements into the design backlog.",
      },
    ],
    bdat: {
      business:
        "Enterprise onboarding becomes a repeatable capability with clear admin roles, implementation playbooks and upgrade paths. Sales, support and success teams get a common model for what identity features are standard, premium or custom.",
      data:
        "The platform stores tenant identity settings, group-to-role mappings, immutable audit trails and SCIM state with strict separation by tenant. PII handling is tightened so profile synchronization, consent notices and retention rules align with GDPR and SOC 2 commitments.",
      application:
        "Authentication is separated from tenant authorization and provisioning workflows, avoiding logic hidden inside the core monolith. Admin UX, SCIM endpoints, policy evaluation and audit services expose explicit contracts that scale across many customer setups.",
      technology:
        "The design supports SAML, OIDC and SCIM with managed secrets, signing-key rotation, webhook observability and replay-safe processing. Tenant configuration is versioned so operations teams can diagnose issues without editing production records by hand.",
    },
    artifacts: [
      "Enterprise identity capability map",
      "Tenant identity reference architecture",
      "Protocol support matrix for SAML, OIDC and SCIM",
      "Role and group mapping model",
      "Audit and evidence logging design",
      "Enterprise onboarding runbook",
      "Backward-compatibility decision record",
    ],
    roadmap: [
      {
        wave: "Wave 1 — Enterprise Baseline",
        horizon: "0-2 months",
        items: [
          "OIDC-based SSO for pilot tenants",
          "Tenant admin settings model and audit trail",
          "Support playbook for metadata exchange and troubleshooting",
        ],
      },
      {
        wave: "Wave 2 — Identity Operations",
        horizon: "2-5 months",
        items: [
          "SAML support with signed assertions and cert rotation",
          "SCIM provisioning for users and groups",
          "Role mapping and domain-claim workflow",
        ],
      },
      {
        wave: "Wave 3 — Upmarket Scale",
        horizon: "5-9 months",
        items: [
          "JIT provisioning controls and step-up auth hooks",
          "Per-tenant policy packs for session timeout and MFA enforcement",
          "Admin analytics on sync failures and access drift",
        ],
      },
    ],
    risks: [
      "Tenant configuration errors create lockouts during go-live for high-value customers.",
      "Weak separation between authentication and authorization causes privilege escalation paths.",
      "SCIM sync retries create duplicate or orphaned accounts in multi-tenant data stores.",
      "Support burden spikes if onboarding still depends on engineers editing tenant config manually.",
      "Protocol edge cases from customer IdPs cause interoperability gaps late in sales cycles.",
    ],
    governance: [
      "Approve which identity features are core product capabilities versus professional-services exceptions.",
      "Review tenant isolation controls for secrets, audit data and provisioning jobs.",
      "Gate launch on protocol conformance testing and evidence for SOC 2 control coverage.",
      "Monitor enterprise adoption metrics such as time to configure SSO, ticket volume and seat activation rate.",
    ],
    story:
      "The SaaS vendor turns identity from scattered feature requests into a coherent platform capability. Each tenant gets isolated configuration, predictable onboarding and auditable policy enforcement across login and provisioning flows. Enterprise buyers can connect their IdP without custom code, while self-serve customers keep the simpler local path. The architecture directly supports moving upmarket because security requirements stop being a last-minute product scramble.",
  },
  {
    id: "ecommerce-martech-replatform",
    title: "Ecommerce company replaces its marketing automation platform",
    tagline: "Customer engagement is rebuilt around trusted data, consent and deliverability.",
    difficulty: "practitioner",
    problem:
      "An online retailer outgrows its marketing automation and CRM stack after years of point-to-point integrations, duplicated customer profiles and inconsistent consent handling. Leadership wants a clean replatform that preserves campaign revenue while improving audience quality, email deliverability and compliance with GDPR and regional opt-in rules.",
    stakeholders: [
      "Chief Digital Officer",
      "Head of CRM and Loyalty",
      "Data Protection Officer",
      "Ecommerce Platform Lead",
      "Marketing Operations Manager",
      "Data Engineering Lead",
      "Customer Service Manager",
    ],
    phases: [
      {
        code: "A",
        note: "Frame the target around better conversion, lower martech operating cost and fewer compliance incidents.",
      },
      {
        code: "B",
        note: "Clarify customer-acquisition, lifecycle, loyalty and service processes that depend on campaign data and segmentation.",
      },
      {
        code: "C",
        note: "Redesign customer profile, consent, event and preference data plus the campaign, journey and audience application landscape.",
      },
      {
        code: "D",
        note: "Define the event collection, identity resolution, integration, security and deliverability-supporting technology stack.",
      },
      {
        code: "E",
        note: "Assemble work packages for consent remediation, data migration, template rebuild and channel cutover.",
      },
      {
        code: "F",
        note: "Sequence the move by customer journeys so high-revenue triggered flows migrate before lower-value broadcast campaigns.",
      },
      {
        code: "G",
        note: "Control production rollout with checkpoints on data quality, sender reputation, legal approval and revenue fallback plans.",
      },
      {
        code: "H",
        note: "Use post-launch metrics to refine segmentation logic, event taxonomies and platform cost allocation.",
      },
      {
        code: "RM",
        note: "Keep consent rules, regional legal constraints and commercial KPI targets visible across every design trade-off.",
      },
    ],
    bdat: {
      business:
        "Marketing, ecommerce and service teams align on one customer-lifecycle operating model instead of each tool defining its own process. Campaign execution becomes more disciplined because ownership, approval and fallback actions are explicit.",
      data:
        "Customer identity, consent state, preferences, campaign interactions and order events are normalized into governed records with clear source precedence. Bad list hygiene and duplicate profiles are treated as architecture problems, not just marketing cleanup.",
      application:
        "The new landscape separates core customer data, consent management, decisioning and outbound channel execution. Campaign builders consume curated audiences and events rather than re-implementing business rules inside one vendor workflow tool.",
      technology:
        "The platform relies on event ingestion, profile resolution, API-based commerce integration and controlled outbound connectors for email, SMS and ads. Deliverability tooling, suppression handling and observability are designed in from the start because campaign uptime alone is not enough.",
    },
    artifacts: [
      "Customer data and consent canonical model",
      "Martech capability heatmap",
      "Source-to-target migration matrix",
      "Journey inventory with revenue criticality",
      "Consent and preference decision record",
      "Deliverability readiness checklist",
      "Cutover runbook with rollback triggers",
    ],
    roadmap: [
      {
        wave: "Wave 1 — Data Reset",
        horizon: "0-3 months",
        items: [
          "Canonical customer and consent model agreed across teams",
          "Event taxonomy for browse, cart, purchase and service interactions",
          "Sender-domain warm-up and suppression strategy",
        ],
      },
      {
        wave: "Wave 2 — Core Journeys",
        horizon: "3-6 months",
        items: [
          "Welcome, cart-abandonment and post-purchase journeys rebuilt",
          "Audience sync from ecommerce and loyalty platforms",
          "Template library and approval workflow migrated",
        ],
      },
      {
        wave: "Wave 3 — Optimization",
        horizon: "6-10 months",
        items: [
          "Legacy CRM and automation tooling retired",
          "Attribution and incrementality dashboards delivered",
          "Consent-aware personalization rules expanded across channels",
        ],
      },
    ],
    risks: [
      "Deliverability drops after cutover because sender reputation and suppression history are incomplete.",
      "Consent records from legacy tools are inconsistent and cannot support a defensible legal position.",
      "Revenue-critical triggered campaigns break if event timing or identifiers change during migration.",
      "Marketing teams recreate hard-coded segmentation logic outside governed data flows.",
      "Customer service loses visibility into campaign history and preference changes during the transition.",
    ],
    governance: [
      "Approve the canonical customer profile and source-of-truth rules before any migration script is built.",
      "Review legal and DPO sign-off for consent capture, retention and regional marketing rules.",
      "Gate channel cutover on data-quality thresholds, inbox placement metrics and rollback readiness.",
      "Decide which personalization use cases require governed shared services versus local team experimentation.",
    ],
    story:
      "The retailer replaces a tangled martech stack with a model where customer data, consent and campaign execution each have clear responsibilities. High-value journeys move first, protected by fallback plans and close monitoring of revenue and sender reputation. Marketing teams still move quickly, but they do so on trusted events and governed audience definitions. The outcome is better targeting, fewer compliance surprises and a platform that can change tools later without rebuilding the whole customer-data story.",
  },
  {
    id: "manufacturer-erp",
    title: "Manufacturer implements ERP",
    tagline: "Standard processes meet plant reality without losing operational control.",
    difficulty: "advanced",
    problem:
      "A multinational manufacturer runs fragmented finance, procurement, inventory and production planning processes across plants, with spreadsheets bridging gaps between legacy ERP instances and local shop-floor systems. The business wants an SAP S/4HANA rollout that standardizes core processes, improves master-data quality and supports acquisitions, while respecting local regulatory, plant and warehouse constraints.",
    stakeholders: [
      "CFO",
      "COO",
      "Enterprise Architect",
      "SAP Program Director",
      "Plant Manager",
      "Supply Chain Director",
      "Master Data Lead",
      "Change Management Lead",
    ],
    phases: [
      {
        code: "P",
        note: "Establish architecture governance for template-versus-local decisions, integration principles and data ownership.",
      },
      {
        code: "A",
        note: "Define why the ERP program exists beyond IT replacement: margin control, inventory accuracy and faster post-merger integration.",
      },
      {
        code: "B",
        note: "Model target processes for plan-to-produce, procure-to-pay, order-to-cash and record-to-report with clear global standards.",
      },
      {
        code: "C",
        note: "Specify master data, transactional data, reporting needs and how ERP interacts with MES, WMS, PLM and finance tools.",
      },
      {
        code: "D",
        note: "Design the ERP landscape, integration middleware, identity model, data migration tooling and non-production environments.",
      },
      {
        code: "E",
        note: "Translate architecture into deployment building blocks such as template design, data cleansing, plant rollout and cutover factories.",
      },
      {
        code: "F",
        note: "Create the multi-plant roadmap balancing business seasonality, acquisition schedules and change capacity.",
      },
      {
        code: "G",
        note: "Use stage gates for fit-to-standard decisions, data-readiness thresholds and hypercare exit criteria.",
      },
      {
        code: "H",
        note: "Capture lessons from early plants to tune the template, governance model and support operating model.",
      },
      {
        code: "RM",
        note: "Manage finance, manufacturing, regulatory and local-plant requirements as a single traceable decision baseline.",
      },
    ],
    bdat: {
      business:
        "The program pushes global process ownership into the foreground so sites stop treating local workarounds as invisible standards. Decision rights become explicit: what is mandatory in the global template and where local variation is justified by law or operational reality.",
      data:
        "Material, vendor, customer, BOM and chart-of-accounts data are cleaned, governed and assigned clear stewardship. Reporting improves because plant performance, inventory and finance metrics finally rest on shared definitions instead of spreadsheet reconciliation.",
      application:
        "S/4HANA becomes the system of record for core enterprise processes, while MES, WMS, PLM and specialty quality systems remain where they add plant-specific value. Integration contracts prevent ERP customization from becoming a dumping ground for every local exception.",
      technology:
        "The landscape includes tiered environments, integration middleware, role-based access control, transport governance and migration tooling sized for repeated plant cutovers. Operational design focuses on stable interfaces, batch windows, print dependencies and support escalation paths.",
    },
    artifacts: [
      "Global process template catalog",
      "Template-versus-local variation decision log",
      "Master data governance model",
      "Application interaction map for ERP, MES, WMS and PLM",
      "Plant rollout playbook",
      "Data migration quality scorecard",
      "Cutover and hypercare governance model",
    ],
    roadmap: [
      {
        wave: "Wave 1 — Template and Data",
        horizon: "0-6 months",
        items: [
          "Global process template for finance, procurement and inventory",
          "Master data ownership and cleansing backlog",
          "Integration blueprint for MES, WMS and reporting",
        ],
      },
      {
        wave: "Wave 2 — Pilot Plants",
        horizon: "6-12 months",
        items: [
          "Two pilot plants migrated with full cutover rehearsals",
          "Hypercare model and support KPI dashboard",
          "Template refinements based on real warehouse and shop-floor feedback",
        ],
      },
      {
        wave: "Wave 3 — Regional Scale",
        horizon: "12-24 months",
        items: [
          "Regional rollout factory for remaining plants",
          "Legacy ERP instances retired by business domain",
          "Post-merger onboarding pattern using the S/4 template",
        ],
      },
    ],
    risks: [
      "The program over-customizes SAP to mirror current-state behavior and loses the benefit of standardization.",
      "Poor master data blocks planning accuracy and plant cutover readiness.",
      "Local plant leaders resist template decisions if operational constraints are dismissed too early.",
      "Interfaces to MES, WMS or label-printing systems fail during cutover and stop physical operations.",
      "Change fatigue grows because training and role redesign lag behind deployment waves.",
    ],
    governance: [
      "Approve the global template and escalation path for local deviations.",
      "Review master-data quality thresholds before each plant is allowed into cutover.",
      "Gate go-live on end-to-end testing across ERP, MES, WMS, finance close and warehouse printing.",
      "Track post-go-live KPIs such as inventory accuracy, schedule adherence and close-cycle duration before exiting hypercare.",
    ],
    story:
      "The manufacturer treats ERP as an operating-model change, not just a software installation. Core finance and supply-chain processes are standardized, but the architecture deliberately preserves plant systems that control real-world production where they add unique value. Data stewardship and rollout discipline reduce surprises that usually surface late in cutover. Over time the company gains cleaner financial visibility, more predictable planning and a faster way to absorb new plants into the enterprise model.",
  },
  {
    id: "legacy-to-cloud",
    title: "Company migrates from legacy systems to cloud",
    tagline: "A data-center exit becomes a disciplined portfolio transformation.",
    difficulty: "beginner",
    problem:
      "A mid-sized enterprise faces a hard data-center exit date while running a mixed portfolio of virtual machines, packaged applications, custom apps and fragile integrations. Leaders want a cloud move that does more than lift cost line items: they need 6R rationalization, a secure landing zone, better recovery posture and a believable plan for avoiding cloud sprawl.",
    stakeholders: [
      "CIO",
      "Head of Infrastructure",
      "Cloud Platform Lead",
      "Enterprise Architect",
      "Security Architect",
      "Finance Business Partner",
      "Application Owners",
    ],
    phases: [
      {
        code: "A",
        note: "Align the migration outcome around business continuity, risk reduction, cost transparency and platform reuse.",
      },
      {
        code: "B",
        note: "Understand which business capabilities depend on each application so migration order follows real impact, not server age.",
      },
      {
        code: "C",
        note: "Catalogue application and data dependencies, then classify workloads using 6R decisions and migration patterns.",
      },
      {
        code: "D",
        note: "Design the landing zone with identity, network, logging, backup, guardrails and standardized deployment patterns.",
      },
      {
        code: "E",
        note: "Group workloads into migration factories for rehost, replatform, retire and replace paths.",
      },
      {
        code: "F",
        note: "Build a wave plan that respects contract deadlines, dependency chains, freeze periods and business-critical seasons.",
      },
      {
        code: "G",
        note: "Govern each wave through security review, cost baselining, operational handover and cutover rehearsal.",
      },
      {
        code: "H",
        note: "Continuously optimize reserved capacity, tagging discipline, backup settings and modernization candidates after migration.",
      },
      {
        code: "RM",
        note: "Keep security, compliance, cost and workload-specific constraints visible as live migration requirements.",
      },
    ],
    bdat: {
      business:
        "The migration is framed as service continuity and portfolio simplification rather than a pure infrastructure swap. Application owners gain clearer choices on what to retain, retire or replace, which reduces endless debate and accelerates investment decisions.",
      data:
        "Data classification and residency rules drive backup, archive, migration tooling and access design. The architecture distinguishes systems that only need a safe move from those where data must be reshaped for managed services or analytics reuse.",
      application:
        "Each application is assigned a deliberate path such as rehost, replatform or retire, with dependency mapping preventing isolated moves that break end-to-end flows. Standard reference patterns reduce bespoke migration engineering for common stacks.",
      technology:
        "The landing zone includes federated identity, segmented networks, centralized logging, policy guardrails and cost tagging from day one. Operations improve because patching, backup and recovery are built into shared platform services instead of per-server scripts.",
    },
    artifacts: [
      "Application portfolio 6R assessment",
      "Dependency map for critical workloads",
      "Cloud landing zone reference architecture",
      "Security and tagging guardrail catalog",
      "Migration wave plan with cutover windows",
      "Cost baseline and target-state FinOps model",
      "Operational readiness checklist",
    ],
    roadmap: [
      {
        wave: "Wave 1 — Platform Readiness",
        horizon: "0-3 months",
        items: [
          "Landing zone with identity, logging, networking and backup controls",
          "6R assessment completed for top business applications",
          "Migration factory patterns for common Windows and Linux stacks",
        ],
      },
      {
        wave: "Wave 2 — Core Workload Move",
        horizon: "3-8 months",
        items: [
          "Low-complexity rehost and replatform waves executed",
          "DR posture improved for customer-facing systems",
          "Initial decommissioning of legacy infrastructure contracts",
        ],
      },
      {
        wave: "Wave 3 — Optimization and Exit",
        horizon: "8-14 months",
        items: [
          "Retire or replace non-strategic legacy apps",
          "Cost and performance optimization using usage telemetry",
          "Final data-center shutdown and legacy support runbook closure",
        ],
      },
    ],
    risks: [
      "A lift-and-shift bias moves technical debt into the cloud without service or cost improvement.",
      "Hidden dependencies cause migration waves to miss the data-center exit timeline.",
      "Poor tagging and account governance make cloud spend hard to attribute and control.",
      "Security exceptions accumulate because the landing zone is bypassed for urgent workload moves.",
      "Operations teams are not ready to support shared cloud services and new recovery procedures.",
    ],
    governance: [
      "Approve landing-zone guardrails before the first workload is allowed into production.",
      "Review 6R decisions for major applications with finance, architecture and security present.",
      "Gate each wave on dependency validation, rollback readiness and operating-model handover.",
      "Track migration success using service stability, decommission progress and unit-cost metrics, not server counts alone.",
    ],
    story:
      "The company avoids treating cloud as a giant hosting destination and instead uses the migration to rationalize its application estate. Shared platform services handle identity, logging, backup and guardrails so every team does not reinvent the basics. Workloads move in waves aligned to business impact, while obvious retirement candidates are removed rather than carried forward. By the time the data center closes, the enterprise has a cleaner portfolio, better recovery posture and a foundation for later modernization.",
  },
  {
    id: "enterprise-ai-assistant",
    title: "Enterprise introduces an AI assistant for email, calendar and tasks",
    tagline: "Useful automation only works when data boundaries and trust are explicit.",
    difficulty: "advanced",
    problem:
      "A knowledge-heavy enterprise wants to deploy an LLM assistant integrated with Microsoft 365 or Google Workspace to summarize mail, draft replies, prepare meetings and manage tasks. The opportunity is strong, but leaders need a design that handles sensitive data, prompt and tool misuse, auditability, user trust and measurable productivity gains rather than a novelty rollout.",
    stakeholders: [
      "CTO",
      "Chief Data Officer",
      "CISO",
      "Head of Digital Workplace",
      "Legal Counsel",
      "Productivity Engineering Lead",
      "HR Change Lead",
      "Works Council Representative",
    ],
    phases: [
      {
        code: "P",
        note: "Set principles for acceptable AI use, human accountability, data minimization and model-vendor risk management.",
      },
      {
        code: "A",
        note: "Define the assistant vision in business terms such as time saved per user, meeting prep quality and supportable adoption.",
      },
      {
        code: "B",
        note: "Map collaboration workflows where assistance is valuable and identify where human approval must stay mandatory.",
      },
      {
        code: "C",
        note: "Design identity, entitlement, prompt context, action history and retention data flows plus assistant orchestration services.",
      },
      {
        code: "D",
        note: "Select the technology stack for model access, retrieval, policy enforcement, telemetry, secret management and tool connectors.",
      },
      {
        code: "E",
        note: "Package solutions into pilot capabilities such as summarization, meeting prep, task extraction and guarded action execution.",
      },
      {
        code: "F",
        note: "Plan rollout by risk tier, starting with read-heavy use cases before allowing write or action-taking capabilities.",
      },
      {
        code: "G",
        note: "Govern pilots with red-team findings, DPIA outcomes, adoption telemetry and exception handling for sensitive groups.",
      },
      {
        code: "H",
        note: "Use production feedback to adjust prompts, policy packs, connector scopes and the value case for wider rollout.",
      },
      {
        code: "RM",
        note: "Treat privacy, security, legal and usability requirements as first-class inputs to every capability decision.",
      },
    ],
    bdat: {
      business:
        "The assistant is positioned as a workplace capability with explicit boundaries, not a magic replacement for judgment. Governance aligns legal, security, HR and digital-workplace teams so adoption can scale without constant policy confusion.",
      data:
        "Mail, calendar, contacts, tasks and document snippets are governed by access rights, sensitivity labels, retention rules and purpose limitations. Prompt context is minimized and logged so the enterprise can explain what data the assistant saw and why.",
      application:
        "The architecture separates user experience, orchestration, retrieval, policy checks and action connectors for mail, calendar and tasks. Riskier capabilities such as sending mail or updating tasks require explicit confirmation and richer policy evaluation than read-only summaries.",
      technology:
        "The stack uses enterprise identity, scoped API connectors, model gateways, guardrail services, content filters and detailed telemetry. Evaluation includes latency, hallucination controls, abuse detection and vendor-level controls aligned with privacy and security commitments.",
    },
    artifacts: [
      "AI assistant principle set and risk taxonomy",
      "Use-case inventory by risk and value",
      "Workspace data access and label mapping model",
      "Prompt, retrieval and action control architecture",
      "DPIA and security threat assessment",
      "Pilot success metrics and evaluation plan",
      "Human-in-the-loop decision policy",
    ],
    roadmap: [
      {
        wave: "Wave 1 — Safe Pilot",
        horizon: "0-2 months",
        items: [
          "Read-only summarization for email threads and meeting prep",
          "Workspace connector scopes limited to pilot groups",
          "Telemetry and feedback loop for prompt quality and trust",
        ],
      },
      {
        wave: "Wave 2 — Guided Actions",
        horizon: "2-5 months",
        items: [
          "Task extraction with user confirmation",
          "Draft email generation with policy checks and audit logs",
          "Sensitivity-label-aware retrieval controls",
        ],
      },
      {
        wave: "Wave 3 — Enterprise Rollout",
        horizon: "5-9 months",
        items: [
          "Expanded deployment by business unit and risk class",
          "Evaluation dashboard for time saved, adoption and incident rate",
          "Operating model for model updates, prompt changes and exception handling",
        ],
      },
    ],
    risks: [
      "The assistant exposes sensitive content because label handling and connector scopes are too broad.",
      "Users over-trust generated summaries or drafts and miss material errors.",
      "Action-taking features create compliance issues if approvals and audit trails are weak.",
      "Model or vendor changes alter behavior without clear regression controls.",
      "Adoption stalls if latency, result quality or workplace messaging make the tool feel risky or noisy.",
    ],
    governance: [
      "Approve the allowed use-case list, blocked scenarios and escalation path for sensitive business areas.",
      "Review DPIA, legal position and data-label enforcement before any write-capable feature goes live.",
      "Gate rollout on measurable pilot evidence for accuracy, latency, adoption and incident handling.",
      "Decide how model vendors, prompt libraries and connector permissions are versioned and governed in production.",
    ],
    story:
      "The enterprise deploys the assistant as a controlled layer over existing collaboration tools, not as an all-access black box. Read-heavy use cases prove value first, while action-taking flows remain gated by policy and human confirmation. Data access follows normal workspace permissions, with extra controls for sensitive labels and detailed audit trails around prompts and actions. The end state is an assistant that genuinely saves time on routine coordination work while remaining explainable enough for security, legal and business leaders to support.",
  },
];
