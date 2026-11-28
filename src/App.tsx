import { useEffect, useRef, useState } from 'react';
import ArchitectureSection from './components/ArchitectureSection';
import DesignBriefDrawer from './components/DesignBriefDrawer';
import FinalCtaFooter from './components/FinalCtaFooter';
import HeroSection from './components/HeroSection';
import HowItWorksSection from './components/HowItWorksSection';
import InteractiveGraphSection from './components/InteractiveGraphSection';
import LiveDemoSection from './components/LiveDemoSection';
import MultiHopSection from './components/MultiHopSection';
import Navbar from './components/Navbar';
import ProblemComparison from './components/ProblemComparison';
import ProofMetricsSection from './components/ProofMetricsSection';
import { HERO_HEADLINE_OPTIONS, HeroHeadlineOption } from './data/graphData';

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark';
    const saved = window.localStorage.getItem('graphed-theme');
    return saved === 'light' ? 'light' : 'dark';
  });

  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [headlineId, setHeadlineId] = useState<HeroHeadlineOption['id']>('connect');
  const [briefOpen, setBriefOpen] = useState(false);

  const demoInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('graphed-theme', theme);
  }, [theme]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const listener = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, []);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleTryDemo = () => {
    const demoEl = document.getElementById('demo');
    if (demoEl) {
      demoEl.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      window.setTimeout(() => {
        demoInputRef.current?.focus({ preventScroll: true });
      }, 450);
    }
  };

  const activeHeadline =
    HERO_HEADLINE_OPTIONS.find((opt) => opt.id === headlineId) ?? HERO_HEADLINE_OPTIONS[0];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] transition-colors duration-200 dark:bg-[#090D16] dark:text-[#EEF2F8]">
      <Navbar onTryDemo={handleTryDemo} />

      <main>
        <HeroSection
          headlineOption={activeHeadline}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          reducedMotion={reducedMotion}
          onTryDemo={handleTryDemo}
        />

        <ProblemComparison />

        <MultiHopSection theme={theme} reducedMotion={reducedMotion} />

        <InteractiveGraphSection theme={theme} reducedMotion={reducedMotion} />

        <HowItWorksSection />

        <ProofMetricsSection reducedMotion={reducedMotion} />

        <LiveDemoSection
          theme={theme}
          reducedMotion={reducedMotion}
          inputRef={demoInputRef}
        />

        <ArchitectureSection />
      </main>

      <FinalCtaFooter
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onOpenDesignBrief={() => setBriefOpen(true)}
        onTryDemo={handleTryDemo}
      />

      <DesignBriefDrawer
        open={briefOpen}
        onClose={() => setBriefOpen(false)}
        activeHeadlineId={headlineId}
        onSelectHeadline={setHeadlineId}
      />
    </div>
  );
}
