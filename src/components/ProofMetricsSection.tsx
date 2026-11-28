import { useEffect, useRef, useState } from 'react';

interface ProofMetricsSectionProps {
  reducedMotion: boolean;
}

interface MetricConfig {
  id: string;
  target: number;
  prefix: string;
  suffix: string;
  headline: string;
  explanation: string;
  comparisonNote: string;
}

const METRICS: MetricConfig[] = [
  {
    id: 'speed',
    target: 5,
    prefix: '~',
    suffix: '×',
    headline: 'Faster answers',
    explanation:
      'Cuts answer time from about 49 seconds down to about 10 seconds compared to heavyweight graph search.',
    comparisonNote: '49s → ~10s average latency',
  },
  {
    id: 'context',
    target: 75,
    prefix: 'Up to ',
    suffix: '%',
    headline: 'Less text to wade through',
    explanation:
      'Sends only the relevant graph neighborhood instead of dumping walls of loosely matched lecture transcripts.',
    comparisonNote: 'Focused context window per question',
  },
  {
    id: 'faithful',
    target: 2,
    prefix: '~',
    suffix: '×',
    headline: 'Far fewer made-up answers',
    explanation:
      'Factual faithfulness roughly doubled, keeping responses anchored to what your instructor actually taught.',
    comparisonNote: 'Verified against lecture ground truth',
  },
];

export default function ProofMetricsSection({ reducedMotion }: ProofMetricsSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hasEntered, setHasEntered] = useState(reducedMotion);
  const [progress, setProgress] = useState(reducedMotion ? 1 : 0);

  useEffect(() => {
    if (reducedMotion) {
      setHasEntered(true);
      setProgress(1);
      return;
    }

    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [reducedMotion]);

  useEffect(() => {
    if (!hasEntered || reducedMotion) return;

    const duration = 900;
    const start = performance.now();
    let frameId = 0;

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // Smooth ease-out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(eased);
      if (t < 1) {
        frameId = window.requestAnimationFrame(step);
      }
    };

    frameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frameId);
  }, [hasEntered, reducedMotion]);

  return (
    <section
      id="proof"
      ref={sectionRef}
      className="border-b border-slate-200/80 py-16 sm:py-24 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-screen-2xl px-5 sm:px-8 lg:px-10 xl:px-12">
        <div className="max-w-2xl">
          <h2
            className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-slate-50"
            style={{ textWrap: 'balance' }}
          >
            Built to be fast, focused, and honest
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Graph structure lets GraphED skip the noise, answer in seconds, and stay faithful to
            your lectures.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {METRICS.map((metric) => {
            const currentVal = Math.max(1, Math.round(metric.target * progress));
            return (
              <div
                key={metric.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-7 dark:border-slate-800 dark:bg-[#101726]"
              >
                <div>
                  <p className="font-display text-4xl font-extrabold tracking-tight text-teal-700 tabular-nums sm:text-5xl dark:text-teal-300">
                    {metric.prefix}
                    {currentVal}
                    {metric.suffix}
                  </p>
                  <h3 className="mt-3 font-display text-lg font-bold text-slate-950 dark:text-white">
                    {metric.headline}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {metric.explanation}
                  </p>
                </div>

                <p className="mt-5 border-t border-slate-200/80 pt-3.5 font-mono text-xs text-slate-500 tabular-nums dark:border-slate-800 dark:text-slate-400">
                  {metric.comparisonNote}
                </p>
              </div>
            );
          })}
        </div>

        <p className="mt-6 text-sm text-slate-500 dark:text-slate-400">
          Tested on 74 questions across 8 hours of Node.js, Python, Flask, and Django lectures.
        </p>
      </div>
    </section>
  );
}
