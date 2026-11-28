import { Check, X } from 'lucide-react';
import { DOMAIN_THEMES, HERO_HEADLINE_OPTIONS, HeroHeadlineOption } from '../data/graphData';

interface DesignBriefDrawerProps {
  open: boolean;
  onClose: () => void;
  activeHeadlineId: HeroHeadlineOption['id'];
  onSelectHeadline: (id: HeroHeadlineOption['id']) => void;
}

const SITEMAP_OUTLINE = [
  { sec: '01. Hero', goal: 'Answer what GraphED is, why it is different, and what to click in 5 seconds.' },
  { sec: '02. The Problem', goal: 'Make "same word, different meaning" felt visually via side-by-side comparison.' },
  { sec: '03. Multi-hop Superpower', goal: 'Show cross-topic reasoning as a 3-step glowing chain.' },
  { sec: '04. See the Reasoning', goal: 'Let visitors drag nodes and inspect labeled links to prove it is no black box.' },
  { sec: '05. How It Works', goal: 'Lower friction with a 3-step workflow: Add content → Map → Ask.' },
  { sec: '06. Proof in Human Terms', goal: 'Translate benchmark gains into plain speed, context, and honesty metrics.' },
  { sec: '07. Live Demo', goal: 'Give curious tryers and skeptics immediate hands-on proof with streaming + path.' },
  { sec: '08. Technically Curious', goal: 'Satisfy recruiters and engineers with stack, pipeline, repo, and report without clutter.' },
  { sec: '09. Final CTA & Footer', goal: 'Convert learners with an inline lecture mapper and credit the JKLU team.' },
];

export default function DesignBriefDrawer({
  open,
  onClose,
  activeHeadlineId,
  onSelectHeadline,
}: DesignBriefDrawerProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="design-brief-title"
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/65 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0D1320]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <h2
              id="design-brief-title"
              className="font-display text-lg font-bold text-slate-950 dark:text-white"
            >
              GraphED Design Brief &amp; Live Hero Variants
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Preview the 3 hero copy options live on the page and inspect the visual system.
            </p>
          </div>
          <button
            type="button"
            aria-label="Close design brief"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 space-y-6 text-sm text-slate-700 dark:text-slate-300">
          {/* Personas & Value Prop */}
          <div>
            <h3 className="font-display text-sm font-bold text-slate-950 dark:text-white">
              Target personas &amp; value proposition
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed">
              <strong>Value proposition:</strong> GraphED turns lecture videos and PDFs into a
              module-aware knowledge graph so every answer stays in context, connects ideas across
              topics, and shows its work.
            </p>
            <ul className="mt-2 space-y-1 text-xs text-slate-600 dark:text-slate-400">
              <li>1. Curious tryer (students &amp; devs): Understand in 5s and try immediately.</li>
              <li>2. Recruiter / hiring manager: Skim in 30s for product polish, stack, and proof.</li>
              <li>3. Skeptic: See visually why keyword-only chatbots fail compared to a graph.</li>
            </ul>
          </div>

          {/* Interactive 3 Hero Headline Switcher */}
          <div>
            <h3 className="font-display text-sm font-bold text-slate-950 dark:text-white">
              3 Hero headline + subheadline options (click to preview live)
            </h3>
            <div className="mt-2.5 space-y-2.5">
              {HERO_HEADLINE_OPTIONS.map((option) => {
                const isSelected = option.id === activeHeadlineId;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => {
                      onSelectHeadline(option.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`w-full rounded-lg border p-3.5 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-teal-500/60 bg-teal-500/[0.08] dark:border-teal-400/50 dark:bg-teal-400/10'
                        : 'border-slate-200 bg-slate-50/70 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:bg-slate-900'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-teal-700 dark:text-teal-300">
                      <span>{option.angle}</span>
                      {isSelected && (
                        <span className="inline-flex items-center gap-1">
                          <Check className="h-3.5 w-3.5" /> Active
                        </span>
                      )}
                    </div>
                    <p className="mt-1 font-display text-sm font-bold text-slate-950 dark:text-white">
                      {option.headline}
                    </p>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                      {option.subheadline}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sitemap */}
          <div>
            <h3 className="font-display text-sm font-bold text-slate-950 dark:text-white">
              Sitemap &amp; section goals
            </h3>
            <ul className="mt-2 space-y-1.5 text-xs">
              {SITEMAP_OUTLINE.map((item) => (
                <li key={item.sec} className="leading-relaxed">
                  <strong className="text-slate-900 dark:text-slate-100">{item.sec}:</strong>{' '}
                  {item.goal}
                </li>
              ))}
            </ul>
          </div>

          {/* Visual Style Guide */}
          <div>
            <h3 className="font-display text-sm font-bold text-slate-950 dark:text-white">
              Visual style guide
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              Base canvas: Deep Navy <code className="font-mono">#090D16</code> / Light Slate{' '}
              <code className="font-mono">#F8FAFC</code>. Display: Plus Jakarta Sans. Body: DM
              Sans. Code &amp; tabular metrics: JetBrains Mono.
            </p>
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              {Object.values(DOMAIN_THEMES).map((d) => (
                <div
                  key={d.id}
                  className="flex items-center gap-2 rounded-md border border-slate-200 px-2.5 py-2 text-xs dark:border-slate-800"
                >
                  <span className={`h-2.5 w-2.5 rounded-full shrink-0 ${d.dotClass}`} />
                  <span className="font-semibold text-slate-900 dark:text-slate-100">{d.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Motion & Responsive Notes */}
          <div className="pb-4">
            <h3 className="font-display text-sm font-bold text-slate-950 dark:text-white">
              Responsive &amp; motion notes
            </h3>
            <ul className="mt-1.5 space-y-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              <li>• Mobile split-screen becomes a swipeable 2-tab view; hero graph simplifies to a clean 4-node vertical chain.</li>
              <li>• Animated hero path, multi-hop sequence, force-directed dragging, and scroll counters all honor prefers-reduced-motion.</li>
              <li>• Color is always paired with course text labels and semantic icons for WCAG AA accessibility.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
