import React, { useState, useRef, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { PWAInstallButton } from './PWAInstallButton';
import { ThemeToggle } from './ThemeToggle';

interface NavbarProps {
  activeSection: string;
  isDark: boolean;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'Systems', href: '#work', id: 'work' },
  { label: 'Expertise', href: '#services', id: 'services' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Education', href: '#education', id: 'education' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  isDark,
  onToggleTheme,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuContainerRef = useRef<HTMLDivElement | null>(null);
  const triggerBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 140);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handlePointerDown = (e: PointerEvent) => {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(e.target as Node)
      ) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        triggerBtnRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);

    const id = href.replace('#', '');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const element = document.getElementById(id);
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top: Math.max(0, y), behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 pt-[env(safe-area-inset-top)] transition-colors duration-200 ${
        scrolled
          ? 'bg-[var(--md-sys-color-background)]/92 backdrop-blur-md border-b border-[var(--md-sys-color-outline-variant)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1080px] mx-auto px-6 sm:px-8 h-16 flex items-center justify-between gap-4">
        {/* Appears only after scrolling past the Hero h1 to avoid double names */}
        <a
          href="#home"
          onClick={(e) => scrollToSection(e, '#home')}
          aria-hidden={!scrolled}
          tabIndex={scrolled ? 0 : -1}
          className={`font-display text-base font-bold tracking-[-0.02em] text-[var(--md-sys-color-on-surface)] hover:text-[var(--md-sys-color-primary)] transition-opacity duration-200 shrink-0 ${
            scrolled ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          Ashutosh Singh
        </a>

        {/* Right Controls: Compact 52x26 Day/Night Switcher + Anchored Pill Menu */}
        <div className="flex items-center gap-3 shrink-0">
          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />

          <div ref={menuContainerRef} className="relative">
            <button
              ref={triggerBtnRef}
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="site-nav-menu"
              className="w-10 h-10 inline-flex items-center justify-center rounded-xl m3-btn-tonal cursor-pointer shrink-0"
            >
              {menuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>

            {menuOpen && (
              <nav
                id="site-nav-menu"
                aria-label="Main Navigation"
                className="absolute right-0 top-[calc(100%+10px)] w-36 flex flex-col gap-2 origin-top-right"
              >
                <ul className="flex flex-col gap-2 w-full">
                  {NAV_LINKS.map((link, index) => {
                    const isActive = activeSection === link.id;
                    return (
                      <li
                        key={link.id}
                        style={{ animationDelay: `${index * 24}ms` }}
                        className="w-full animate-gpu-scale-in"
                      >
                        <a
                          href={link.href}
                          aria-current={isActive ? 'location' : undefined}
                          onClick={(e) => scrollToSection(e, link.href)}
                          className={`w-full inline-flex items-center justify-center min-h-[38px] px-4 py-1.5 rounded-full font-sans text-[14px] whitespace-nowrap shadow-[var(--md-sys-elevation-2)] border transition-transform duration-150 ease-out hover:-translate-x-0.5 active:scale-95 ${
                            isActive
                              ? 'bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] border-transparent font-semibold'
                              : 'bg-[var(--md-sys-color-surface)] text-[var(--md-sys-color-on-surface)] border-[var(--md-sys-color-outline-variant)] font-medium hover:bg-[var(--md-sys-color-surface-high)]'
                          }`}
                        >
                          {link.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>

                <PWAInstallButton
                  compact
                  onInstalled={() => setMenuOpen(false)}
                  className="w-full"
                />
              </nav>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
