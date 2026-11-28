import { AlertCircle, CheckCircle2, Loader2, Lock, RotateCcw, Send } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  DEMO_SCENARIOS,
  DOMAIN_THEMES,
  DemoScenario,
  DomainId,
} from '../data/graphData';

export type SubjectId = DomainId | 'cross-topic';

interface LiveDemoSectionProps {
  theme: 'dark' | 'light';
  reducedMotion: boolean;
  inputRef: React.RefObject<HTMLInputElement | null>;
}

const SUBJECT_OPTIONS: Array<{
  id: SubjectId;
  label: string;
  dotClass: string;
}> = [
  { id: 'django', label: 'Django', dotClass: DOMAIN_THEMES.django.dotClass },
  { id: 'ml', label: 'Machine Learning', dotClass: DOMAIN_THEMES.ml.dotClass },
  { id: 'graphics', label: '3D Graphics', dotClass: DOMAIN_THEMES.graphics.dotClass },
  { id: 'python', label: 'Python', dotClass: DOMAIN_THEMES.python.dotClass },
  { id: 'node', label: 'Node.js', dotClass: DOMAIN_THEMES.node.dotClass },
  { id: 'cross-topic', label: 'Cross-topic', dotClass: 'bg-teal-500 dark:bg-violet-400' },
];

const SAMPLE_BUTTONS: Array<{
  key: string;
  label: string;
  question: string;
  defaultSubject: SubjectId;
}> = [
  {
    key: 'simple',
    label: 'Simple question',
    question: 'How does Express handle middleware in Node.js?',
    defaultSubject: 'node',
  },
  {
    key: 'ambiguous',
    label: 'Same word, different meaning',
    question: 'What is a Model?',
    defaultSubject: 'django',
  },
  {
    key: 'multihop',
    label: 'Cross-topic multi-hop',
    question: "How does Python's runtime affect how Django's ORM behaves?",
    defaultSubject: 'cross-topic',
  },
];

interface ApiAskResponse {
  question: string;
  subject: SubjectId;
  contextDomain: DomainId;
  fencedDomains: DomainId[];
  answer: string;
  codeSnippet?: string;
  nodes: DemoScenario['nodes'];
  edges: DemoScenario['edges'];
  sources: string[];
  responseTimeLabel: string;
  contextSavedLabel: string;
  inScope: boolean;
}

export default function LiveDemoSection({
  theme,
  reducedMotion,
  inputRef,
}: LiveDemoSectionProps) {
  const [activeSubject, setActiveSubject] = useState<SubjectId>('django');
  const [activeSampleKey, setActiveSampleKey] = useState<string>('ambiguous');
  const [currentQuestion, setCurrentQuestion] = useState<string>(
    DEMO_SCENARIOS.ambiguous_django.question
  );
  const [scenario, setScenario] = useState<DemoScenario>(DEMO_SCENARIOS.ambiguous_django);
  const [queryInput, setQueryInput] = useState('');
  const [streamedText, setStreamedText] = useState(DEMO_SCENARIOS.ambiguous_django.answer);
  const [isLoading, setIsLoading] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [litNodeCount, setLitNodeCount] = useState(DEMO_SCENARIOS.ambiguous_django.nodes.length);
  const [focusedNodeId, setFocusedNodeId] = useState<string>(
    DEMO_SCENARIOS.ambiguous_django.nodes[1]?.id ?? ''
  );

  const streamTimerRef = useRef<number | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const clearStreamTimer = () => {
    if (streamTimerRef.current !== null) {
      window.clearInterval(streamTimerRef.current);
      streamTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      clearStreamTimer();
      abortRef.current?.abort();
    };
  }, []);

  const revealAnswer = (nextScenario: DemoScenario) => {
    clearStreamTimer();
    setScenario(nextScenario);
    setFocusedNodeId(nextScenario.nodes[nextScenario.nodes.length - 1]?.id ?? '');

    if (reducedMotion) {
      setStreamedText(nextScenario.answer);
      setLitNodeCount(nextScenario.nodes.length);
      setIsStreaming(false);
      return;
    }

    const words = nextScenario.answer.split(' ');
    let idx = 0;
    setStreamedText('');
    setLitNodeCount(1);
    setIsStreaming(true);

    streamTimerRef.current = window.setInterval(() => {
      idx += 3;
      const clamped = Math.min(words.length, idx);
      setStreamedText(words.slice(0, clamped).join(' '));
      const progressRatio = clamped / Math.max(1, words.length);
      const nodesVisible = Math.max(
        1,
        Math.min(nextScenario.nodes.length, Math.ceil(progressRatio * nextScenario.nodes.length))
      );
      setLitNodeCount(nodesVisible);

      if (clamped >= words.length) {
        clearStreamTimer();
        setIsStreaming(false);
      }
    }, 28);
  };

  const askGemini = async (question: string, subject: SubjectId) => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    clearStreamTimer();
    setCurrentQuestion(question);
    setErrorMessage(null);
    setIsLoading(true);
    setIsStreaming(false);
    setLitNodeCount(0);

    try {
      const response = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, subject }),
        signal: controller.signal,
      });

      const payload = (await response.json()) as ApiAskResponse & { error?: string };

      if (!response.ok) {
        throw new Error(payload.error || `Request failed with status ${response.status}`);
      }

      const nextScenario: DemoScenario = {
        id: `live-${Date.now()}`,
        category:
          subject === 'cross-topic'
            ? 'Multi-hop'
            : question.toLowerCase().includes('model')
              ? 'Same word, different meaning'
              : 'Simple',
        question: payload.question,
        contextDomain: payload.contextDomain,
        fencedDomains: payload.fencedDomains,
        answer: payload.answer,
        codeSnippet: payload.codeSnippet,
        nodes: payload.nodes,
        edges: payload.edges,
        sources: payload.sources,
        responseTimeLabel: payload.responseTimeLabel,
        contextSavedLabel: payload.contextSavedLabel,
      };

      setIsLoading(false);
      revealAnswer(nextScenario);
    } catch (err: unknown) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        return;
      }
      setIsLoading(false);
      setIsStreaming(false);
      setErrorMessage(
        err instanceof Error ? err.message : 'Unable to reach Gemini right now. Please try again.'
      );
    }
  };

  const handleSampleClick = (sample: (typeof SAMPLE_BUTTONS)[number]) => {
    setActiveSampleKey(sample.key);
    // If clicking "What is a Model?", preserve Django/ML/Graphics if already selected; otherwise switch to Django
    const nextSubject: SubjectId =
      sample.key === 'ambiguous' &&
      (activeSubject === 'django' || activeSubject === 'ml' || activeSubject === 'graphics')
        ? activeSubject
        : sample.defaultSubject;

    setActiveSubject(nextSubject);
    void askGemini(sample.question, nextSubject);
  };

  const handleSubjectSwitch = (subject: SubjectId) => {
    setActiveSubject(subject);
    void askGemini(currentQuestion, subject);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = queryInput.trim();
    if (!trimmed) return;
    setActiveSampleKey('custom');
    setQueryInput('');
    void askGemini(trimmed, activeSubject);
  };

  const activeDomain =
    activeSubject === 'cross-topic'
      ? DOMAIN_THEMES[scenario.contextDomain]
      : DOMAIN_THEMES[activeSubject];
  const focusedNode = scenario.nodes.find((n) => n.id === focusedNodeId) ?? scenario.nodes[0];

  return (
    <section
      id="demo"
      className="border-b border-slate-200/80 bg-slate-50/70 py-16 sm:py-24 dark:border-slate-800/80 dark:bg-[#0C121F]"
    >
      <div className="mx-auto max-w-screen-2xl px-5 sm:px-8 lg:px-10 xl:px-12">
        <div className="max-w-2xl">
          <h2
            className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-slate-50"
            style={{ textWrap: 'balance' }}
          >
            Try GraphED on a live course graph
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Pick a subject and ask anything. Switch between Django, Machine Learning, and 3D
            Graphics on the same question to watch Gemini stay strictly inside that course.
          </p>
        </div>

        {/* 3 Clickable Sample Question Triggers */}
        <div className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-3">
          {SAMPLE_BUTTONS.map((btn) => {
            const isActive = activeSampleKey === btn.key;

            return (
              <button
                key={btn.key}
                type="button"
                onClick={() => handleSampleClick(btn)}
                className={`rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                  isActive
                    ? 'border-teal-500/60 bg-white dark:border-teal-400/50 dark:bg-[#131C2E]'
                    : 'border-slate-200 bg-white/75 hover:bg-white dark:border-slate-800 dark:bg-[#101726]/70 dark:hover:bg-[#101726]'
                }`}
              >
                <span className="block text-xs font-semibold text-teal-700 dark:text-teal-300">
                  {btn.label}
                </span>
                <span className="mt-1.5 block text-sm font-semibold text-slate-950 dark:text-slate-100">
                  “{btn.question}”
                </span>
              </button>
            );
          })}
        </div>

        {/* Embedded Split Workspace: Chat Left + Mini Graph Right */}
        <div className="mt-6 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Chat Panel */}
          <div className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white lg:col-span-7 dark:border-slate-800 dark:bg-[#101726]">
            {/* Always-Visible Subject Context Switcher */}
            <div className="border-b border-slate-200 px-4 py-3 sm:px-5 dark:border-slate-800">
              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300 whitespace-nowrap">
                  Active subject:
                </span>

                <div
                  role="group"
                  aria-label="Choose active course subject"
                  className="flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-slate-100/90 p-1 dark:border-slate-700/80 dark:bg-slate-900"
                >
                  {SUBJECT_OPTIONS.map((subj) => {
                    const isSelected = activeSubject === subj.id;
                    return (
                      <button
                        key={subj.id}
                        type="button"
                        onClick={() => handleSubjectSwitch(subj.id)}
                        className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isSelected
                            ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-800 dark:text-white'
                            : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                        }`}
                      >
                        <span
                          className={`h-2 w-2 rounded-full shrink-0 ${subj.dotClass}`}
                          aria-hidden="true"
                        />
                        {subj.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Conversation body */}
            <div className="flex-1 space-y-5 p-4 sm:p-6">
              {/* User Question Bubble */}
              <div className="flex justify-end">
                <div className="max-w-[85%] rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-medium text-white dark:bg-slate-800 dark:text-slate-100">
                  {currentQuestion}
                </div>
              </div>

              {/* Error State */}
              {errorMessage && (
                <div
                  role="alert"
                  className="rounded-xl border border-rose-500/40 bg-rose-500/[0.07] p-4 text-sm text-rose-800 dark:border-rose-400/35 dark:bg-rose-500/10 dark:text-rose-200"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <div>
                        <p className="font-semibold">Could not generate answer</p>
                        <p className="mt-1 text-xs leading-relaxed opacity-90">{errorMessage}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => void askGemini(currentQuestion, activeSubject)}
                      className="inline-flex h-8 items-center gap-1.5 rounded-md border border-rose-500/40 bg-white/80 px-2.5 text-xs font-semibold text-rose-800 hover:bg-white whitespace-nowrap shrink-0 cursor-pointer dark:bg-slate-900 dark:text-rose-200"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      Retry
                    </button>
                  </div>
                </div>
              )}

              {/* Loading / GraphED Answer Bubble */}
              {!errorMessage && (
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-display font-bold text-slate-950 dark:text-white">
                      GraphED
                    </span>
                    <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                      ·
                    </span>
                    <span className={activeDomain.textClass}>
                      {activeSubject === 'cross-topic' ? 'Cross-topic path' : activeDomain.label}
                    </span>
                    {!isLoading && (
                      <>
                        <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                          ·
                        </span>
                        <span className="font-mono text-slate-500 tabular-nums dark:text-slate-400">
                          {scenario.responseTimeLabel}
                        </span>
                        <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                          ·
                        </span>
                        <span className="text-teal-700 dark:text-teal-300">
                          {scenario.contextSavedLabel}
                        </span>
                      </>
                    )}
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-slate-50/75 p-4 dark:border-slate-800 dark:bg-[#0D1423]">
                    {isLoading ? (
                      <div className="flex items-center gap-3 py-4 text-sm text-slate-600 dark:text-slate-300">
                        <Loader2
                          className="h-4 w-4 animate-spin text-teal-600 dark:text-teal-400"
                          aria-hidden="true"
                        />
                        <span>
                          Scoping graph to{' '}
                          <strong className="font-semibold text-slate-900 dark:text-white">
                            {activeSubject === 'cross-topic'
                              ? 'connected backend courses'
                              : activeDomain.label}
                          </strong>{' '}
                          and asking Gemini…
                        </span>
                      </div>
                    ) : (
                      <>
                        <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                          {streamedText}
                          {isStreaming && (
                            <span
                              aria-hidden="true"
                              className="ml-1 inline-block h-4 w-1.5 translate-y-0.5 bg-teal-500"
                            />
                          )}
                        </p>

                        {scenario.codeSnippet && !isStreaming && (
                          <pre className="mt-3 overflow-x-auto rounded-lg border border-slate-200 bg-slate-950 px-3.5 py-2.5 font-mono text-xs leading-relaxed text-teal-200 dark:border-slate-800">
                            <code>{scenario.codeSnippet}</code>
                          </pre>
                        )}

                        {/* Grounded Lecture Sources */}
                        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-slate-200/80 pt-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                          <span className="inline-flex items-center gap-1 font-semibold text-teal-700 dark:text-teal-300">
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            Sources:
                          </span>
                          {scenario.sources.map((src, i) => (
                            <span key={`${src}-${i}`}>
                              {src}
                              {i < scenario.sources.length - 1 ? ' ·' : ''}
                            </span>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Interactive Input Form */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-slate-200 p-3.5 sm:px-5 dark:border-slate-800"
            >
              <label htmlFor="demo-question-input" className="sr-only">
                Ask a question scoped to the selected subject
              </label>
              <input
                ref={inputRef}
                id="demo-question-input"
                type="text"
                value={queryInput}
                onChange={(e) => setQueryInput(e.target.value)}
                disabled={isLoading}
                placeholder={`Ask anything inside ${
                  activeSubject === 'cross-topic' ? 'Cross-topic' : activeDomain.label
                } (e.g. "What is a Model?")`}
                className="h-11 flex-1 rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-500 focus:outline-none disabled:opacity-60 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
              />
              <button
                type="submit"
                disabled={isLoading || !queryInput.trim()}
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-lg bg-teal-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap shrink-0 cursor-pointer dark:bg-teal-400 dark:text-slate-950 dark:hover:bg-teal-300"
              >
                {isLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Send className="h-4 w-4" aria-hidden="true" />
                )}
                Ask
              </button>
            </form>
          </div>

          {/* Right Panel: Mini Reasoning Graph showing the exact path */}
          <div className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white lg:col-span-5 dark:border-slate-800 dark:bg-[#101726]">
            <div className="flex items-center justify-between gap-2 border-b border-slate-200 px-4 py-3 sm:px-5 dark:border-slate-800">
              <div>
                <h3 className="font-display text-sm font-bold text-slate-950 dark:text-white">
                  Path followed
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Click any node to inspect its lecture source
                </p>
              </div>
              <span className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                {isLoading ? 'Tracing…' : `${scenario.nodes.length} nodes`}
              </span>
            </div>

            <div className="graph-grid-bg flex-1 p-5">
              {isLoading ? (
                <div className="space-y-3 py-2">
                  {[0, 1, 2].map((skeleton) => (
                    <div
                      key={skeleton}
                      className="h-12 rounded-lg border border-slate-200/80 bg-white/70 dark:border-slate-800 dark:bg-slate-900/60"
                    />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-stretch">
                  {scenario.nodes.map((node, index) => {
                    const domain = DOMAIN_THEMES[node.domain] ?? DOMAIN_THEMES.django;
                    const isLit = index < litNodeCount;
                    const isFocused = focusedNode?.id === node.id;
                    const outgoing =
                      scenario.edges.find((e) => e.from === node.id) ??
                      (index < scenario.nodes.length - 1
                        ? {
                            from: node.id,
                            to: scenario.nodes[index + 1].id,
                            label: 'connects to',
                          }
                        : undefined);

                    return (
                      <div key={node.id} className="flex flex-col">
                        <button
                          type="button"
                          onClick={() => setFocusedNodeId(node.id)}
                          className={`flex items-center justify-between gap-3 rounded-lg border px-3.5 py-3 text-left transition-all duration-200 cursor-pointer ${
                            isLit
                              ? isFocused
                                ? `${domain.borderClass} bg-white dark:bg-[#152036]`
                                : 'border-slate-300/90 bg-white/95 hover:border-teal-500/40 dark:border-slate-700 dark:bg-[#131C2E]'
                              : 'border-slate-200/70 bg-white/40 opacity-35 dark:border-slate-800 dark:bg-slate-900/40'
                          }`}
                          style={
                            isLit && isFocused
                              ? {
                                  boxShadow:
                                    theme === 'dark'
                                      ? `0 0 0 1px ${domain.hexDark}55`
                                      : `0 0 0 1px ${domain.hexLight}44`,
                                }
                              : undefined
                          }
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span
                              className={`h-2.5 w-2.5 rounded-full shrink-0 ${domain.dotClass}`}
                              aria-hidden="true"
                            />
                            <span className="truncate text-sm font-semibold text-slate-950 dark:text-slate-100">
                              {node.label}
                            </span>
                          </div>
                          <span className={`text-xs font-medium shrink-0 ${domain.textClass}`}>
                            {domain.shortLabel}
                          </span>
                        </button>

                        {outgoing && index < scenario.nodes.length - 1 && (
                          <div className="ml-5 flex items-center gap-2.5 py-1.5">
                            <span
                              aria-hidden="true"
                              className={`h-5 w-0.5 transition-colors ${
                                index + 1 < litNodeCount
                                  ? 'bg-teal-500 dark:bg-teal-400'
                                  : 'bg-slate-300 dark:bg-slate-700'
                              }`}
                            />
                            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                              {outgoing.label}
                            </span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Fenced-off domains indicator */}
              {!isLoading && scenario.fencedDomains.length > 0 && (
                <div className="mt-5 rounded-lg border border-dashed border-slate-300 bg-slate-100/70 px-3.5 py-2.5 dark:border-slate-700 dark:bg-slate-900/50">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>
                      Fenced off:{' '}
                      {scenario.fencedDomains
                        .map((d: DomainId) => DOMAIN_THEMES[d].label)
                        .join(' · ')}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Active node source footer */}
            {focusedNode && !isLoading && (
              <div className="border-t border-slate-200 bg-slate-50/80 px-4 py-3 text-xs dark:border-slate-800 dark:bg-[#0D1320]">
                <span className="font-semibold text-slate-900 dark:text-slate-100">
                  {focusedNode.label}
                </span>
                <span aria-hidden="true" className="mx-2 text-slate-300 dark:text-slate-600">
                  ·
                </span>
                <span className="font-mono text-slate-500 dark:text-slate-400">
                  {focusedNode.source}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
