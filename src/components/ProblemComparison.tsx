import { AlertTriangle, CheckCircle2, Lock, Shuffle } from 'lucide-react';
import { useRef, useState } from 'react';
import { DOMAIN_THEMES } from '../data/graphData';

type FocusMode = 'both' | 'typical' | 'graphed';

export default function ProblemComparison() {
  const [desktopFocus, setDesktopFocus] = useState<FocusMode>('both');
  const [mobileTab, setMobileTab] = useState<'typical' | 'graphed'>('typical');
  const touchStartX = useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (delta < -45) {
      setMobileTab('graphed');
    } else if (delta > 45) {
      setMobileTab('typical');
    }
    touchStartX.current = null;
  };

  return (
    <section
      id="problem"
      className="border-b border-slate-200/80 py-16 sm:py-24 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-screen-2xl px-5 sm:px-8 lg:px-10 xl:px-12">
        {/* Section header: 1 idea, 1 headline, max 2 short sentences */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2
              className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-slate-50"
              style={{ textWrap: 'balance' }}
            >
              Why AI chatbots get your course material wrong
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Same word, different meaning. Standard chatbots pull any paragraph that matches your
              keywords, mixing separate classes into one confident mistake.
            </p>
          </div>

          {/* Desktop interactive focus toggle */}
          <div
            role="group"
            aria-label="Comparison view mode"
            className="hidden items-center gap-1 rounded-lg border border-slate-200 bg-slate-100/80 p-1 lg:inline-flex dark:border-slate-800 dark:bg-slate-900/90"
          >
            {(
              [
                { id: 'both', label: 'Compare both' },
                { id: 'typical', label: 'Typical AI chat' },
                { id: 'graphed', label: 'GraphED' },
              ] as const
            ).map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setDesktopFocus(option.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  desktopFocus === option.id
                    ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-800 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Shared Scenario Prompt Bar */}
        <div className="mt-8 flex flex-col justify-between gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3.5 sm:flex-row sm:items-center sm:px-5 dark:border-slate-800 dark:bg-[#101726]">
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="font-medium text-slate-500 dark:text-slate-400">Student asks:</span>
            <span className="font-display font-semibold text-slate-950 dark:text-white">
              “How do I define a Model?”
            </span>
          </div>
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Active course: <span className={DOMAIN_THEMES.django.textClass}>Django Web</span>
            <span aria-hidden="true" className="mx-2 text-slate-300 dark:text-slate-600">
              ·
            </span>
            <span>3 courses in library</span>
          </div>
        </div>

        {/* Mobile Two-Tab Switcher (Swipeable) */}
        <div className="mt-5 lg:hidden">
          <div
            role="tablist"
            aria-label="Compare Typical AI chat and GraphED"
            className="grid grid-cols-2 gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-slate-900"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mobileTab === 'typical'}
              onClick={() => setMobileTab('typical')}
              className={`min-h-10 rounded-md px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                mobileTab === 'typical'
                  ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-800 dark:text-white'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Typical AI chat
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mobileTab === 'graphed'}
              onClick={() => setMobileTab('graphed')}
              className={`min-h-10 rounded-md px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                mobileTab === 'graphed'
                  ? 'bg-white text-slate-950 shadow-xs dark:bg-slate-800 dark:text-white'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              GraphED
            </button>
          </div>
          <p className="mt-2 text-center text-xs text-slate-500 dark:text-slate-400">
            Tap a tab or swipe sideways to compare
          </p>
        </div>

        {/* Split-screen comparison grid */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="mt-5 grid grid-cols-1 gap-6 lg:mt-6 lg:grid-cols-2"
        >
          {/* LEFT: Typical AI chat */}
          <div
            onMouseEnter={() => desktopFocus !== 'both' && setDesktopFocus('typical')}
            className={`flex flex-col rounded-xl border border-slate-200 bg-white p-5 transition-opacity duration-200 sm:p-6 dark:border-slate-800 dark:bg-[#101726] ${
              mobileTab === 'typical' ? 'block' : 'hidden lg:flex'
            } ${desktopFocus === 'graphed' ? 'lg:opacity-45' : 'lg:opacity-100'}`}
          >
            <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  Typical AI chat
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Matches the word “Model” across every file
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-300">
                <Shuffle className="h-4 w-4 shrink-0" aria-hidden="true" />
                Text search only
              </span>
            </div>

            {/* 3 mixed chunks pulled together */}
            <div className="mt-5 space-y-2.5">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                3 chunks pulled together by keyword match:
              </p>

              <div className="rounded-lg border border-amber-500/35 bg-amber-500/[0.06] px-3.5 py-2.5 dark:bg-amber-400/[0.07]">
                <div className="flex items-center gap-2 text-xs font-semibold text-amber-800 dark:text-amber-300">
                  <span className="h-2 w-2 rounded-full bg-amber-500" aria-hidden="true" />
                  Machine Learning · Lecture 4
                </div>
                <p className="mt-1 text-xs text-slate-700 dark:text-slate-300">
                  “...define a <strong className="font-semibold">Model</strong> by subclassing{' '}
                  <code className="font-mono text-[11px]">nn.Module</code> and stacking linear
                  layers...”
                </p>
              </div>

              <div className="rounded-lg border border-teal-500/35 bg-teal-500/[0.06] px-3.5 py-2.5 dark:bg-teal-400/[0.07]">
                <div className="flex items-center gap-2 text-xs font-semibold text-teal-800 dark:text-teal-300">
                  <span className="h-2 w-2 rounded-full bg-teal-500" aria-hidden="true" />
                  Django Web · Lecture 2
                </div>
                <p className="mt-1 text-xs text-slate-700 dark:text-slate-300">
                  “...define a <strong className="font-semibold">Model</strong> inside{' '}
                  <code className="font-mono text-[11px]">models.py</code> using{' '}
                  <code className="font-mono text-[11px]">models.Model</code>...”
                </p>
              </div>

              <div className="rounded-lg border border-pink-500/35 bg-pink-500/[0.06] px-3.5 py-2.5 dark:bg-pink-400/[0.07]">
                <div className="flex items-center gap-2 text-xs font-semibold text-pink-800 dark:text-pink-300">
                  <span className="h-2 w-2 rounded-full bg-pink-500" aria-hidden="true" />
                  3D Graphics · Lecture 7
                </div>
                <p className="mt-1 text-xs text-slate-700 dark:text-slate-300">
                  “...define a 3D <strong className="font-semibold">Model</strong> from vertex
                  meshes and UV coordinates...”
                </p>
              </div>
            </div>

            {/* Muddled Output */}
            <div className="mt-5 flex-1 rounded-lg border border-rose-500/35 bg-rose-500/[0.06] p-4 dark:border-rose-400/30 dark:bg-rose-500/[0.08]">
              <div className="flex items-center gap-2 text-xs font-semibold text-rose-700 dark:text-rose-300">
                <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Muddled answer · 3 courses blended</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                “To define a Model, subclass{' '}
                <code className="font-mono text-xs text-teal-700 dark:text-teal-300">
                  models.Model
                </code>{' '}
                or{' '}
                <code className="font-mono text-xs text-amber-700 dark:text-amber-300">
                  nn.Module
                </code>
                , declare database fields alongside hidden neural layers, and export the{' '}
                <span className="text-pink-700 dark:text-pink-300">vertex mesh</span> so the
                framework can train and render it.”
              </p>
            </div>
          </div>

          {/* RIGHT: GraphED */}
          <div
            onMouseEnter={() => desktopFocus !== 'both' && setDesktopFocus('graphed')}
            className={`flex flex-col rounded-xl border border-teal-500/40 bg-white p-5 transition-opacity duration-200 sm:p-6 dark:border-teal-400/35 dark:bg-[#101726] ${
              mobileTab === 'graphed' ? 'block' : 'hidden lg:flex'
            } ${desktopFocus === 'typical' ? 'lg:opacity-45' : 'lg:opacity-100'}`}
          >
            <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  GraphED
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Stays in context inside the Django module
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 dark:text-teal-300">
                <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
                Module fenced
              </span>
            </div>

            {/* Visual module isolation schematic */}
            <div className="mt-5 space-y-2.5">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Graph neighborhood selected:
              </p>

              {/* Active Django module */}
              <div className="rounded-lg border border-teal-500/50 bg-teal-500/[0.08] p-3.5 dark:border-teal-400/45 dark:bg-teal-400/[0.10]">
                <div className="flex items-center justify-between gap-2 text-xs font-semibold text-teal-800 dark:text-teal-200">
                  <span className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-teal-500" aria-hidden="true" />
                    Django Web module · Active
                  </span>
                  <span>3 connected nodes</span>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-2 font-mono text-xs text-slate-800 dark:text-slate-100">
                  <span className="rounded border border-teal-500/40 bg-white px-2.5 py-1 dark:bg-[#0D1624]">
                    models.Model
                  </span>
                  <span className="font-sans text-[11px] text-teal-700 dark:text-teal-300">
                    → defines →
                  </span>
                  <span className="rounded border border-teal-500/40 bg-white px-2.5 py-1 dark:bg-[#0D1624]">
                    Field Types
                  </span>
                  <span className="font-sans text-[11px] text-teal-700 dark:text-teal-300">
                    → migrates to →
                  </span>
                  <span className="rounded border border-teal-500/40 bg-white px-2.5 py-1 dark:bg-[#0D1624]">
                    SQL Table
                  </span>
                </div>
              </div>

              {/* Greyed out & fenced off modules */}
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <div className="rounded-lg border border-dashed border-slate-300 bg-slate-100/70 px-3.5 py-2.5 opacity-60 dark:border-slate-700 dark:bg-slate-900/50">
                  <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-amber-500/50" aria-hidden="true" />
                      Machine Learning
                    </span>
                    <span>Fenced off</span>
                  </div>
                  <p className="mt-1 text-[11px] text-slate-500 line-through dark:text-slate-500">
                    nn.Module · Loss layers
                  </p>
                </div>

                <div className="rounded-lg border border-dashed border-slate-300 bg-slate-100/70 px-3.5 py-2.5 opacity-60 dark:border-slate-700 dark:bg-slate-900/50">
                  <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-pink-500/50" aria-hidden="true" />
                      3D Graphics
                    </span>
                    <span>Fenced off</span>
                  </div>
                  <p className="mt-1 text-[11px] text-slate-500 line-through dark:text-slate-500">
                    Vertex mesh · UV map
                  </p>
                </div>
              </div>
            </div>

            {/* Clean Grounded Answer */}
            <div className="mt-5 flex-1 rounded-lg border border-teal-500/35 bg-teal-500/[0.06] p-4 dark:border-teal-400/30 dark:bg-teal-400/[0.08]">
              <div className="flex items-center gap-2 text-xs font-semibold text-teal-800 dark:text-teal-300">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Clean answer · Stays in Django context</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                “In Django, define a Model inside{' '}
                <code className="font-mono text-xs text-teal-700 dark:text-teal-300">models.py</code>{' '}
                by subclassing{' '}
                <code className="font-mono text-xs text-teal-700 dark:text-teal-300">
                  django.db.models.Model
                </code>
                . Add fields like{' '}
                <code className="font-mono text-xs text-teal-700 dark:text-teal-300">CharField</code>
                , then run{' '}
                <code className="font-mono text-xs text-teal-700 dark:text-teal-300">
                  makemigrations
                </code>{' '}
                to create the database table.”
              </p>
              <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                Shows its work: Django Course → Lecture 2 (11:30) → Lecture 3 (07:12)
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
