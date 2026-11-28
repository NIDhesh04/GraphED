import { Move, RotateCcw } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  DOMAIN_THEMES,
  DomainId,
  EXPLORER_EDGES,
  EXPLORER_NODES,
  ExplorerNode,
} from '../data/graphData';

interface InteractiveGraphSectionProps {
  theme: 'dark' | 'light';
  reducedMotion: boolean;
}

interface SimNode extends ExplorerNode {
  vx: number;
  vy: number;
}

const WIDTH = 800;
const HEIGHT = 470;

function createInitialNodes(): SimNode[] {
  return EXPLORER_NODES.map((n) => ({ ...n, vx: 0, vy: 0 }));
}

export default function InteractiveGraphSection({
  theme,
  reducedMotion,
}: InteractiveGraphSectionProps) {
  const [nodes, setNodes] = useState<SimNode[]>(() => createInitialNodes());
  const [selectedId, setSelectedId] = useState<string>('django-orm');
  const [domainFilter, setDomainFilter] = useState<DomainId | 'all'>('all');
  const [draggingId, setDraggingId] = useState<string | null>(null);

  const svgRef = useRef<SVGSVGElement | null>(null);
  const draggingIdRef = useRef<string | null>(null);

  useEffect(() => {
    draggingIdRef.current = draggingId;
  }, [draggingId]);

  // Lightweight force-directed relaxation so dragging one node pulls connected neighbors naturally
  useEffect(() => {
    if (reducedMotion) return;

    let frameId = 0;
    const tick = () => {
      setNodes((prev) => {
        const next = prev.map((n) => ({ ...n }));
        const indexById = new Map(next.map((n, i) => [n.id, i]));

        // Gentle repulsion between nearby nodes
        for (let i = 0; i < next.length; i++) {
          for (let j = i + 1; j < next.length; j++) {
            const dx = next[j].x - next[i].x;
            const dy = next[j].y - next[i].y;
            const distSq = dx * dx + dy * dy + 0.01;
            const dist = Math.sqrt(distSq);
            if (dist < 145) {
              const force = ((145 - dist) / 145) * 0.42;
              const fx = (dx / dist) * force;
              const fy = (dy / dist) * force;
              if (next[i].id !== draggingIdRef.current) {
                next[i].vx -= fx;
                next[i].vy -= fy;
              }
              if (next[j].id !== draggingIdRef.current) {
                next[j].vx += fx;
                next[j].vy += fy;
              }
            }
          }
        }

        // Spring attraction along labeled edges
        for (const edge of EXPLORER_EDGES) {
          const iA = indexById.get(edge.source);
          const iB = indexById.get(edge.target);
          if (iA === undefined || iB === undefined) continue;
          const a = next[iA];
          const b = next[iB];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.sqrt(dx * dx + dy * dy) || 1;
          const rest = 148;
          const stretch = (dist - rest) * 0.008;
          const fx = (dx / dist) * stretch;
          const fy = (dy / dist) * stretch;

          if (a.id !== draggingIdRef.current) {
            a.vx += fx;
            a.vy += fy;
          }
          if (b.id !== draggingIdRef.current) {
            b.vx -= fx;
            b.vy -= fy;
          }
        }

        // Soft anchor pull toward readable home positions + damping
        for (let i = 0; i < next.length; i++) {
          const node = next[i];
          if (node.id === draggingIdRef.current) {
            node.vx = 0;
            node.vy = 0;
            continue;
          }
          const home = EXPLORER_NODES[i];
          node.vx += (home.x - node.x) * 0.006;
          node.vy += (home.y - node.y) * 0.006;

          node.vx *= 0.84;
          node.vy *= 0.84;

          node.x = Math.max(66, Math.min(WIDTH - 66, node.x + node.vx));
          node.y = Math.max(46, Math.min(HEIGHT - 46, node.y + node.vy));
        }

        return next;
      });
      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [reducedMotion]);

  const toSvgCoords = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return null;
    const rect = svg.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * WIDTH;
    const y = ((clientY - rect.top) / rect.height) * HEIGHT;
    return {
      x: Math.max(58, Math.min(WIDTH - 58, x)),
      y: Math.max(42, Math.min(HEIGHT - 42, y)),
    };
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!draggingId) return;
    const coords = toSvgCoords(e.clientX, e.clientY);
    if (!coords) return;
    setNodes((prev) =>
      prev.map((n) => (n.id === draggingId ? { ...n, x: coords.x, y: coords.y, vx: 0, vy: 0 } : n))
    );
  };

  const handlePointerUp = () => {
    setDraggingId(null);
  };

  const selectedNode = useMemo(
    () => nodes.find((n) => n.id === selectedId) ?? nodes[0],
    [nodes, selectedId]
  );

  const connectedEdges = useMemo(() => {
    return EXPLORER_EDGES.filter((e) => e.source === selectedId || e.target === selectedId);
  }, [selectedId]);

  const connectedNodeIds = useMemo(() => {
    const set = new Set<string>([selectedId]);
    for (const e of connectedEdges) {
      set.add(e.source);
      set.add(e.target);
    }
    return set;
  }, [connectedEdges, selectedId]);

  const handleReset = () => {
    setNodes(createInitialNodes());
    setDomainFilter('all');
    setSelectedId('django-orm');
  };

  return (
    <section
      id="reasoning"
      className="border-b border-slate-200/80 py-16 sm:py-24 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-screen-2xl px-5 sm:px-8 lg:px-10 xl:px-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2
              className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-slate-50"
              style={{ textWrap: 'balance' }}
            >
              No black box. Click any answer to see how it got there.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Drag concepts to explore your course map, read labeled relationships, and verify the
              exact lecture behind every link.
            </p>
          </div>

          {/* Domain filter buttons */}
          <div
            role="group"
            aria-label="Filter graph by course module"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-slate-100/80 p-1 dark:border-slate-800 dark:bg-slate-900"
          >
            <button
              type="button"
              onClick={() => setDomainFilter('all')}
              className={`rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                domainFilter === 'all'
                  ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-800 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              All courses
            </button>
            {(['django', 'python', 'node', 'ml', 'graphics'] as const).map((domainId) => {
              const d = DOMAIN_THEMES[domainId];
              const isActive = domainFilter === domainId;
              return (
                <button
                  key={domainId}
                  type="button"
                  onClick={() => setDomainFilter(domainId)}
                  className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-800 dark:text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  <span className={`h-2 w-2 rounded-full ${d.dotClass}`} aria-hidden="true" />
                  {d.shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main interactive canvas + Inspector Rail */}
        <div className="mt-8 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Interactive Force-Directed SVG Canvas */}
          <div className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white lg:col-span-8 dark:border-slate-800 dark:bg-[#101726]">
            <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-4 py-3 dark:border-slate-800">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300">
                <Move className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" aria-hidden="true" />
                <span>Drag any node · Click to inspect connections</span>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex h-8 items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset layout
              </button>
            </div>

            <div className="graph-grid-bg relative flex-1 touch-none select-none">
              <svg
                ref={svgRef}
                viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerLeave={handlePointerUp}
                role="img"
                aria-label="Interactive force-directed course knowledge graph with draggable concept nodes and labeled relationships"
                className="h-[340px] w-full sm:h-[440px] xl:h-[520px]"
              >
                {/* Edges */}
                {EXPLORER_EDGES.map((edge) => {
                  const source = nodes.find((n) => n.id === edge.source);
                  const target = nodes.find((n) => n.id === edge.target);
                  if (!source || !target) return null;

                  const isConnected = edge.source === selectedId || edge.target === selectedId;
                  const passesFilter =
                    domainFilter === 'all' ||
                    source.domain === domainFilter ||
                    target.domain === domainFilter;

                  const midX = (source.x + target.x) / 2;
                  const midY = (source.y + target.y) / 2;

                  return (
                    <g key={edge.id} opacity={passesFilter ? 1 : 0.16}>
                      <line
                        x1={source.x}
                        y1={source.y}
                        x2={target.x}
                        y2={target.y}
                        stroke={
                          isConnected
                            ? theme === 'dark'
                              ? '#2DD4BF'
                              : '#0D9488'
                            : theme === 'dark'
                              ? '#334155'
                              : '#CBD5E1'
                        }
                        strokeWidth={isConnected ? 2.4 : 1.3}
                      />
                      {(isConnected || domainFilter !== 'all') && passesFilter && (
                        <g transform={`translate(${midX}, ${midY})`}>
                          <rect
                            x={-edge.label.length * 3.1 - 7}
                            y={-9}
                            width={edge.label.length * 6.2 + 14}
                            height={18}
                            rx={4}
                            className={
                              isConnected
                                ? 'fill-teal-50 stroke-teal-500/40 dark:fill-[#0F2429] dark:stroke-teal-400/40'
                                : 'fill-white/95 stroke-slate-200 dark:fill-[#101726]/95 dark:stroke-slate-700'
                            }
                          />
                          <text
                            textAnchor="middle"
                            dominantBaseline="central"
                            className={
                              isConnected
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
                {nodes.map((node) => {
                  const domain = DOMAIN_THEMES[node.domain];
                  const color = theme === 'dark' ? domain.hexDark : domain.hexLight;
                  const isSelected = node.id === selectedId;
                  const isNeighbor = connectedNodeIds.has(node.id);
                  const matchesFilter = domainFilter === 'all' || node.domain === domainFilter;
                  const dimmed = !matchesFilter || (!isNeighbor && domainFilter === 'all');

                  return (
                    <g
                      key={node.id}
                      transform={`translate(${node.x}, ${node.y})`}
                      onPointerDown={(e) => {
                        e.currentTarget.setPointerCapture(e.pointerId);
                        setDraggingId(node.id);
                        setSelectedId(node.id);
                      }}
                      onClick={() => setSelectedId(node.id)}
                      role="button"
                      tabIndex={0}
                      aria-label={`${node.label}, ${domain.label}. ${node.summary}`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedId(node.id);
                        }
                      }}
                      className="cursor-grab active:cursor-grabbing focus:outline-none"
                      opacity={matchesFilter ? (dimmed ? 0.55 : 1) : 0.2}
                    >
                      {isSelected && (
                        <circle
                          r={24}
                          fill={color}
                          opacity={theme === 'dark' ? 0.22 : 0.16}
                        />
                      )}
                      <circle
                        r={isSelected ? 14 : isNeighbor ? 11.5 : 9.5}
                        fill={theme === 'dark' ? '#0D1424' : '#FFFFFF'}
                        stroke={color}
                        strokeWidth={isSelected ? 3 : 2}
                      />
                      <circle r={isSelected ? 5 : 3.5} fill={color} />
                      <text
                        y={25}
                        textAnchor="middle"
                        className={`text-[11px] font-semibold ${
                          isSelected
                            ? 'fill-slate-950 dark:fill-white'
                            : 'fill-slate-700 dark:fill-slate-200'
                        }`}
                      >
                        {node.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Right Inspector Rail (Also provides full keyboard access to every concept) */}
          <div className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 lg:col-span-4 dark:border-slate-800 dark:bg-[#101726]">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="flex items-center gap-1.5 font-semibold">
                <span
                  className={`h-2.5 w-2.5 rounded-full ${DOMAIN_THEMES[selectedNode.domain].dotClass}`}
                  aria-hidden="true"
                />
                <span className={DOMAIN_THEMES[selectedNode.domain].textClass}>
                  {DOMAIN_THEMES[selectedNode.domain].label}
                </span>
              </span>
              <span className="text-slate-500 dark:text-slate-400">Selected concept</span>
            </div>

            <h3 className="mt-2 font-display text-xl font-bold text-slate-950 dark:text-white">
              {selectedNode.label}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {selectedNode.summary}
            </p>

            <div className="mt-4 border-t border-slate-200 pt-4 dark:border-slate-800">
              <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                Lecture source
              </p>
              <p className="mt-1 font-mono text-xs text-slate-600 dark:text-slate-400">
                {selectedNode.source}
              </p>
            </div>

            <div className="mt-4 border-t border-slate-200 pt-4 dark:border-slate-800">
              <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                Direct graph links ({connectedEdges.length})
              </p>
              <ul className="mt-2.5 space-y-2">
                {connectedEdges.map((edge) => {
                  const isOutgoing = edge.source === selectedNode.id;
                  const otherId = isOutgoing ? edge.target : edge.source;
                  const otherNode = nodes.find((n) => n.id === otherId);
                  if (!otherNode) return null;

                  return (
                    <li key={edge.id}>
                      <button
                        type="button"
                        onClick={() => setSelectedId(otherNode.id)}
                        className="flex w-full items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50/80 px-3 py-2 text-left text-xs transition-colors hover:border-teal-500/40 hover:bg-teal-500/[0.06] cursor-pointer dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-teal-400/40"
                      >
                        <span className="text-slate-500 dark:text-slate-400">
                          {isOutgoing ? `→ ${edge.label}` : `← ${edge.label}`}
                        </span>
                        <span className="font-semibold text-slate-900 dark:text-slate-100">
                          {otherNode.label}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="mt-auto pt-5">
              <label
                htmlFor="concept-jump"
                className="block text-xs font-medium text-slate-500 dark:text-slate-400"
              >
                Jump to any concept
              </label>
              <select
                id="concept-jump"
                value={selectedId}
                onChange={(e) => setSelectedId(e.target.value)}
                className="mt-1.5 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-xs font-medium text-slate-900 focus:border-teal-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              >
                {EXPLORER_NODES.map((n) => (
                  <option key={n.id} value={n.id}>
                    {n.label} ({DOMAIN_THEMES[n.domain].shortLabel})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
