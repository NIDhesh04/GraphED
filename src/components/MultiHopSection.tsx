import { ArrowRight, CheckCircle2, Pause, Play } from 'lucide-react';
import { useEffect, useState } from 'react';
import { DOMAIN_THEMES } from '../data/graphData';

interface MultiHopSectionProps {
  theme: 'dark' | 'light';
  reducedMotion: boolean;
}

const STEPS = [
  {
    index: 0,
    number: '01',
    title: 'Ask across topics',
    caption: 'GraphED spots both anchor ideas even when they live in different courses.',
  },
  {
    index: 1,
    number: '02',
    title: 'It follows the connections',
    caption: 'Instead of guessing from scattered paragraphs, it walks the labeled links between them.',
  },
  {
    index: 2,
    number: '03',
    title: 'Get the answer and the path',
    caption: 'Every claim comes paired with the exact chain of lectures that connected the dots.',
  },
] as const;

const CHAIN = [
  {
    id: 'py',
    label: 'Python Runtime & GIL',
    domain: 'python' as const,
    note: 'One thread runs bytecode at a time',
    source: 'Python Core · 12:15',
  },
  {
    id: 'wsgi',
    label: 'WSGI Worker Thread',
    domain: 'python' as const,
    note: 'Handles one request per worker',
    source: 'Web Servers PDF · p. 9',
  },
  {
    id: 'orm',
    label: 'Django ORM Connection',
    domain: 'django' as const,
    note: 'Pins one DB connection to the thread',
    source: 'Django Lecture 04 · 19:42',
  },
  {
    id: 'qs',
    label: 'Lazy QuerySet',
    domain: 'django' as const,
    note: 'Runs SQL only when rows are read',
    source: 'Django Lecture 04 · 26:05',
  },
];

const EDGE_LABELS = ['executes synchronously in', 'binds DB connection to', 'defers blocking SQL via'];

export default function MultiHopSection({ theme, reducedMotion }: MultiHopSectionProps) {
  const [activeStep, setActiveStep] = useState<number>(reducedMotion ? 2 : 0);
  const [isPlaying, setIsPlaying] = useState<boolean>(!reducedMotion);

  useEffect(() => {
    if (reducedMotion || !isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev >= 2 ? 0 : prev + 1));
    }, 3200);
    return () => window.clearInterval(timer);
  }, [isPlaying, reducedMotion]);

  return (
    <section
      id="multi-hop"
      className="border-b border-slate-200/80 bg-slate-50/70 py-16 sm:py-24 dark:border-slate-800/80 dark:bg-[#0C121F]"
    >
      <div className="mx-auto max-w-screen-2xl px-5 sm:px-8 lg:px-10 xl:px-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2
              className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-slate-50"
              style={{ textWrap: 'balance' }}
            >
              Answers that connect the dots across topics
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Tough questions bridge separate lectures. Plain text search stops at isolated snippets
              — GraphED follows the links from Topic A to Topic B.
            </p>
          </div>

          {!reducedMotion && (
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              className="inline-flex h-10 items-center gap-2 self-start rounded-lg border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0 cursor-pointer md:self-auto dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  Pause animation
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  Play steps
                </>
              )}
            </button>
          )}
        </div>

        {/* 3 Step Selector Tabs */}
        <div
          role="tablist"
          aria-label="Multi-hop reasoning steps"
          className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-3"
        >
          {STEPS.map((step) => {
            const isCurrent = activeStep === step.index;
            return (
              <button
                key={step.number}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                onClick={() => {
                  setActiveStep(step.index);
                  setIsPlaying(false);
                }}
                className={`rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                  isCurrent
                    ? 'border-teal-500/60 bg-white dark:border-teal-400/50 dark:bg-[#131C2E]'
                    : 'border-slate-200 bg-white/60 hover:bg-white dark:border-slate-800 dark:bg-[#101726]/60 dark:hover:bg-[#101726]'
                }`}
              >
                <div className="flex items-center gap-2 text-xs font-semibold">
                  <span
                    className={`font-mono tabular-nums ${
                      isCurrent
                        ? 'text-teal-600 dark:text-teal-300'
                        : 'text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    {step.number}.
                  </span>
                  <span className="text-slate-950 dark:text-slate-100">{step.title}</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {step.caption}
                </p>
              </button>
            );
          })}
        </div>

        {/* Visual Stage */}
        <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#101726]">
          {/* Question header inside stage */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-5 py-3.5 dark:border-slate-800">
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              “How does <span className={DOMAIN_THEMES.python.textClass}>Python’s runtime</span>{' '}
              affect how <span className={DOMAIN_THEMES.django.textClass}>Django’s ORM</span>{' '}
              behaves?”
            </p>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              2 courses bridged · 3 hops
            </span>
          </div>

          {/* Animated Graph Path */}
          <div className="graph-grid-bg px-5 py-8 sm:px-8 xl:px-10 xl:py-10">
            <div className="grid grid-cols-1 items-center gap-4 lg:grid-cols-7 xl:gap-5">
              {CHAIN.map((item, idx) => {
                const domain = DOMAIN_THEMES[item.domain];
                const isAnchor = idx === 0 || idx === 2;
                const isNodeLit =
                  activeStep === 0 ? isAnchor : activeStep >= 1;
                const isEdgeLit = activeStep >= 1;

                return (
                  <div key={item.id} className="contents">
                    <div
                      className={`rounded-xl border p-4 transition-all duration-300 lg:col-span-1 ${
                        isNodeLit
                          ? `${domain.borderClass} bg-white dark:bg-[#131D30]`
                          : 'border-slate-200/80 bg-white/60 opacity-40 dark:border-slate-800 dark:bg-slate-900/40'
                      }`}
                      style={
                        isNodeLit
                          ? {
                              boxShadow:
                                theme === 'dark'
                                  ? `0 0 0 1px ${domain.hexDark}33, 0 8px 24px -10px ${domain.hexDark}44`
                                  : `0 0 0 1px ${domain.hexLight}25`,
                            }
                          : undefined
                      }
                    >
                      <div className="flex items-center gap-2 text-[11px] font-semibold">
                        <span className={`h-2 w-2 rounded-full ${domain.dotClass}`} aria-hidden="true" />
                        <span className={domain.textClass}>{domain.shortLabel}</span>
                      </div>
                      <p className="mt-1.5 font-display text-sm font-bold text-slate-950 dark:text-white">
                        {item.label}
                      </p>
                      <p className="mt-1 text-xs leading-snug text-slate-600 dark:text-slate-300">
                        {item.note}
                      </p>
                      <p className="mt-2.5 text-[11px] text-slate-500 dark:text-slate-400">
                        {item.source}
                      </p>
                    </div>

                    {idx < EDGE_LABELS.length && (
                      <div className="flex flex-row items-center justify-center gap-2 py-1 lg:col-span-1 lg:flex-col">
                        <span
                          className={`text-center text-[11px] font-medium transition-colors ${
                            isEdgeLit
                              ? 'text-teal-700 dark:text-teal-300'
                              : 'text-slate-400 dark:text-slate-600'
                          }`}
                        >
                          {EDGE_LABELS[idx]}
                        </span>
                        <div className="flex items-center">
                          <div
                            className={`h-0.5 w-8 transition-colors duration-300 lg:w-12 ${
                              isEdgeLit
                                ? 'bg-teal-500 dark:bg-teal-400'
                                : 'bg-slate-300 dark:bg-slate-700'
                            }`}
                          />
                          <ArrowRight
                            className={`-ml-1.5 h-4 w-4 transition-colors duration-300 ${
                              isEdgeLit
                                ? 'text-teal-600 dark:text-teal-400'
                                : 'text-slate-300 dark:text-slate-700'
                            }`}
                            aria-hidden="true"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Step 3 Grounded Result Panel */}
          <div
            className={`border-t border-slate-200 px-5 py-4 transition-opacity duration-300 sm:px-6 dark:border-slate-800 ${
              activeStep === 2
                ? 'bg-teal-500/[0.06] opacity-100 dark:bg-teal-400/[0.08]'
                : 'bg-slate-50/70 opacity-65 dark:bg-[#0D1320]'
            }`}
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="max-w-3xl">
                <div className="flex items-center gap-2 text-xs font-semibold text-teal-800 dark:text-teal-300">
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {activeStep === 2
                      ? 'Grounded answer ready · Path verified across 2 courses'
                      : 'Advance to step 03 to see the connected answer'}
                  </span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                  Because Python executes one thread at a time, traditional Django apps run one
                  request per WSGI worker thread. Django’s ORM matches that design by binding one
                  database connection per thread and evaluating QuerySets lazily so blocking SQL
                  runs only when your view reads the rows.
                </p>
              </div>
              <div className="shrink-0 font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                4 nodes · 3 links
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
