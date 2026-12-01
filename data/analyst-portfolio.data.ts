import { budgetStudy } from "./budget-analysis.data";
import type { IconName } from "@/components/ui/icon";

export const skillGroups: {
  title: string;
  description: string;
  icon: IconName;
  tools: string[];
}[] = [
  {
    title: "Data analysis & modeling",
    description:
      "Prepare data, compare models, and interpret evaluation results.",
    icon: "chart",
    tools: [
      "Python",
      "SQL",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "XGBoost",
      "PySpark",
    ],
  },
  {
    title: "Dashboards & interfaces",
    description:
      "Make analytical outputs accessible through interactive workspaces.",
    icon: "dashboard",
    tools: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "React Router",
      "Tailwind CSS",
      "Framer Motion",
      "Zustand",
    ],
  },
  {
    title: "Databases & data pipelines",
    description: "Store, trace, and monitor data across repeatable workflows.",
    icon: "database",
    tools: [
      "PostgreSQL",
      "MongoDB Atlas",
      "SQLAlchemy",
      "Redis",
      "Apache Kafka",
      "Apache Airflow",
      "MLflow",
      "Docker",
    ],
  },
  {
    title: "AI workflows & integration",
    description:
      "Connect structured requirements, retrieval, and application logic.",
    icon: "workflow",
    tools: [
      "LangChain",
      "LangGraph",
      "RAG & Agentic Workflows",
      "FastEmbed",
      "Vector Search",
      "FastAPI",
      "Pydantic",
      "REST APIs",
      "Node.js",
      "Express",
      "Socket.IO",
    ],
  },
];

// Business analysis responsibilities and training are taken from the supplied CV.
export const businessAnalysisSkills = [
  "Requirements gathering",
  "Requirements analysis",
  "Functional documentation",
  "Stakeholder collaboration",
];
export const internshipResponsibilities = [
  "Gathered and analysed stakeholder and user requirements for software planning and development.",
  "Translated business requirements into functional documentation for the development team.",
  "Worked with stakeholders and developers to clarify requirements and align software solutions with business objectives.",
];
export const certifications = [
  { title: "IBM AI Engineering", provider: "Coursera", year: "2026" },
  {
    title: "Machine Learning and Deep Learning for Software Engineers",
    provider: "Coursera",
    year: "2026",
  },
];
export const coreAnalysisTools = [
  "Python",
  "SQL",
  "Pandas",
  "NumPy",
  "PostgreSQL",
];
export const predictiveTools = [
  "Scikit-learn",
  "XGBoost",
  "PySpark",
  "MLflow",
  "Apache Kafka",
  "Apache Airflow",
];
export const supportingTools = skillGroups
  .flatMap((group) => group.tools)
  .filter((tool) => ![...coreAnalysisTools, ...predictiveTools].includes(tool));

export const businessIntelligenceTools = ["Power BI", "Power Query", "DAX", "Data modeling", "Time intelligence", "Financial variance analysis"];

export type CaseStudy = {
  kind?: "analytics" | "application";
  category: string;
  context: string;
  contribution: string;
  headline: string;
  summary: string;
  imageIndex: number;
  tools: string[];
  approach: string;
  outcome: string;
  problem: string;
  dataset: string;
  datasetFacts: { label: string; value: string }[];
  findings: { title: string; description: string }[];
  recommendations: string[];
  galleryLabels: string[];
};

export const caseStudies: Record<string, CaseStudy> = {
  "budget-vs-actual": budgetStudy,
  opsyntra: {
    kind: "analytics",
    category: "Customer analytics",
    context: "Local analytics demonstration",
    contribution:
      "Developed the prediction workspace, scikit-learn and PySpark pipelines, and the Kafka-to-PostgreSQL analytics flow.",
    headline: "Customer churn analysis and monitoring",
    summary:
      "A customer churn project using 7,043 Telco records, model evaluation and an interactive reporting workspace.",
    imageIndex: 0,
    tools: ["Python", "SQL", "scikit-learn", "PostgreSQL", "Kafka", "Next.js"],
    approach:
      "Stratified data splits, leakage-aware model selection, and PostgreSQL-backed reporting.",
    outcome: "79.68% churn recall on the saved Random Forest test assessment.",
    problem:
      "Customer retention decisions need a clear view of risk and a reliable path from raw customer profiles to interpretable predictions. Opsyntra explores this problem by connecting churn modeling, individual and CSV predictions, and operational reporting in a local demonstration.",
    dataset:
      "The supplied Telco CSV contains 7,043 customer records and 19 model inputs. Customer identifiers and churn targets are separated from predictors. Missing TotalCharges values are preserved for training-only imputation, and seeded stratified memberships keep model comparisons consistent.",
    datasetFacts: [
      { label: "Customer records", value: "7,043" },
      { label: "Model inputs", value: "19" },
      { label: "Training customers", value: "4,225" },
      { label: "Validation / test", value: "1,409 each" },
    ],
    findings: [
      {
        title: "Churn detection has a trade-off",
        description:
          "The saved Random Forest identified 298 of 374 held-out churners, with 288 false positives. Recall was 79.68% and precision was 50.85%, so a positive prediction needs further business review.",
      },
      {
        title: "Evaluation is separate from monitoring",
        description:
          "Held-out metrics describe a particular saved model. Live monitoring shows predictions and processing activity from historical-data replay; it does not measure current business churn or live accuracy.",
      },
      {
        title: "Traceability supports reliable reporting",
        description:
          "Stable event identities, a persistent inference ledger, and PostgreSQL constraints support replay handling and logical deduplication under at-least-once delivery.",
      },
    ],
    recommendations: [
      "Use predicted risk as a starting point for customer review, with human judgment before any retention action.",
      "Evaluate intervention costs and probability calibration before choosing a business operating threshold; the current threshold optimizes validation F1.",
      "Validate against current, representative customer data and monitor outcomes before considering production use.",
    ],
    galleryLabels: [
      "Customer overview dashboard",
      "Individual customer prediction",
      "Model performance workspace",
      "Live monitoring dashboard",
    ],
  },
  wedahub: {
    category: "Service booking application",
    context: "Team project",
    contribution:
      "Contributed to the service-booking platform, integrated the LangGraph assistant, and connected frontend, backend and booking updates.",
    headline: "Provider discovery and service-booking workflows",
    summary:
      "A team-built platform for finding providers, submitting booking requests and following service status. The assistant collects requirements before confirmation.",
    imageIndex: 11,
    tools: ["React", "MongoDB", "Express", "FastAPI", "LangGraph"],
    approach:
      "Map customer, provider, and administrator journeys into a confirmed booking workflow.",
    outcome:
      "Implemented provider search, booking status updates, reviews, and administrative records.",
    problem:
      "Finding a local service provider involves several decisions: service type, location, reputation, work details, and timing. WedaHub brings these steps into one application and offers a guided conversation that collects requirements before creating a booking request.",
    dataset:
      "WedaHub works with application records: customer and provider accounts, service categories, profiles, reviews, booking requests, and contact messages. These are stored in MongoDB through Mongoose. Optional semantic retrieval searches provider records; this project does not use a reported benchmark dataset or claim a measured booking uplift.",
    datasetFacts: [
      { label: "Data source", value: "Application records" },
      { label: "Database", value: "MongoDB" },
      { label: "User journeys", value: "Customer / provider / admin" },
    ],
    findings: [
      {
        title: "Requirements become explicit",
        description:
          "The assistant collects service, location, date, and work description, then asks for customer confirmation before submitting a pending request.",
      },
      {
        title: "Operations remain visible",
        description:
          "Providers accept or reject requests and mark accepted work completed. Socket.IO events refresh relevant booking lists, while administrative screens expose counts and application records.",
      },
      {
        title: "A request is not a reservation",
        description:
          "The workflow creates a booking request rather than guaranteeing a conflict-free calendar slot. Location matching is text-based, and reviews are not tied to verified completed bookings.",
      },
    ],
    recommendations: [
      "Define booking turnaround and completion measures before evaluating operational improvements.",
      "Consider availability checks and conflict handling before treating pending requests as confirmed calendar reservations.",
      "Validate review eligibility and location relevance before using ratings or search results to make stronger trust claims.",
    ],
    galleryLabels: [
      "Application view 01",
      "Application view 02",
      "Application view 03",
      "Application view 04",
      "Application view 05",
      "Application view 06",
      "Application view 07",
      "Application view 08",
      "Application view 09",
      "Application view 10",
      "Application view 11",
      "AI-assisted provider discovery",
      "Application view 13",
      "Application view 14",
      "Application view 15",
    ],
  },
  voya: {
    category: "AI-assisted planning application",
    context: "Local application demonstration",
    contribution:
      "Developed the React and FastAPI application, document-retrieval workflow, conversation persistence and structured-response validation.",
    headline: "Document-backed travel planning for Sri Lanka",
    summary:
      "A Sri Lanka travel-planning application that combines trip requirements, retrieved reference material and provisional budget allocations.",
    imageIndex: 0,
    tools: ["Python", "React", "FastAPI", "PostgreSQL", "Document RAG"],
    approach:
      "Combine travel context, relevant reference documents, and rule-based planning checks.",
    outcome:
      "Implemented itinerary drafts, account preferences, and persistent planning conversations.",
    problem:
      "Travel planning combines unstructured preferences, budget constraints, and information from multiple references. Voya AI organizes these inputs into provisional itinerary drafts and exposes planning assumptions so users can review and revise the result.",
    dataset:
      "Inputs include trip requests, account preferences, conversation history, and a manually ingested travel knowledge base. PDF, TXT, and Markdown material is extracted and chunked for Pinecone retrieval. PostgreSQL stores accounts and exchanges; separate account-scoped memory supports eligible learning. No published retrieval benchmark or user-impact measurement is established.",
    datasetFacts: [
      { label: "Knowledge inputs", value: "PDF / TXT / Markdown" },
      { label: "Structured storage", value: "PostgreSQL" },
      { label: "Retrieval", value: "Document RAG" },
    ],
    findings: [
      {
        title: "Budgets have clear provenance",
        description:
          "Deterministic arithmetic organizes user-stated caps into planning allocations. These are provisional allowances, not current quotes or guaranteed trip costs.",
      },
      {
        title: "Validation precedes presentation",
        description:
          "The backend checks response structure and selected planning constraints before persisting successful exchanges and delivering validated content to the interface.",
      },
      {
        title: "Retrieved references have limits",
        description:
          "Source titles identify retrieved context, rather than providing claim-level verification. Documents and seasonal references can be outdated, and live bookings or transport availability are not verified.",
      },
    ],
    recommendations: [
      "Confirm current fees, schedules, and availability with the relevant provider before making travel decisions.",
      "Introduce a reviewed retrieval evaluation set before making claims about answer accuracy or search quality.",
      "Keep planning assumptions and budget provenance visible as the application evolves.",
    ],
    galleryLabels: [
      "Travel-planning workspace",
      "Account travel preferences",
      "Account registration",
      "Account sign-in",
    ],
  },
};
