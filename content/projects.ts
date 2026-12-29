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
    summary: 'A receipt upload and AI-assisted expense extraction application with a subscription checkout route.',
    problem: 'Manual invoice entry and expense organization consume time and create repetitive bookkeeping work.',
    solution: 'The code uploads files to Supabase Storage, sends image data to Groq’s vision API and stores extracted expense records. A Stripe checkout route is also present.',
    importance: 'Explores connecting AI-assisted extraction with an expense-record workflow.',
    engineering: ['Next.js application with dashboard and upload flows', 'Authenticated Supabase Storage uploads and expense records', 'Groq vision extraction and Stripe checkout route'],
    skills: ['TypeScript', 'Next.js', 'Supabase', 'PostgreSQL', 'Groq API', 'Stripe'],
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
    limitations: 'The inspected implementation uses local JSON data; production deployment, customer adoption and accounting accuracy are not verified.',
    repository: 'https://github.com/dsr5k/ozio',
    evidence: [{label:'Application views',url:'https://github.com/dsr5k/ozio/blob/main/src/App.tsx'},{label:'API routes',url:'https://github.com/dsr5k/ozio/blob/main/server.ts'}]
  },
  {
    slug: 'memory-chip', title: 'Memory Chip — Learning Capture', category: 'AI / Backend Systems', status: 'Documented MVP',
    summary: 'A web-first MVP that captures microphone audio in chunks and processes it asynchronously into transcripts and basic study outputs.',
    problem: 'Capturing, reviewing and finding useful notes from spoken learning sessions takes repeated manual effort.',
    solution: 'A Next.js mic-capture client, FastAPI session/chunk APIs, Celery/Redis processing and storage/search components.',
    importance: 'Explores how browser capture, asynchronous transcription and session-based retrieval can support learning.',
    engineering: ['Browser MediaRecorder chunk capture and session lifecycle', 'FastAPI ingestion, object storage and Celery background jobs', 'PostgreSQL, Redis, Qdrant and MinIO local infrastructure'],
    skills: ['Next.js', 'TypeScript', 'Python', 'FastAPI', 'Celery', 'Redis', 'PostgreSQL', 'Qdrant', 'Docker'],
    limitations: 'MVP only: summary, relevance and flashcard generation are stubs; Deepgram and hardware/BLE ingestion are future work. Production reliability is not verified.',
    repository: 'https://github.com/dsr5k/memory-chip',
    evidence: [{label:'Architecture and MVP scope',url:'https://github.com/dsr5k/memory-chip/blob/main/README.md'},{label:'Local infrastructure',url:'https://github.com/dsr5k/memory-chip/blob/main/docker-compose.yml'}]
  }
];
