import { FileUp, MessageSquareText, Network } from 'lucide-react';

const WORKFLOW_STEPS = [
  {
    number: '01',
    icon: FileUp,
    title: 'Add your content',
    description:
      'Paste a YouTube lecture link or drop in a course PDF. GraphED transcribes and cleans the material automatically.',
    detailLabel: 'Supported inputs',
    detailText: 'YouTube playlists · Lecture videos · PDF slides & notes',
  },
  {
    number: '02',
    icon: Network,
    title: 'GraphED maps it',
    description:
      'Every concept, tool, and prerequisite is extracted into a knowledge graph and grouped by course module.',
    detailLabel: 'What gets built',
    detailText: 'Labeled concept links · Course boundaries · Timestamp citations',
  },
  {
    number: '03',
    icon: MessageSquareText,
    title: 'Ask anything',
    description:
      'Ask simple or cross-topic questions. Answers stay in context, connect the dots, and show their work.',
    detailLabel: 'What you receive',
    detailText: 'Grounded explanation · Clickable path · Exact lecture source',
  },
] as const;

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="border-b border-slate-200/80 bg-slate-50/70 py-16 sm:py-24 dark:border-slate-800/80 dark:bg-[#0C121F]"
    >
      <div className="mx-auto max-w-screen-2xl px-5 sm:px-8 lg:px-10 xl:px-12">
        <div className="max-w-2xl">
          <h2
            className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-slate-50"
            style={{ textWrap: 'balance' }}
          >
            How it works for you
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            No manual tagging or folder sorting. Drop in what you are studying and start exploring
            connected answers in minutes.
          </p>
        </div>

        <ol className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {WORKFLOW_STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <li
                key={step.number}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#101726]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm font-semibold text-teal-700 tabular-nums dark:text-teal-300">
                      {step.number}.
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-teal-700 dark:border-slate-700/80 dark:bg-slate-900 dark:text-teal-300">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold text-slate-950 dark:text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {step.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-200/90 pt-4 dark:border-slate-800">
                  <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    {step.detailLabel}
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-800 dark:text-slate-200">
                    {step.detailText}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
