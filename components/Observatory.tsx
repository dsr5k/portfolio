import Link from 'next/link';
import { projects } from '@/content/projects';

const labels: Record<string, string> = {
  'ride-operations-lakehouse': 'Lakehouse',
  'ai-invoice-automation': 'AI Invoice',
  ozio: 'Ozio',
  'memory-chip': 'Memory Chip',
  'emergency-sos': 'Emergency SOS',
};

export function Observatory() {
  return <section className="observatory" aria-labelledby="observatory-title">
    <div className="observatory-heading"><div><span className="observatory-kicker">THE SYSTEMS OBSERVATORY</span><h2 id="observatory-title">A map of the work<span>.</span></h2></div><span className="observatory-index">SELECT A PROJECT ↗</span></div>
    <div className="observatory-map">
      <svg className="observatory-lines" viewBox="0 0 560 460" fill="none" aria-hidden="true">
        <circle cx="280" cy="230" r="186"/><circle cx="280" cy="230" r="136"/><circle cx="280" cy="230" r="77"/>
        <path d="M280 44V416M94 230H466M148 98L412 362M412 98L148 362"/>
        <path className="orbit-trace" d="M280 44 A186 186 0 0 1 466 230"/>
        <circle className="map-center" cx="280" cy="230" r="5"/>
      </svg>
      <div className="map-center-label" aria-hidden="true"><span>DSR</span><small>PROJECT INDEX</small></div>
      <nav className="observatory-nodes" aria-label="Explore projects">
        {projects.map((project, index) => <Link href={`/projects/${project.slug}/`} className={`observatory-node node-${index + 1}`} key={project.slug}><span className="node-number">0{index + 1}</span><span className="node-text">{labels[project.slug] ?? project.title}<small>{project.category}</small></span><span className="node-arrow" aria-hidden="true">↗</span></Link>)}
      </nav>
    </div>
    <div className="observatory-caption"><span>AN INTERACTIVE INDEX</span><span>EXPLORE THE CASE STUDIES ↓</span></div>
  </section>;
}
