'use client';

import { useEffect, useState } from 'react';

const stages = [
  { title: 'Input', count: '3,640', detail: 'synthetic records in' },
  { title: 'Quarantine', count: '10', detail: 'invalid records quarantined' },
  { title: 'Deduplicate', count: '30', detail: 'duplicates removed' },
  { title: 'Output', count: '3,600', detail: 'unique rides out' },
] as const;

export function PipelineReplay() {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!playing) return;
    if (reducedMotion || step >= stages.length) {
      const timer = window.setTimeout(() => { setStep(stages.length); setPlaying(false); }, 0);
      return () => window.clearTimeout(timer);
    }
    const timer = window.setTimeout(() => setStep(value => value + 1), 650);
    return () => window.clearTimeout(timer);
  }, [playing, reducedMotion, step]);

  function play() {
    if (step === stages.length) setStep(0);
    setPlaying(true);
  }
  function reset() { setPlaying(false); setStep(0); }

  return <section className="wrap section" aria-labelledby="replay-title">
    <div className="section-heading"><div><span className="eyebrow">SYNTHETIC RUN / INTERACTIVE ILLUSTRATION</span><h2 id="replay-title">Replay the pipeline<span className="accent">.</span></h2></div><p>An illustration of the documented synthetic replay, not a live pipeline.</p></div>
    <div className="replay-controls"><button type="button" className="button" onClick={play} disabled={playing}>{playing ? 'Playing…' : step === stages.length ? 'Play again' : 'Play replay'}</button><button type="button" className="replay-reset" onClick={reset}>Reset</button></div>
    <ol className="replay-stages">{stages.map((stage, index) => <li key={stage.title} className={index < step ? 'replay-active' : ''}><span className="eyebrow">0{index + 1} / {stage.title}</span><strong>{stage.count}</strong><span>{stage.detail}</span></li>)}</ol>
    <p className="replay-status" role="status" aria-live="polite">{step === 0 ? 'Ready to replay.' : step === stages.length ? 'Replay complete: 3,600 unique rides.' : `${stages[step - 1].count} ${stages[step - 1].detail}.`}</p>
    <p className="benchmark-note">3,640 records − 10 invalid records − 30 duplicates = 3,600 rides. <a className="evidence-link" href="https://github.com/dsr5k/Real-time-ai-lakehouse/blob/main/scripts/case_report.py">View the case checks ↗</a></p>
  </section>;
}
