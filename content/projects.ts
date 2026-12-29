export type PortfolioProject = {
  slug: string; title: string; category: string; status: string; summary: string;
  problem: string; solution: string; importance: string; engineering: string[];
  skills: string[]; limitations: string; repository: string; evidence: { label: string; url: string }[];
  privateRepo?: boolean;
};
export const projects: PortfolioProject[] = [
  {
    slug: 'ride-operations-lakehouse', title: 'Ride Operations Lakehouse', category: 'Data Engineering', status: 'Documented local system',
    summary: 'A synthetic ride-event pipeline from Kafka ingestion through quality gates, analytical models, API and dashboard.',
    problem: 'Streaming events need deduplication, validation and recoverable processing before they become useful analytics.',
    solution: 'Kafka to Delta Lake Bronze/Silver/Gold, quarantine, dbt/DuckDB analytics and an API/dashboard.',
    importance: 'Shows how data correctness, replay and failure recovery matter as much as a dashboard.',
    engineering: ['Kafka event ingestion and Delta Lake layers', 'Validation, duplicate handling and quarantine', 'Reconciliation, failure recovery and controlled benchmarks'],
    skills: ['Python', 'PySpark', 'Kafka', 'Delta Lake', 'dbt', 'DuckDB'],
    limitations: 'Local controlled benchmark, not verified production throughput or AWS deployment.',
    repository: 'https://github.com/dsr5k/Real-time-ai-lakehouse',
    evidence: [{label:'README and architecture',url:'https://github.com/dsr5k/Real-time-ai-lakehouse/blob/main/README.md'}, {label:'Benchmark methodology',url:'https://github.com/dsr5k/Real-time-ai-lakehouse/blob/main/bench/RESULTS.md'}]
  },
  {
    slug: 'ai-invoice-automation', title: 'AI Invoice Automation', category: 'AI / Full Stack', status: 'Repository-documented application',
    summary: 'Invoice and receipt processing workflow with AI extraction, expense categorization, reporting and billing integration.',
    problem: 'Manual invoice entry and expense organization consume time and create repetitive bookkeeping work.',
    solution: 'The repository documents upload, Gemini Vision extraction, human review, Supabase persistence, dashboards and Stripe subscription flows.',
    importance: 'Explores how AI extraction can be connected to an editable business workflow rather than presented as a standalone model demo.',
    engineering: ['Next.js application with dashboard and upload flows', 'Supabase Auth, PostgreSQL and private storage described in the README', 'Gemini Vision extraction and Stripe integration described in the README'],
    skills: ['TypeScript', 'Next.js', 'Supabase', 'PostgreSQL', 'Gemini API', 'Stripe'],
    limitations: 'The repository is private; public visitors cannot independently inspect its code. Deployment and end-to-end service operation have not been verified.',
    repository: 'https://github.com/dsr5k/ai-invoice-automation-v1', privateRepo: true,
    evidence: []
  },
  {
    slug: 'ozio', title: 'Ozio — Business Operations Desk', category: 'Business Software / Full Stack', status: 'Source-verified implementation',
    summary: 'A business operations workspace covering invoices, bills, suppliers, approvals, payments, GST views and document ingestion.',
    problem: 'Finance and operations records become fragmented across documents, spreadsheets and disconnected approval steps.',
    solution: 'A React interface backed by Express API routes for operational records, document ingestion and approval workflows.',
    importance: 'Demonstrates designing a connected application around real business entities and workflows, not just isolated UI screens.',
    engineering: ['React and TypeScript multi-view application', 'Express API routes for customers, suppliers, invoices, bills, payments and approvals', 'Document ingestion endpoint and GST summary route'],
    skills: ['React', 'TypeScript', 'Express', 'REST APIs', 'Vite', 'Business workflow modeling'],
    limitations: 'Production deployment, real customer adoption and accounting accuracy are not verified.',
    repository: 'https://github.com/dsr5k/ozio',
    evidence: [{label:'Application views',url:'https://github.com/dsr5k/ozio/blob/main/src/App.tsx'},{label:'API routes',url:'https://github.com/dsr5k/ozio/blob/main/server.ts'}]
  },
  {
    slug: 'memory-chip', title: 'Memory Chip — Learning Capture', category: 'AI / Backend Systems', status: 'Documented MVP',
    summary: 'A web-first learning-memory MVP that captures microphone audio in chunks and processes it asynchronously into study material.',
    problem: 'Capturing, reviewing and finding useful notes from spoken learning sessions takes repeated manual effort.',
    solution: 'A Next.js mic-capture client, FastAPI session/chunk APIs, Celery/Redis processing and storage/search components.',
    importance: 'Connects real-time capture, background processing and retrieval into a useful educational workflow.',
    engineering: ['Browser MediaRecorder chunk capture and session lifecycle', 'FastAPI ingestion, object storage and Celery background jobs', 'PostgreSQL, Qdrant and MinIO local infrastructure'],
    skills: ['Next.js', 'TypeScript', 'Python', 'FastAPI', 'Celery', 'Redis', 'PostgreSQL', 'Qdrant', 'Docker'],
    limitations: 'MVP only: Deepgram is scaffolded, hardware/BLE ingestion is future work and production reliability is not verified.',
    repository: 'https://github.com/dsr5k/memory-chip',
    evidence: [{label:'Architecture and MVP scope',url:'https://github.com/dsr5k/memory-chip/blob/main/README.md'},{label:'Local infrastructure',url:'https://github.com/dsr5k/memory-chip/blob/main/docker-compose.yml'}]
  },
  {
    slug: 'emergency-sos', title: 'Emergency SOS', category: 'Project in preparation', status: 'Awaiting repository code',
    summary: 'Reserved portfolio entry for Emergency SOS; its GitHub repository currently has no committed project files.',
    problem: 'The intended problem statement cannot be established from an empty repository.',
    solution: 'Implementation details will be added after code or documentation is published.',
    importance: 'A safety-related project deserves especially careful documentation of reliability, failure modes and actual tested behavior.',
    engineering: [], skills: [], limitations: 'No code, README, tests or deployment could be verified. This is not presented as a completed or working emergency system.',
    repository: 'https://github.com/dsr5k/emergency-sos', evidence: []
  }
];
