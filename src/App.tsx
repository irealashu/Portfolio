import React, { useState, useEffect, useRef } from 'react';
import { ArrowUp, CheckCircle2, WifiOff } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { RiskAdvisory } from './components/RiskAdvisory';
import { ExperienceSection, SkillsAndEducationSection } from './components/TechStack';
import { Projects } from './components/Projects';
import { Footer } from './components/Footer';
import { useOnlineStatus } from './hooks/usePWAInstall';
import { useTheme } from './hooks/useTheme';

const SECTION_IDS = [
  'home',
  'about',
  'experience',
  'work',
  'services',
  'skills',
  'education',
  'contact',
];

export const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const isOnline = useOnlineStatus();
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    let rafId: number | null = null;

    const updateActiveSection = () => {
      rafId = null;
      const scrollY = window.scrollY;
      setShowBackToTop(scrollY > 520);

      if (scrollY < 100) {
        setActiveSection('home');
        return;
      }

      const nearBottom =
        window.innerHeight + scrollY >= document.documentElement.scrollHeight - 48;
      if (nearBottom) {
        setActiveSection('contact');
        return;
      }

      const triggerOffset = window.innerWidth < 1024 ? 140 : 120;
      let current = SECTION_IDS[0];
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= triggerOffset) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateActiveSection);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    updateActiveSection();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const triggerToast = (message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 3000);
  };

  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <div className="min-h-dvh bg-[var(--md-sys-color-background)] text-[var(--md-sys-color-on-surface)] antialiased">
      {/* Skip to Main Content Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-xl focus:bg-[var(--md-sys-color-primary)] focus:text-[var(--md-sys-color-on-primary)] focus:font-sans focus:text-[13px] focus:font-semibold"
      >
        Skip to content
      </a>

      {/* Top Navigation & Full-Bleed Editorial Flow */}
      <Navbar
        activeSection={activeSection}
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />

      <main
        id="main-content"
        className="w-full pb-[env(safe-area-inset-bottom)]"
      >
        <Hero />
        <ExperienceSection />
        <Projects />
        <RiskAdvisory />
        <SkillsAndEducationSection />
        <Footer onCopySuccess={triggerToast} />
      </main>

      {/* Offline Status Pill */}
      {!isOnline && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-[calc(1.5rem+env(safe-area-inset-bottom))] left-5 z-50 flex items-center gap-2 px-4 py-2.5 rounded-2xl m3-card-elevated text-[var(--md-sys-color-on-surface)] font-sans text-[13px] font-semibold animate-gpu-fade-up"
        >
          <WifiOff className="w-3.5 h-3.5 text-[var(--md-sys-color-on-surface-variant)] shrink-0" aria-hidden="true" />
          <span>Offline · Viewing cached copy</span>
        </div>
      )}

      {/* Persistent Live Region for Clipboard Snackbar */}
      <div
        role="status"
        aria-live="polite"
        className="fixed top-[calc(4.75rem+env(safe-area-inset-top))] lg:top-6 left-1/2 -translate-x-1/2 z-50 pointer-events-none"
      >
        {toastMessage && (
          <div className="flex items-center gap-2.5 px-5 py-3 rounded-2xl m3-card-elevated text-[var(--md-sys-color-on-surface)] font-sans text-[13px] font-semibold animate-gpu-fade-up">
            <CheckCircle2 className="w-4 h-4 text-[var(--md-sys-color-primary)] shrink-0" aria-hidden="true" />
            <span>{toastMessage}</span>
          </div>
        )}
      </div>

      {/* Material 3 FAB Back-to-Top Button */}
      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll back to top"
          className="fixed bottom-[calc(1.5rem+env(safe-area-inset-bottom))] right-6 z-40 w-12 h-12 inline-flex items-center justify-center rounded-2xl bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)] border border-[var(--md-sys-color-outline-variant)] shadow-[var(--md-sys-elevation-2)] transition-transform duration-150 ease-out hover:-translate-y-0.5 active:scale-95 cursor-pointer animate-gpu-scale-in"
        >
          <ArrowUp className="w-4 h-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
};

export default App;
