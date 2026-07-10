import type { ContentItem, MetamodelEntity } from "@/types";

export const CONTENT_ITEMS: ContentItem[] = [
  {
    id: "architecture-definition-document",
    name: "Architecture Definition Document",
    group: "deliverable",
    description:
      "A consolidated description of the baseline, target and transition logic for a specific architecture effort. It is the working agreement on what the future state should look like and why.",
    example:
      "For a CRM transformation, the document captures the target capability map, application rationalization choices and the phased rollout approach."
  },
  {
    id: "architecture-requirements-specification",
    name: "Architecture Requirements Specification",
    group: "deliverable",
    description:
      "A structured set of architecture-relevant functional and non-functional requirements. It translates stakeholder concerns into criteria that solution and delivery teams can act on.",
    example:
      "A digital onboarding program documents identity proofing, auditability, latency and data residency requirements in one architecture-owned specification."
  },
  {
    id: "roadmap-and-transition-plan",
    name: "Roadmap and Transition Plan",
    group: "deliverable",
    description:
      "The sequenced view of work packages, dependencies and transition states needed to move from current to target architecture. It turns target-state intent into an execution path.",
    example:
      "A plan shows landing zone setup, integration refactoring and legacy retirement as three linked waves over eighteen months."
  },
  {
    id: "business-footprint-diagram",
    name: "Business Footprint Diagram",
    group: "artifact",
    description:
      "A compact picture of which business units, capabilities and processes are affected by a change. It helps leaders grasp scope quickly without reading a full architecture pack.",
    example:
      "A merger integration footprint highlights customer service, pricing, billing and collections as the functions most impacted in year one."
  },
  {
    id: "application-communication-diagram",
    name: "Application Communication Diagram",
    group: "artifact",
    description:
      "A view showing how application components interact, what interfaces they expose and where critical dependencies sit. It is especially useful for integration-heavy solutions.",
    example:
      "A diagram maps the ecommerce platform, payment gateway, fraud engine and ERP, including event flows and synchronous APIs."
  },
  {
    id: "data-dissemination-diagram",
    name: "Data Dissemination Diagram",
    group: "artifact",
    description:
      "A model of how important data is created, shared, transformed and consumed across the architecture. It exposes duplication, bottlenecks and unclear ownership.",
    example:
      "For customer master data, the diagram shows creation in CRM, propagation to ERP and consumption by analytics and support tooling."
  },
  {
    id: "architecture-building-block",
    name: "Architecture Building Block",
    group: "building-block",
    description:
      "A reusable, solution-neutral definition of a needed capability or service. It describes what must exist without locking the organization into one implementation choice.",
    example:
      "A standard event ingestion capability with requirements for validation, replay support and observability."
  },
  {
    id: "solution-building-block",
    name: "Solution Building Block",
    group: "building-block",
    description:
      "A concrete product, platform service or custom component that realizes one or more architecture building blocks. It ties architecture intent to deployable reality.",
    example:
      "Kafka on a managed cloud service chosen as the implementation for the event ingestion capability."
  },
  {
    id: "architecture-repository",
    name: "Architecture Repository",
    group: "repository",
    description:
      "The curated store of architecture outputs, standards, reference material and governance records. It exists to support reuse and informed decision-making, not simply to archive documents.",
    example:
      "An internal portal where architects find approved patterns, domain maps, review records and current-state landscapes."
  },
  {
    id: "architecture-landscape",
    name: "Architecture Landscape",
    group: "repository",
    description:
      "The current and planned picture of the organization across business, data, application and technology layers. It gives teams a shared understanding of what exists now and what is changing.",
    example:
      "A landscape view shows which customer applications are strategic, which are tolerated and which are marked for retirement."
  },
  {
    id: "standards-information-base",
    name: "Standards Information Base",
    group: "repository",
    description:
      "The catalog of approved standards, preferred products, lifecycle status and usage conditions. It helps projects make fast choices without re-running every evaluation.",
    example:
      "The catalog marks one API gateway as strategic, another as tolerated and lists the conditions for using each."
  },
  {
    id: "governance-log",
    name: "Governance Log",
    group: "repository",
    description:
      "The running record of architecture decisions, reviews, exceptions and follow-up actions. It creates accountability and prevents the same debate from restarting every quarter.",
    example:
      "A log entry records approval of temporary dual-running during ERP migration, with owner, expiry date and review checkpoint."
  },
  {
    id: "reference-library",
    name: "Reference Library",
    group: "reference",
    description:
      "A reusable collection of patterns, example architectures, glossaries and external reference material that supports consistent design. It helps teams start from proven thinking instead of a blank page.",
    example:
      "The library includes a standard event-driven integration pattern, a zero-trust reference design and sample decision records."
  },
  {
    id: "reference-architecture",
    name: "Reference Architecture",
    group: "reference",
    description:
      "A reusable target pattern for a recurring problem space, expressed clearly enough for teams to adapt. It standardizes direction while leaving room for context-specific implementation.",
    example:
      "A reference architecture for multi-country SaaS integration defines identity, master data, API and reporting patterns for each rollout."
  }
];

export const METAMODEL: MetamodelEntity[] = [
  {
    id: "stakeholder",
    name: "Stakeholder",
    domain: "governance",
    description: "A person or group with an interest in the architecture and its outcomes.",
    links: ["concern", "viewpoint", "requirement"],
    example: "The CFO sponsoring a cost-reduction program."
  },
  {
    id: "concern",
    name: "Concern",
    domain: "governance",
    description: "A specific issue or question that matters to one or more stakeholders.",
    links: ["viewpoint", "requirement", "principle"],
    example: "Whether cloud migration will reduce run costs without breaching residency rules."
  },
  {
    id: "viewpoint",
    name: "Viewpoint",
    domain: "governance",
    description: "A reusable lens that defines how to present architecture information for a set of concerns.",
    links: ["view", "requirement"],
    example: "A security viewpoint for showing trust boundaries, controls and identity flows."
  },
  {
    id: "view",
    name: "View",
    domain: "governance",
    description: "A concrete architecture representation created using a viewpoint to answer stakeholder concerns.",
    links: ["capability", "process", "application-component"],
    example: "A payments integration diagram used at design review."
  },
  {
    id: "requirement",
    name: "Requirement",
    domain: "requirements",
    description: "A stated need or constraint that the architecture and implementation must satisfy.",
    links: ["principle", "work-package", "application-component", "technology-component"],
    example: "Customer data must be encrypted at rest in all target platforms."
  },
  {
    id: "principle",
    name: "Principle",
    domain: "governance",
    description: "A durable rule that guides architecture decisions and trade-offs.",
    links: ["capability", "application-component", "technology-component"],
    example: "Buy before build for commodity business capabilities."
  },
  {
    id: "capability",
    name: "Capability",
    domain: "business",
    description: "An ability the enterprise needs in order to achieve a business outcome.",
    links: ["process", "requirement", "work-package"],
    example: "Omnichannel order fulfillment."
  },
  {
    id: "process",
    name: "Process",
    domain: "business",
    description: "A structured sequence of activities that realizes or supports a business capability.",
    links: ["application-component", "data-entity", "work-package"],
    example: "Handle customer return and refund."
  },
  {
    id: "data-entity",
    name: "Data Entity",
    domain: "data",
    description: "A meaningful business information object that must be managed consistently.",
    links: ["requirement", "application-component"],
    example: "Customer account."
  },
  {
    id: "application-component",
    name: "Application Component",
    domain: "application",
    description: "A deployable software component or service that supports business processes and handles data.",
    links: ["data-entity", "technology-component", "work-package"],
    example: "Order orchestration service."
  },
  {
    id: "technology-component",
    name: "Technology Component",
    domain: "technology",
    description: "A platform or infrastructure element that hosts or enables application components.",
    links: ["work-package", "requirement"],
    example: "Managed Kubernetes cluster."
  },
  {
    id: "work-package",
    name: "Work Package",
    domain: "requirements",
    description: "A planned chunk of implementation effort created to realize requirements and architecture change.",
    links: ["requirement", "application-component", "technology-component"],
    example: "Migrate customer-facing APIs to the new integration platform in wave two."
  }
];
