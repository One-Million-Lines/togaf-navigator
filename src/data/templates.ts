import type { Template } from "@/types";

export const TEMPLATES: Template[] = [
  {
    id: "architecture-vision-one-pager",
    name: "Architecture Vision one-pager",
    domain: "business",
    difficulty: "beginner",
    kind: "onepager",
    purpose:
      "Summarizes why the change matters, what success looks like, and where the architecture effort will focus first. It gives executives and delivery leaders one page they can use to align funding, scope, and expectations.",
    whenToUse:
      "Use this at the start of a transformation or before a major funding checkpoint when leaders need a shared view of the intended outcome.",
    sections: [
      { label: "Initiative", value: "Northwind Retail Omnichannel Order Platform" },
      {
        label: "Business drivers",
        value:
          "Store sales are growing 4% while online orders are growing 28%, but returns, inventory visibility, and fulfilment handoffs still depend on batch updates across Shopify, Dynamics 365, and the warehouse system.",
      },
      {
        label: "Vision statement",
        value:
          "Create one order journey across store, web, and call center channels so customers can buy, track, return, or exchange from any touchpoint without manual reconciliation between teams.",
      },
      {
        label: "In scope",
        value:
          "Order capture, inventory availability, customer notifications, store pickup, returns workflow, and core integrations between Shopify, Dynamics 365, Manhattan WMS, and Azure event services.",
      },
      {
        label: "Out of scope",
        value:
          "Replacement of the POS estate, loyalty program redesign, supplier onboarding, and warehouse robotics upgrades scheduled under the separate logistics modernization program.",
      },
      {
        label: "Key stakeholders",
        value:
          "CTO, VP of Digital Commerce, Head of Stores, Fulfilment Director, Customer Care Manager, Enterprise Architect, Data Protection Officer, and Product Owner for Order Management.",
      },
      {
        label: "Value/benefits",
        value:
          "Reduce cancelled orders by 35%, cut return handling time from 5 days to 2 days, improve inventory accuracy to 98%, and support same-day pickup in the top 40 stores.",
      },
      { label: "Target date", value: "2027-03-31 for wave 1 go-live; 2027-09-30 for full national rollout" },
      {
        label: "Success measures",
        value:
          "95% of orders tracked end-to-end, under 2-minute store pickup confirmation, return refund cycle under 48 hours, and less than 0.5% manual exception handling in the service desk queue.",
      },
      {
        label: "Risks",
        value:
          "Legacy ERP stock updates still run hourly, store teams have limited capacity for process change during holiday season, and carrier API reliability varies during peak events.",
      },
    ],
  },
  {
    id: "stakeholder-map",
    name: "Stakeholder map",
    domain: "business",
    difficulty: "beginner",
    kind: "table",
    purpose:
      "Shows who can sponsor, influence, or block the initiative and what each group needs from the architecture team. It helps turn vague alignment work into an explicit engagement plan.",
    whenToUse:
      "Use this when a change spans multiple business units and you need a practical plan for sponsorship, decisions, and resistance management.",
    table: {
      columns: ["Stakeholder", "Role", "Interest", "Influence", "Stance", "Engagement approach"],
      rows: [
        ["Marta Ionescu", "CTO", "Platform simplification and faster delivery", "H", "Supportive", "Monthly steering review with decision log and funding impacts"],
        ["Daniel Price", "VP Digital Commerce", "Higher checkout conversion and better order visibility", "H", "Supportive", "Weekly product and architecture checkpoint"],
        ["Helen Brooks", "Head of Stores", "Minimal disruption to store associates during rollout", "H", "Neutral", "Pilot store demos and phased training plan"],
        ["Omar Haddad", "Fulfilment Director", "Accurate inventory and fewer split shipments", "M", "Supportive", "Operational design workshops with metrics baseline"],
        ["Priya Shah", "Data Protection Officer", "Customer data retention and consent handling", "M", "Cautious", "Early review of data flows and retention controls"],
        ["Luis Romero", "Customer Care Manager", "Fewer manual order corrections and clearer status screens", "M", "Neutral", "Fortnightly process walkthroughs using real call scenarios"],
      ],
    },
  },
  {
    id: "capability-map",
    name: "Capability map",
    domain: "business",
    difficulty: "practitioner",
    kind: "table",
    purpose:
      "Highlights which business capabilities matter most, who owns them, and where the organization is still weak. It keeps architecture discussions anchored in business ability rather than system features alone.",
    whenToUse:
      "Use this when you need to prioritize architecture effort against strategic business capabilities instead of reacting only to application pain points.",
    table: {
      columns: ["Capability", "Level", "Owner", "Maturity", "Strategic importance", "Gap"],
      rows: [
        ["Omnichannel order orchestration", "Level 1", "Director of Order Management", "2/5", "H", "No single process owner across web, store, and contact center flows"],
        ["Inventory visibility", "Level 2", "Supply Chain Systems Manager", "2/5", "H", "Warehouse and store stock positions reconcile only every 60 minutes"],
        ["Customer returns handling", "Level 2", "Head of Customer Experience", "3/5", "H", "Returns policy exists, but systems cannot route by original channel automatically"],
        ["Promotion management", "Level 2", "Merchandising Operations Lead", "3/5", "M", "Promotions are configured per channel with limited reuse and audit trail"],
        ["Store pickup fulfilment", "Level 2", "Regional Store Operations Manager", "2/5", "H", "Manual reservation and SMS confirmation create missed pickups"],
        ["Customer insight and reporting", "Level 2", "Head of Data & Analytics", "3/5", "M", "Order events are available, but service and fulfilment data are not joined consistently"],
      ],
    },
  },
  {
    id: "application-landscape",
    name: "Application landscape",
    domain: "application",
    difficulty: "beginner",
    kind: "table",
    purpose:
      "Provides a grounded inventory of key applications, their ownership, and what should happen to them over time. It is useful when portfolio decisions must connect directly to architecture outcomes.",
    whenToUse:
      "Use this when rationalizing the application estate or preparing transition options for a target architecture.",
    table: {
      columns: ["Application", "Purpose", "Owner", "Lifecycle", "Hosting", "Disposition (invest/tolerate/migrate/eliminate)"],
      rows: [
        ["Shopify Plus", "E-commerce storefront and cart", "Head of Digital Products", "Strategic", "SaaS", "invest"],
        ["Dynamics 365 Finance & Supply Chain", "Order accounting, product master, and financial settlement", "ERP Platform Manager", "Strategic", "SaaS", "tolerate"],
        ["Manhattan WMS", "Warehouse fulfilment and stock movements", "Fulfilment Systems Lead", "Strategic", "Vendor-managed cloud", "invest"],
        ["Northwind OMS Portal", "Legacy order tracking and manual exception handling", "Application Support Manager", "End-of-life by 2028", "On-prem VMware", "migrate"],
        ["Twilio Notify", "Customer SMS and delivery notifications", "Customer Communications Product Owner", "Active", "SaaS", "invest"],
        ["Access Returns Tool", "Store-managed return authorizations built in Access", "Retail Operations Analyst", "Obsolete", "Desktop / shared drive", "eliminate"],
      ],
    },
  },
  {
    id: "data-flow-inventory",
    name: "Data flow inventory",
    domain: "data",
    difficulty: "practitioner",
    kind: "table",
    purpose:
      "Captures the important information movements between systems using plain operational language. It helps architects spot privacy, latency, and control issues before they become design surprises.",
    whenToUse:
      "Use this when defining baseline integrations, reviewing data risks, or preparing for a target-state integration design.",
    table: {
      columns: ["Data flow", "Source", "Target", "Data entity", "Classification", "Method"],
      rows: [
        ["Online order submission", "Shopify Plus", "Dynamics 365 Finance & Supply Chain", "Sales order, customer, payment reference", "Confidential", "REST API via Azure API Management"],
        ["Inventory availability refresh", "Manhattan WMS", "Shopify Plus", "SKU, location stock, reserved quantity", "Internal", "Event stream through Azure Service Bus"],
        ["Store pickup confirmation", "Store tablet app", "Northwind OMS Portal", "Order status, pickup timestamp, associate ID", "Internal", "HTTPS form post"],
        ["Return authorization request", "Customer care desktop", "Dynamics 365 Finance & Supply Chain", "Order line, return reason, refund method", "Confidential", "Workflow API"],
        ["Delivery notification payload", "Northwind OMS Portal", "Twilio Notify", "Mobile number, order number, dispatch status", "Restricted", "Webhook"],
        ["Daily margin reporting feed", "Dynamics 365 Finance & Supply Chain", "Power BI semantic model", "Sales, discount, channel, fulfilment cost", "Confidential", "Nightly batch export to Azure Data Lake"],
      ],
    },
  },
  {
    id: "technology-standards-checklist",
    name: "Technology standards checklist",
    domain: "technology",
    difficulty: "beginner",
    kind: "checklist",
    purpose:
      "Gives solution teams a practical way to confirm they are using agreed technology patterns instead of inventing new ones by accident. It is most effective when paired with lightweight design reviews.",
    whenToUse:
      "Use this before architecture sign-off or procurement approval to confirm the proposed stack follows the platform standards already in place.",
    checklist: [
      { item: "Runtime aligns to approved platform", hint: "Example: Node.js 22 on Azure App Service rather than an unsupported self-managed VM stack." },
      { item: "Identity uses enterprise SSO", hint: "Confirm Entra ID or bank-approved IAM pattern instead of local application accounts." },
      { item: "Secrets are stored centrally", hint: "Use Azure Key Vault or equivalent; no secrets in code, pipelines, or config files." },
      { item: "APIs follow the standard exposure pattern", hint: "Route external and partner APIs through API Management with throttling, logging, and versioning." },
      { item: "Observability is included from day one", hint: "Define logs, metrics, traces, alert thresholds, and operational dashboards before go-live." },
      { item: "Data encryption is defined in transit and at rest", hint: "State TLS version, certificate ownership, and managed encryption keys or HSM usage." },
      { item: "Resilience matches business criticality", hint: "Document RTO, RPO, retry pattern, failover approach, and dependency timeouts." },
      { item: "Deployment path uses approved CI/CD tooling", hint: "Prefer GitHub Actions and signed deployment workflows over manual release steps." },
      { item: "Vendor products fit support and patch policy", hint: "Check release cadence, end-of-support dates, and how security fixes will be applied." },
    ],
  },
  {
    id: "gap-analysis-table",
    name: "Gap analysis table",
    domain: "requirements",
    difficulty: "practitioner",
    kind: "table",
    purpose:
      "Compares today's operating reality with the target architecture in a way that produces actionable change items. It helps architecture teams move from aspiration to a prioritized delivery backlog.",
    whenToUse:
      "Use this after baseline and target views are stable enough to identify what must be created, changed, or retired.",
    table: {
      columns: ["Area", "Baseline", "Target", "Gap", "Action", "Priority"],
      rows: [
        ["Order status visibility", "Customers see only shipped/not shipped states", "Customers see received, picked, packed, shipped, pickup ready, returned", "Event model and UI components missing", "Introduce canonical order event service and expose status API", "H"],
        ["Inventory accuracy", "Store stock refreshed hourly", "Near real-time stock position by store and warehouse", "No streaming integration from WMS to channel systems", "Implement event-driven inventory updates through Service Bus", "H"],
        ["Returns processing", "Agents re-key return requests into ERP", "Return request created once and shared across all channels", "No common returns workflow or policy service", "Create returns orchestration service with ERP integration", "H"],
        ["Operational reporting", "Finance and operations use separate extracts", "Shared KPI model for fulfilment, margin, and service exceptions", "Data model inconsistent across channel and fulfilment systems", "Define common metrics model in data platform", "M"],
        ["Identity and access", "Legacy portal uses local user accounts", "Role-based access through Entra ID groups", "Legacy application cannot consume federated identity directly", "Front legacy functions with SSO gateway during transition", "M"],
        ["Service monitoring", "Support relies on mailbox alerts and manual checks", "Central dashboards with alert routing and SLA views", "No standard telemetry or runbook ownership", "Adopt Azure Monitor, App Insights, and support runbooks", "H"],
      ],
    },
  },
  {
    id: "migration-roadmap",
    name: "Migration roadmap",
    domain: "technology",
    difficulty: "advanced",
    kind: "table",
    purpose:
      "Sequences the major work packages needed to move from the current state to a stable target state. It is intended to make dependency and outcome thinking visible, not just delivery dates.",
    whenToUse:
      "Use this when leaders need a credible transition path with clear ownership and dependency logic across multiple teams.",
    table: {
      columns: ["Work package", "Wave", "Horizon", "Depends on", "Owner", "Outcome"],
      rows: [
        ["Establish integration backbone on Azure", "Wave 1", "Q4 2026", "Landing zone approval", "Principal Integration Architect", "Common API and event platform ready for pilot flows"],
        ["Implement canonical order event service", "Wave 1", "Q4 2026", "Establish integration backbone on Azure", "Order Platform Product Owner", "Single source of truth for order status updates"],
        ["Pilot real-time inventory for 10 stores", "Wave 2", "Q1 2027", "Implement canonical order event service", "Supply Chain Systems Manager", "Validated stock update pattern and store process changes"],
        ["Replace legacy OMS portal exception screens", "Wave 2", "Q1 2027", "Establish integration backbone on Azure", "Application Modernization Lead", "Service agents work from new workflow screens"],
        ["Roll out returns orchestration nationally", "Wave 3", "Q2 2027", "Pilot real-time inventory for 10 stores", "Head of Customer Experience Technology", "Cross-channel returns processed through one workflow"],
        ["Retire Access returns tool and manual email handoffs", "Wave 4", "Q3 2027", "Roll out returns orchestration nationally", "Retail Operations Manager", "Manual store-side returns handling removed from BAU"],
      ],
    },
  },
  {
    id: "architecture-decision-record",
    name: "Architecture Decision Record (ADR)",
    domain: "governance",
    difficulty: "practitioner",
    kind: "record",
    purpose:
      "Records a material architecture choice with enough context for future teams to understand why it was made. It prevents expensive re-litigation when people, vendors, or priorities change.",
    whenToUse:
      "Use this whenever a decision changes the target architecture, introduces a meaningful trade-off, or constrains future solution options.",
    sections: [
      { label: "ID", value: "ADR-2026-014" },
      { label: "Title", value: "Use Azure Service Bus as the event backbone for omnichannel order updates" },
      { label: "Status", value: "Accepted" },
      {
        label: "Context",
        value:
          "Northwind Retail needs near real-time order and inventory events across Shopify, Dynamics 365, Manhattan WMS, and the new customer notification service. The current point-to-point integrations are brittle and create duplicate transformation logic.",
      },
      {
        label: "Decision",
        value:
          "Adopt Azure Service Bus topics for business event distribution, with API Management for command-style integrations and a shared canonical event contract owned by the integration architecture team.",
      },
      {
        label: "Alternatives considered",
        value:
          "1) Keep existing direct REST calls between systems, 2) use nightly batch synchronization only, 3) adopt Kafka through a separate platform initiative not yet funded for 2026.",
      },
      {
        label: "Consequences",
        value:
          "Positive: decouples publishers and subscribers, improves retry handling, and supports phased migration. Negative: adds platform governance overhead, contract versioning discipline, and new operational runbooks for support teams.",
      },
      { label: "Owner", value: "Elena Marcu, Enterprise Architect" },
      { label: "Date", value: "2026-11-18" },
    ],
  },
  {
    id: "architecture-principles",
    name: "Architecture principles",
    domain: "governance",
    difficulty: "practitioner",
    kind: "table",
    purpose:
      "Expresses a small set of decision rules that teams can apply consistently across programs and solutions. Good principles reduce debate time by making trade-offs explicit before designs diverge.",
    whenToUse:
      "Use this when multiple teams need shared architecture guardrails for design, procurement, and exception handling.",
    table: {
      columns: ["Principle", "Statement", "Rationale", "Implication"],
      rows: [
        ["API before database access", "Systems integrate through governed APIs or events, not direct schema coupling.", "Direct database dependencies slow change and hide accountability for contracts.", "Teams must budget for API or event interfaces before requesting cross-system data access."],
        ["One owner for mastered data", "Each critical data domain has a named system of record and steward.", "Conflicting copies create reconciliation cost and reduce trust in reporting.", "Projects must identify the master for customer, product, and order data before design approval."],
        ["Cloud services by default", "New capabilities should use managed cloud services unless a clear constraint requires another approach.", "Managed services reduce undifferentiated operations work and improve resilience options.", "Solution proposals need an explicit exception case for self-managed infrastructure."],
        ["Security built into the flow", "Identity, audit, and least-privilege controls are part of the design, not added after testing.", "Late security changes are expensive and often weaken delivery confidence.", "Design packs must show access model, logging, and control points before implementation starts."],
        ["Reuse proven patterns", "Teams should start from approved integration, deployment, and observability patterns.", "Pattern reuse improves delivery speed and supportability across the estate.", "Architecture reviews will challenge one-off tooling or bespoke runtime choices without a clear business reason."],
      ],
    },
  },
  {
    id: "governance-checklist",
    name: "Governance checklist",
    domain: "governance",
    difficulty: "beginner",
    kind: "checklist",
    purpose:
      "Provides a lightweight pre-review list so architecture governance can focus on real risks instead of missing basics. It improves the quality of design submissions and exception requests.",
    whenToUse:
      "Use this before an architecture review board, design authority meeting, or material change approval.",
    checklist: [
      { item: "Business outcome is stated clearly", hint: "Link the design to a measurable result such as cycle time, revenue, risk reduction, or compliance improvement." },
      { item: "Scope and assumptions are explicit", hint: "Avoid hidden dependencies by naming what is included, excluded, and assumed to exist already." },
      { item: "Principles and standards are referenced", hint: "Show which enterprise principles and platform standards the design follows or where it needs an exception." },
      { item: "Key decisions are documented", hint: "Capture material trade-offs in ADRs so reviewers can challenge decisions, not guess them." },
      { item: "Security and privacy impacts are assessed", hint: "State data classification, access model, logging, retention, and any regulatory concerns." },
      { item: "Operational ownership is assigned", hint: "Name who runs the service, who supports incidents, and who owns patches and certificates." },
      { item: "Dependencies and sequencing are visible", hint: "Call out vendor lead times, platform prerequisites, and any critical path work packages." },
      { item: "Risks have mitigations and owners", hint: "List the top risks with named owners rather than leaving them as generic concerns." },
      { item: "Success measures are testable", hint: "Define how the team will know the architecture worked after go-live." },
    ],
  },
  {
    id: "risk-register",
    name: "Risk register",
    domain: "governance",
    difficulty: "practitioner",
    kind: "table",
    purpose:
      "Captures architecture and delivery risks in operational terms with owners and mitigations. It is useful when the program needs to make trade-offs consciously rather than discovering them during rollout.",
    whenToUse:
      "Use this throughout the initiative to track the risks that could materially affect architecture outcomes, compliance, or service stability.",
    table: {
      columns: ["Risk", "Category", "Likelihood", "Impact", "Mitigation", "Owner"],
      rows: [
        ["Hourly ERP stock updates cause overselling during peak campaigns", "Operational", "H", "H", "Introduce event-driven stock updates for priority SKUs and hold back promotions until pilot metrics stabilize", "Supply Chain Systems Manager"],
        ["Legacy OMS portal cannot support Entra ID federation without code changes", "Technology", "M", "M", "Use an identity-aware proxy for transition and schedule retirement by Q3 2027", "Application Modernization Lead"],
        ["Customer phone numbers sent to notification provider without retention control", "Privacy", "M", "H", "Apply data minimization, purge policy, and DPO review before production release", "Data Protection Officer"],
        ["Store associates may bypass new pickup process during holiday trading", "Change adoption", "M", "M", "Run pilot in low-complexity stores first and add floor support during week 1 rollout", "Head of Stores"],
        ["Carrier webhook outages create delayed delivery notifications", "External dependency", "M", "M", "Buffer events, retry for 24 hours, and show fallback status in customer portal", "Customer Communications Product Owner"],
        ["Wave 2 funding may be delayed if pilot KPIs are not agreed upfront", "Commercial", "L", "H", "Approve KPI baseline and steering pack before Wave 1 starts", "CTO"],
      ],
    },
  },
];
