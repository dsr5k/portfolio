export const site = {
  name: 'Deepak Singh Rajput',
  email: 'connect24deepak@gmail.com',
  github: 'https://github.com/dsr5k',
  linkedin: 'https://www.linkedin.com/in/deepak-k-45a69a319/',
  project: 'https://github.com/dsr5k/Real-time-ai-lakehouse',
};
export const stages = [
  { id: 'ingestion', title: '01 / Ingest', stack: 'Producer → Kafka → Bronze', detail: 'Synthetic ride events enter Kafka and land in a Delta Lake Bronze layer.' },
  { id: 'quality', title: '02 / Validate', stack: 'Validation → Quarantine → Silver', detail: 'Validation separates invalid records into quarantine; accepted records are processed into versioned Silver.' },
  { id: 'model', title: '03 / Model', stack: 'Gold → Parquet → dbt → DuckDB', detail: 'City and hour aggregations move through a Parquet snapshot into dbt and DuckDB.' },
  { id: 'serve', title: '04 / Serve', stack: 'JSON → API → Dashboard', detail: 'The analytical output is published through an API to a dashboard, with Prometheus monitoring.' },
] as const;
