import { ArrowRight, ChevronDown, ExternalLink, FileText, X } from 'lucide-react';
import { useState } from 'react';

const PIPELINE_STAGES = [
  {
    step: '01',
    title: 'Ingest',
    tool: 'YouTube + PDF parser',
    detail: 'Extracts transcripts, slide text, and timestamps.',
  },
  {
    step: '02',
    title: 'Map concepts',
    tool: 'Gemini',
    detail: 'Identifies entities, prerequisites, and labeled links.',
  },
  {
    step: '03',
    title: 'Store & group',
    tool: 'Neo4j',
    detail: 'Organizes concepts into isolated course modules.',
  },
  {
    step: '04',
    title: 'Traverse & answer',
    tool: 'FastAPI',
    detail: 'Walks relevant hops and sends minimal context to Gemini.',
  },
  {
    step: '05',
    title: 'Show the path',
    tool: 'React + D3.js',
    detail: 'Streams grounded answers beside the interactive graph.',
  },
] as const;

const TECH_STACK = [
  { name: 'FastAPI', role: 'Backend API & query router' },
  { name: 'Neo4j', role: 'Graph database & module boundaries' },
  { name: 'React', role: 'Interactive study workspace' },
  { name: 'D3.js', role: 'Force-directed graph visualization' },
  { name: 'Gemini', role: 'Concept extraction & grounded answers' },
] as const;

function StackIcon({ name }: { name: string }) {
  switch (name) {
    case 'FastAPI':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-teal-600 dark:text-teal-400" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path d="M13 6.5L8.5 13h3.5l-1 4.5 4.5-6.5H12l1-4.5z" fill="currentColor" />
        </svg>
      );
    case 'Neo4j':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-sky-600 dark:text-sky-400" aria-hidden="true">
          <circle cx="7" cy="12" r="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="17" cy="7" r="2.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="17" cy="17" r="2.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <line x1="9.7" y1="10.7" x2="14.7" y2="8.2" stroke="currentColor" strokeWidth="1.6" />
          <line x1="9.7" y1="13.3" x2="14.7" y2="15.8" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case 'React':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-cyan-600 dark:text-cyan-400" aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.8"
            transform="rotate(60 12 12)"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.8"
            transform="rotate(120 12 12)"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      );
    case 'D3.js':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-amber-600 dark:text-amber-400" aria-hidden="true">
          <path
            d="M4 6h4.5a6 6 0 0 1 0 12H4V6z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M14 6h4a2.5 2.5 0 0 1 0 5h-2.5H18a2.8 2.8 0 0 1 0 5.6H14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-violet-600 dark:text-violet-400" aria-hidden="true">
          <path
            d="M12 3c1.2 4.8 4.2 7.8 9 9-4.8 1.2-7.8 4.2-9 9-1.2-4.8-4.2-7.8-9-9 4.8-1.2 7.8-4.2 9-9z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export default function ArchitectureSection() {
  const [expanded, setExpanded] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);

  return (
    <section
      id="architecture"
      className="border-b border-slate-200/80 py-12 sm:py-16 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-screen-2xl px-5 sm:px-8 lg:px-10 xl:px-12">
        <div className="rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#101726]">
          {/* Compact collapsible header (visually secondary) */}
          <button
            type="button"
            aria-expanded={expanded}
            onClick={() => setExpanded((prev) => !prev)}
            className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-slate-50 sm:px-6 sm:py-5 cursor-pointer dark:hover:bg-slate-900/50"
          >
            <div>
              <h2 className="font-display text-lg font-bold text-slate-950 sm:text-xl dark:text-slate-100">
                For the technically curious
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Inspect the full-stack graph architecture, engineering stack, repository, and
                evaluation report.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 whitespace-nowrap shrink-0 dark:text-teal-300">
              {expanded ? 'Hide details' : 'View stack & architecture'}
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  expanded ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </span>
          </button>

          {expanded && (
            <div className="border-t border-slate-200 px-5 py-6 sm:px-6 dark:border-slate-800">
              {/* Architecture flow */}
              <div>
                <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  System architecture pipeline
                </h3>
                <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-5">
                  {PIPELINE_STAGES.map((stage, idx) => (
                    <div
                      key={stage.step}
                      className="relative flex flex-col justify-between rounded-lg border border-slate-200 bg-slate-50/75 p-3.5 dark:border-slate-800 dark:bg-[#0C121F]"
                    >
                      <div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-mono font-semibold text-teal-700 tabular-nums dark:text-teal-300">
                            {stage.step}
                          </span>
                          {idx < PIPELINE_STAGES.length - 1 && (
                            <ArrowRight
                              className="hidden h-3.5 w-3.5 text-slate-400 md:block dark:text-slate-600"
                              aria-hidden="true"
                            />
                          )}
                        </div>
                        <p className="mt-2 font-display text-sm font-bold text-slate-950 dark:text-white">
                          {stage.title}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                          {stage.detail}
                        </p>
                      </div>
                      <p className="mt-3 font-mono text-[11px] font-medium text-slate-700 dark:text-slate-300">
                        {stage.tool}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack Strip */}
              <div className="mt-6 border-t border-slate-200/80 pt-6 dark:border-slate-800">
                <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Built with
                </h3>
                <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-5">
                  {TECH_STACK.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center gap-2.5 rounded-lg border border-slate-200/80 bg-white px-3 py-2.5 dark:border-slate-800 dark:bg-[#0D1423]"
                    >
                      <StackIcon name={item.name} />
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-slate-950 dark:text-white">
                          {item.name}
                        </p>
                        <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                          {item.role}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Repo & Technical Report Links */}
              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-200/80 pt-5 dark:border-slate-800">
                <a
                  href="https://github.com/nidheshsoni"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 whitespace-nowrap dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
                >
                  View GitHub repository
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => setReportOpen(true)}
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-teal-500/40 bg-teal-500/[0.08] px-4 text-xs font-semibold text-teal-800 transition-colors hover:bg-teal-500/15 whitespace-nowrap cursor-pointer dark:border-teal-400/40 dark:bg-teal-400/10 dark:text-teal-200 dark:hover:bg-teal-400/20"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  Read the technical report
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* In-app Technical Report Summary Modal */}
      {reportOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="tech-report-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
          onClick={() => setReportOpen(false)}
        >
          <div
            className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#101726]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
              <div>
                <h3
                  id="tech-report-title"
                  className="font-display text-xl font-bold text-slate-950 dark:text-white"
                >
                  GraphED — Engineering & Evaluation Summary
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Nidhesh Soni · Mohit Sharma · Guided by Dr. Amit Sinhal · JK Lakshmipat University, IET
                </p>
              </div>
              <button
                type="button"
                aria-label="Close technical report"
                onClick={() => setReportOpen(false)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              <div>
                <h4 className="font-display text-sm font-bold text-slate-950 dark:text-white">
                  1. Problem solved
                </h4>
                <p className="mt-1">
                  Standard retrieval chatbots split lectures into flat text chunks and match words by
                  surface similarity. That breaks whenever one term means different things across
                  courses, or when answering requires connecting concepts taught in separate sessions.
                </p>
              </div>

              <div>
                <h4 className="font-display text-sm font-bold text-slate-950 dark:text-white">
                  2. Graph-first architecture
                </h4>
                <p className="mt-1">
                  GraphED ingests YouTube lectures and PDFs via FastAPI, uses Gemini to extract
                  concepts and labeled relationships, and stores them inside Neo4j grouped by course
                  module. At query time, GraphED locates the relevant course neighborhood, follows
                  multi-hop links across topics, and streams both the grounded answer and the
                  interactive D3.js path back to React.
                </p>
              </div>

              <div>
                <h4 className="font-display text-sm font-bold text-slate-950 dark:text-white">
                  3. Evaluation highlights (74 questions · 8 hours of lectures)
                </h4>
                <ul className="mt-2 space-y-1.5 text-xs sm:text-sm">
                  <li>
                    • <strong>Response speed:</strong> ~5× faster than heavyweight graph retrieval
                    (49 seconds reduced to ~10 seconds per question).
                  </li>
                  <li>
                    • <strong>Context efficiency:</strong> Up to 75% less prompt text sent per query,
                    cutting noise and token overhead.
                  </li>
                  <li>
                    • <strong>Grounded faithfulness:</strong> Roughly 2× improvement in factual
                    alignment across Node.js, Python, Flask, and Django lectures.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
