const repo = 'https://github.com/dsr5k/Real-time-ai-lakehouse/blob/main';
export const evidence = {
  pipeline: `${repo}/streaming/spark/pipeline.py`,
  incremental: `${repo}/streaming/spark/incremental.py`,
  warehouse: `${repo}/warehouse/publish.py`,
  readme: `${repo}/README.md`,
  decisions: `${repo}/DECISIONS.md`,
  benchmark: `${repo}/bench/RESULTS.md`,
  image: `${repo}/docs/incident.png`,
};
export const skills = [
  { name: 'Python & PySpark', description: 'Streaming ingestion, validation and reconciliation.', href: evidence.pipeline },
  { name: 'Kafka & Delta Lake', description: 'Checkpointed Kafka ingestion and versioned lake layers.', href: evidence.pipeline },
  { name: 'SQL & DuckDB', description: 'Querying analytical models and publishing a snapshot.', href: evidence.warehouse },
  { name: 'dbt', description: 'Models in the ride-operations analytical pipeline.', href: evidence.readme },
  { name: 'Docker Compose', description: 'Running the local project stack.', href: evidence.readme },
] as const;
export const benchmarkRuns = [
  { cap: '100,000', batches: '11', seconds: '669.29', throughput: '1,494.13', p95: '668.70', files: '23 / 3 / 3' },
  { cap: '500,000', batches: '3', seconds: '709.28', throughput: '1,409.88', p95: '708.22', files: '6 / 3 / 3' },
] as const;
