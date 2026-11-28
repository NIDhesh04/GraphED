import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  FileText,
  Link2,
  Loader2,
  Moon,
  Sun,
} from 'lucide-react';
import { useState } from 'react';
import {
  DOMAIN_THEMES,
  DomainId,
  LectureSamplePreview,
  SAMPLE_LECTURE_PREVIEWS,
} from '../data/graphData';

interface FinalCtaFooterProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenDesignBrief: () => void;
  onTryDemo: () => void;
}

interface ApiMappedLecture {
  title: string;
  domain: DomainId;
  concepts: string[];
  links: Array<{ from: string; to: string; rel: string }>;
  error?: string;
}

export default function FinalCtaFooter({
  theme,
  onToggleTheme,
  onOpenDesignBrief,
  onTryDemo,
}: FinalCtaFooterProps) {
  const [urlInput, setUrlInput] = useState('');
  const [mappedPreview, setMappedPreview] = useState<LectureSamplePreview | null>(null);
  const [isMapping, setIsMapping] = useState(false);
  const [validationError, setValidationError] = useState('');

  const mapWithGemini = async (sourceText: string, sourceType: 'YouTube lecture' | 'Course PDF') => {
    setValidationError('');
    setIsMapping(true);

    try {
      const response = await fetch('/api/map-lecture', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ source: sourceText }),
      });

      const payload = (await response.json()) as ApiMappedLecture;
      if (!response.ok) {
        throw new Error(payload.error || 'Could not map lecture right now.');
      }

      setMappedPreview({
        id: `mapped-${Date.now()}`,
        title: payload.title,
        sourceType,
        urlOrFile: sourceText,
        domain: payload.domain,
        concepts: payload.concepts,
        links: payload.links,
      });
    } catch (err: unknown) {
      setValidationError(
        err instanceof Error ? err.message : 'Unable to map lecture right now. Please try again.'
      );
    } finally {
      setIsMapping(false);
    }
  };

  const handleMapSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = urlInput.trim();
    if (!trimmed) {
      setValidationError('Paste a YouTube link, enter a PDF name, or type any lecture topic.');
      return;
    }

    const guessedType = trimmed.toLowerCase().endsWith('.pdf') ? 'Course PDF' : 'YouTube lecture';
    void mapWithGemini(trimmed, guessedType);
  };

  return (
    <>
      {/* Final CTA Band */}
      <section className="border-b border-slate-200/80 bg-slate-50/80 py-16 sm:py-24 dark:border-slate-800/80 dark:bg-[#0C121F]">
        <div className="mx-auto max-w-screen-2xl px-5 sm:px-8 lg:px-10 xl:px-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 dark:border-slate-800 dark:bg-[#101726]">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <h2
                  className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white"
                  style={{ textWrap: 'balance' }}
                >
                  Try GraphED with your own lecture
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  Paste a YouTube lecture link, PDF filename, or topic to preview how GraphED maps
                  your study material into connected concepts.
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span>Quick sample:</span>
                  {SAMPLE_LECTURE_PREVIEWS.map((sample) => (
                    <button
                      key={sample.id}
                      type="button"
                      disabled={isMapping}
                      onClick={() => {
                        setUrlInput(sample.title);
                        void mapWithGemini(sample.title, sample.sourceType);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-teal-500/40 hover:text-teal-700 disabled:opacity-50 cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-teal-300"
                    >
                      {sample.sourceType === 'YouTube lecture' ? (
                        <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      {sample.sourceType}
                    </button>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6">
                <form onSubmit={handleMapSubmit} className="space-y-3" noValidate>
                  <label
                    htmlFor="lecture-source-input"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    YouTube lecture URL, PDF filename, or topic
                  </label>
                  <div className="flex flex-col gap-2.5 sm:flex-row">
                    <input
                      id="lecture-source-input"
                      type="text"
                      value={urlInput}
                      disabled={isMapping}
                      onChange={(e) => {
                        setUrlInput(e.target.value);
                        if (validationError) setValidationError('');
                      }}
                      placeholder="e.g. Backpropagation in Neural Networks or Django ORM.pdf"
                      className="h-11 flex-1 rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-500 focus:outline-none disabled:opacity-60 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
                    />
                    <button
                      type="submit"
                      disabled={isMapping}
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-teal-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-teal-700 disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer dark:bg-teal-400 dark:text-slate-950 dark:hover:bg-teal-300"
                    >
                      {isMapping ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          Mapping…
                        </>
                      ) : (
                        <>
                          Preview map
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </div>
                  {validationError && (
                    <p
                      role="alert"
                      className="flex items-center gap-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {validationError}
                    </p>
                  )}
                </form>

                {/* Gemini-extracted concept map preview */}
                {mappedPreview && !isMapping && (
                  <div className="mt-4 rounded-xl border border-teal-500/35 bg-teal-500/[0.06] p-4 dark:border-teal-400/30 dark:bg-teal-400/[0.08]">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-teal-800 dark:text-teal-300">
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        Mapped {mappedPreview.concepts.length} core concepts
                      </span>
                      <span className={`font-medium ${DOMAIN_THEMES[mappedPreview.domain].textClass}`}>
                        {DOMAIN_THEMES[mappedPreview.domain].label}
                      </span>
                    </div>
                    <p className="mt-1 truncate font-mono text-xs text-slate-600 dark:text-slate-400">
                      {mappedPreview.title}
                    </p>
                    <div className="mt-3 space-y-1.5 text-xs text-slate-800 dark:text-slate-200">
                      {mappedPreview.links.map((link, idx) => (
                        <div
                          key={`${link.from}-${link.to}-${idx}`}
                          className="flex flex-wrap items-center gap-1.5"
                        >
                          <span className="font-semibold">{link.from}</span>
                          <span className="text-slate-500 dark:text-slate-400">
                            — {link.rel} →
                          </span>
                          <span className="font-semibold">{link.to}</span>
                        </div>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={onTryDemo}
                      className="mt-3 text-xs font-semibold text-teal-700 underline underline-offset-4 hover:text-teal-800 cursor-pointer dark:text-teal-300 dark:hover:text-teal-200"
                    >
                      Ask questions on the live demo graph →
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="py-10 sm:py-12">
        <div className="mx-auto max-w-screen-2xl px-5 sm:px-8 lg:px-10 xl:px-12">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
            <div>
              <a
                href="#top"
                className="font-display text-lg font-bold tracking-tight text-slate-950 dark:text-white"
              >
                GraphED
              </a>
              <p className="mt-2 max-w-md text-sm text-slate-600 dark:text-slate-400">
                Built by{' '}
                <strong className="font-semibold text-slate-800 dark:text-slate-200">
                  Nidhesh Soni
                </strong>{' '}
                and{' '}
                <strong className="font-semibold text-slate-800 dark:text-slate-200">
                  Mohit Sharma
                </strong>{' '}
                · Guided by{' '}
                <strong className="font-semibold text-slate-800 dark:text-slate-200">
                  Dr. Amit Sinhal
                </strong>
                .
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Institute of Engineering &amp; Technology (IET), JK Lakshmipat University
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-600 dark:text-slate-400">
              <a href="#problem" className="hover:text-slate-950 dark:hover:text-white">
                The problem
              </a>
              <a href="#reasoning" className="hover:text-slate-950 dark:hover:text-white">
                Reasoning graph
              </a>
              <a href="#demo" className="hover:text-slate-950 dark:hover:text-white">
                Live demo
              </a>
              <a href="#architecture" className="hover:text-slate-950 dark:hover:text-white">
                Architecture
              </a>
              <button
                type="button"
                onClick={onOpenDesignBrief}
                className="text-teal-700 hover:underline underline-offset-4 cursor-pointer dark:text-teal-300"
              >
                Design brief &amp; hero variants
              </button>
              <button
                type="button"
                onClick={onToggleTheme}
                className="inline-flex items-center gap-1.5 text-slate-700 hover:text-slate-950 cursor-pointer dark:text-slate-300 dark:hover:text-white"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                    Light mode
                  </>
                ) : (
                  <>
                    <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                    Dark mode
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
