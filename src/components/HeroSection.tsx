import { ArrowDown, ArrowRight, Moon, RotateCcw, Sun } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  DOMAIN_THEMES,
  HERO_GRAPH_EDGES,
  HERO_GRAPH_NODES,
  HeroHeadlineOption,
} from '../data/graphData';

interface HeroSectionProps {
  headlineOption: HeroHeadlineOption;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  reducedMotion: boolean;
  onTryDemo: () => void;
}

const ACTIVE_SEQUENCE = ['py-runtime', 'wsgi-worker', 'django-orm', 'queryset'];

export default function HeroSection({
  headlineOption,
  theme,
  onToggleTheme,
  reducedMotion,
  onTryDemo,
}: HeroSectionProps) {
  const [step, setStep] = useState<number>(reducedMotion ? 3 : 0);
  const [selectedNodeId, setSelectedNodeId] = useState<string>('queryset');

  useEffect(() => {
    if (reducedMotion) {
      setStep(3);
      return;
    }

    const timer = window.setInterval(() => {
      setStep((prev) => (prev >= 3 ? 0 : prev + 1));
    }, 1800);

    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  const activeNodeSet = useMemo(() => {
    return new Set(ACTIVE_SEQUENCE.slice(0, step + 1));
  }, [step]);

  const selectedNode = useMemo(
    () => HERO_GRAPH_NODES.find((n) => n.id === selectedNodeId) ?? HERO_GRAPH_NODES[3],
    [selectedNodeId]
  );

  const handleReplay = () => {
    setStep(0);
    setSelectedNodeId('py-runtime');
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200/80 dark:border-slate-800/80"
    >
      {/* Subtle architectural radial glow in background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[520px] rounded-full bg-teal-500/8 blur-3xl dark:bg-teal-400/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/3 h-[300px] w-[360px] rounded-full bg-violet-500/8 blur-3xl dark:bg-violet-500/10"
      />

      <div className="mx-auto max-w-screen-2xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20 xl:px-12 xl:py-24">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Left column: Value proposition + CTA + trust line */}
          <div className="flex flex-col justify-center lg:col-span-5">
            <h1
              className="font-display font-bold tracking-tight text-slate-950 dark:text-slate-50"
              style={{
                fontSize: 'clamp(2.25rem, 3.6vw, 3.75rem)',
                lineHeight: 1.07,
                textWrap: 'balance',
              }}
            >
              {headlineOption.headline}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg xl:text-xl dark:text-slate-300">
              {headlineOption.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onTryDemo}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-700 whitespace-nowrap shrink-0 cursor-pointer dark:bg-teal-400 dark:text-slate-950 dark:hover:bg-teal-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500"
              >
                Try the demo
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#problem"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white/80 px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-100 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-100 dark:hover:border-slate-600 dark:hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500"
              >
                See how it works
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            {/* Quiet unboxed trust line (zero-pill discipline) */}
            <p className="mt-7 text-xs font-medium text-slate-500 sm:text-sm dark:text-slate-400">
              <span>Built on Neo4j + Gemini</span>
              <span aria-hidden="true" className="mx-2 text-slate-300 dark:text-slate-600">
                ·
              </span>
              <span>Evaluated on 74 questions</span>
              <span aria-hidden="true" className="mx-2 text-slate-300 dark:text-slate-600">
                ·
              </span>
              <span>Open source</span>
            </p>
          </div>

          {/* Right column: Animated Hero Knowledge Graph UI */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#101726]">
              {/* Graph product toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-3 dark:border-slate-800">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Question traced in graph
                  </p>
                  <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                    “How does Python’s runtime affect Django’s ORM?”
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleReplay}
                    className="inline-flex h-9 items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap cursor-pointer dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-700"
                    title="Replay glowing reasoning path"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    Replay
                  </button>
                  <button
                    type="button"
                    onClick={onToggleTheme}
                    aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
                    className="inline-flex h-9 items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap cursor-pointer dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-700"
                  >
                    {theme === 'dark' ? (
                      <>
                        <Sun className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                        Light
                      </>
                    ) : (
                      <>
                        <Moon className="h-3.5 w-3.5 text-slate-700" aria-hidden="true" />
                        Dark
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Desktop / Tablet full SVG graph */}
              <div className="graph-grid-bg relative flex-1 px-2 py-3 sm:px-4 xl:px-6">
                <svg
                  viewBox="0 0 680 410"
                  role="img"
                  aria-label="Interactive knowledge graph lighting up a path from Python Runtime through WSGI Worker and Django ORM to Lazy QuerySet while keeping Machine Learning and 3D Graphics fenced out."
                  className="hidden h-full min-h-[340px] w-full sm:block xl:min-h-[430px]"
                >
                  <defs>
                    <filter id="hero-glow" x="-30%" y="-30%" width="160%" height="160%">
                      <feGaussianBlur stdDeviation="4" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  {/* Subtle module boundary outlines */}
                  <rect
                    x="36"
                    y="40"
                    width="302"
                    height="124"
                    rx="14"
                    className="fill-violet-500/[0.04] stroke-violet-500/25 dark:fill-violet-400/[0.05] dark:stroke-violet-400/25"
                    strokeDasharray="4 4"
                  />
                  <text
                    x="50"
                    y="60"
                    className="fill-violet-700 text-[11px] font-medium dark:fill-violet-300"
                  >
                    Python Runtime module
                  </text>

                  <rect
                    x="275"
                    y="122"
                    width="370"
                    height="214"
                    rx="14"
                    className="fill-teal-500/[0.04] stroke-teal-500/25 dark:fill-teal-400/[0.05] dark:stroke-teal-400/25"
                    strokeDasharray="4 4"
                  />
                  <text
                    x="291"
                    y="142"
                    className="fill-teal-700 text-[11px] font-medium dark:fill-teal-300"
                  >
                    Django Web module
                  </text>

                  {/* Edges */}
                  {HERO_GRAPH_EDGES.map((edge) => {
                    const from = HERO_GRAPH_NODES.find((n) => n.id === edge.from)!;
                    const to = HERO_GRAPH_NODES.find((n) => n.id === edge.to)!;
                    const isLit = Boolean(edge.onActivePath && edge.step !== undefined && step >= edge.step);
                    const midX = (from.x + to.x) / 2;
                    const midY = (from.y + to.y) / 2;
                    const isFenced = edge.label === 'unrelated module';

                    return (
                      <g key={edge.id}>
                        <line
                          x1={from.x}
                          y1={from.y}
                          x2={to.x}
                          y2={to.y}
                          stroke={
                            isLit
                              ? theme === 'dark'
                                ? '#2DD4BF'
                                : '#0D9488'
                              : theme === 'dark'
                                ? '#334155'
                                : '#CBD5E1'
                          }
                          strokeWidth={isLit ? 2.6 : 1.3}
                          strokeDasharray={isFenced ? '3 5' : undefined}
                          opacity={isFenced ? 0.35 : isLit ? 1 : 0.65}
                          className={isLit && !reducedMotion ? 'animate-edge-flow' : undefined}
                        />
                        {!isFenced && (
                          <g transform={`translate(${midX}, ${midY})`}>
                            <rect
                              x={-edge.label.length * 3.2 - 6}
                              y={-9}
                              width={edge.label.length * 6.4 + 12}
                              height={18}
                              rx={4}
                              className={
                                isLit
                                  ? 'fill-teal-50 stroke-teal-500/40 dark:fill-[#0F2429] dark:stroke-teal-400/40'
                                  : 'fill-white/90 stroke-slate-200 dark:fill-[#101726]/95 dark:stroke-slate-700/80'
                              }
                            />
                            <text
                              textAnchor="middle"
                              dominantBaseline="central"
                              className={
                                isLit
                                  ? 'fill-teal-800 text-[10px] font-semibold dark:fill-teal-200'
                                  : 'fill-slate-500 text-[10px] dark:fill-slate-400'
                              }
                            >
                              {edge.label}
                            </text>
                          </g>
                        )}
                      </g>
                    );
                  })}

                  {/* Nodes */}
                  {HERO_GRAPH_NODES.map((node) => {
                    const domain = DOMAIN_THEMES[node.domain];
                    const isPathNode = ACTIVE_SEQUENCE.includes(node.id);
                    const isLit = activeNodeSet.has(node.id);
                    const isSelected = selectedNodeId === node.id;
                    const color = theme === 'dark' ? domain.hexDark : domain.hexLight;
                    const isDimmed = !isPathNode;

                    return (
                      <g
                        key={node.id}
                        transform={`translate(${node.x}, ${node.y})`}
                        onClick={() => setSelectedNodeId(node.id)}
                        role="button"
                        tabIndex={0}
                        aria-label={`${node.label} (${domain.label}): ${node.summary}`}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelectedNodeId(node.id);
                          }
                        }}
                        className="cursor-pointer focus:outline-none"
                      >
                        {isLit && (
                          <circle
                            r={23}
                            fill={color}
                            opacity={theme === 'dark' ? 0.2 : 0.16}
                            filter="url(#hero-glow)"
                          />
                        )}
                        <circle
                          r={isSelected ? 15 : isLit ? 13 : 10}
                          fill={theme === 'dark' ? '#0F172A' : '#FFFFFF'}
                          stroke={color}
                          strokeWidth={isLit || isSelected ? 2.8 : 1.6}
                          opacity={isDimmed && !isSelected ? 0.45 : 1}
                        />
                        <circle
                          r={isLit ? 5 : 3.5}
                          fill={color}
                          opacity={isDimmed && !isSelected ? 0.45 : 1}
                        />

                        <text
                          y={26}
                          textAnchor="middle"
                          className={`text-[11.5px] font-semibold transition-opacity ${
                            isDimmed && !isSelected
                              ? 'fill-slate-400 opacity-65 dark:fill-slate-500'
                              : 'fill-slate-900 dark:fill-slate-100'
                          }`}
                        >
                          {node.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                {/* Mobile-simplified focal graph path */}
                <div className="block py-3 px-2 sm:hidden" aria-label="Simplified reasoning path">
                  <div className="flex flex-col gap-3">
                    {ACTIVE_SEQUENCE.map((nodeId, idx) => {
                      const node = HERO_GRAPH_NODES.find((n) => n.id === nodeId)!;
                      const domain = DOMAIN_THEMES[node.domain];
                      const isLit = step >= idx;
                      const nextEdge = HERO_GRAPH_EDGES.find((e) => e.from === nodeId && e.onActivePath);

                      return (
                        <div key={node.id} className="flex flex-col items-stretch">
                          <button
                            type="button"
                            onClick={() => setSelectedNodeId(node.id)}
                            className={`flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-left transition-colors ${
                              isLit
                                ? 'border-teal-500/50 bg-teal-500/8 dark:border-teal-400/40 dark:bg-teal-400/10'
                                : 'border-slate-200 bg-white/80 dark:border-slate-800 dark:bg-slate-900/60'
                            }`}
                          >
                            <span className="flex items-center gap-2.5">
                              <span className={`h-2.5 w-2.5 rounded-full ${domain.dotClass}`} />
                              <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                                {node.label}
                              </span>
                            </span>
                            <span className={`text-xs font-medium ${domain.textClass}`}>
                              {domain.shortLabel}
                            </span>
                          </button>

                          {nextEdge && (
                            <div className="ml-5 flex items-center gap-2 py-1 text-xs text-slate-500 dark:text-slate-400">
                              <span className="h-4 w-px bg-teal-500/50" aria-hidden="true" />
                              <span>{nextEdge.label}</span>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Selected node readout + color domain legend */}
              <div className="border-t border-slate-200 bg-slate-50/80 px-4 py-3 dark:border-slate-800 dark:bg-[#0D1320]">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs">
                      <span
                        className={`h-2 w-2 rounded-full shrink-0 ${
                          DOMAIN_THEMES[selectedNode.domain].dotClass
                        }`}
                        aria-hidden="true"
                      />
                      <span className="font-semibold text-slate-900 dark:text-slate-100">
                        {selectedNode.label}
                      </span>
                      <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                        ·
                      </span>
                      <span className="text-slate-500 dark:text-slate-400">
                        {selectedNode.source}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {selectedNode.summary}
                    </p>
                  </div>
                </div>

                {/* Meaningful domain legend */}
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-slate-200/80 pt-2.5 text-xs text-slate-500 dark:border-slate-800/80 dark:text-slate-400">
                  {(['django', 'python', 'ml', 'graphics'] as const).map((domainId) => {
                    const d = DOMAIN_THEMES[domainId];
                    return (
                      <span key={d.id} className="inline-flex items-center gap-1.5">
                        <span className={`h-2 w-2 rounded-full ${d.dotClass}`} aria-hidden="true" />
                        <span>{d.label}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
