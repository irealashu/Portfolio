import React, { useState, useEffect } from 'react';
import {
  Menu,
  X,
  ShieldCheck,
  Home,
  User,
  Award,
  Layers,
  GraduationCap,
  Briefcase,
  Cpu,
  Mail,
  ChevronRight,
} from 'lucide-react';
import { PWAInstallButton } from './PWAInstallButton';

interface NavbarProps {
  activeSection: string;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home', id: 'home', Icon: Home },
  { label: 'About', href: '#about', id: 'about', Icon: User },
  { label: 'Expertise', href: '#services', id: 'services', Icon: Award },
  { label: 'Skills', href: '#skills', id: 'skills', Icon: Layers },
  { label: 'Education', href: '#education', id: 'education', Icon: GraduationCap },
  { label: 'Experience', href: '#experience', id: 'experience', Icon: Briefcase },
  { label: 'Systems', href: '#work', id: 'work', Icon: Cpu },
  { label: 'Contact', href: '#contact', id: 'contact', Icon: Mail },
];

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const wasMobileOpen = mobileOpen;
    setMobileOpen(false);
    if (wasMobileOpen) {
      document.body.style.overflow = '';
    }

    const id = href.replace('#', '');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const performScroll = () => {
      const element = document.getElementById(id);
      if (element) {
        const yOffset = window.innerWidth < 1024 ? -68 : 0;
        const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
        window.scrollTo({ top: y, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }
    };

    if (wasMobileOpen) {
      window.requestAnimationFrame(performScroll);
    } else {
      performScroll();
    }
  };

  return (
    <>
      {/* Mobile & Tablet Top Bar (extends seamlessly behind translucent standalone status bar) */}
      <header className="lg:hidden fixed top-0 inset-x-0 z-50 pt-[env(safe-area-inset-top)] bg-[#E0E5EC] shadow-[0_6px_16px_rgba(163,173,190,0.40)] border-b border-white/55 px-4">
        <div className="h-16 flex items-center justify-between">
        <a
          href="#home"
          onClick={(e) => scrollToSection(e, '#home')}
          className="flex items-center gap-3 min-w-0 py-1"
        >
          <span className="p-0.5 rounded-full neu-avatar-ring shrink-0">
            <img
              src="./dp.jpg"
              alt="Ashutosh Singh"
              width={34}
              height={34}
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-8.5 h-8.5 rounded-full object-cover"
            />
          </span>
          <div className="min-w-0">
            <span className="block font-display text-sm font-bold text-[#141921] leading-tight truncate">
              Ashutosh Singh
            </span>
            <span className="block font-mono text-[11px] font-medium text-[#3F4959] leading-tight truncate">
              Associate - PwC India
            </span>
          </div>
        </a>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation drawer"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          className="w-11 h-11 inline-flex items-center justify-center rounded-xl neu-btn text-[#141921] transition-transform duration-150 active:scale-95 cursor-pointer shrink-0"
        >
          <Menu className="w-5 h-5" aria-hidden="true" />
        </button>
        </div>
      </header>

      {/* Dedicated Mobile Neumorphic Slide-Over Sheet */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-[60] flex justify-end bg-[#141921]/30 backdrop-blur-xs animate-gpu-fade-in"
          onClick={() => setMobileOpen(false)}
        >
          <div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="w-[min(82vw,300px)] h-dvh bg-[#E0E5EC] border-l border-white/60 shadow-[-12px_0_28px_rgba(148,158,176,0.48)] flex flex-col animate-gpu-slide-right"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Compact Sheet Header */}
            <div className="pt-[env(safe-area-inset-top)] px-5 shrink-0">
              <div className="flex items-center justify-between gap-3 h-16">
              <div className="min-w-0">
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#404A5A]">
                  Navigation
                </p>
                <p className="font-display text-sm font-bold text-[#141921] truncate">
                  Ashutosh Singh
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation drawer"
                className="w-11 h-11 inline-flex items-center justify-center rounded-xl neu-btn text-[#141921] transition-transform duration-150 active:scale-95 cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
              </div>
            </div>

            <div className="px-5">
              <div className="neu-divider" />
            </div>

            {/* Left-Aligned, Thumb-Friendly Navigation Links */}
            <nav
              aria-label="Mobile Navigation"
              className="flex-1 min-h-0 overflow-y-auto px-4 py-[clamp(0.5rem,1.6dvh,1rem)]"
            >
              <ul className="space-y-[clamp(0.25rem,0.7dvh,0.4rem)]">
                {NAV_LINKS.map((link) => {
                  const isActive = activeSection === link.id;
                  const IconComponent = link.Icon;
                  return (
                    <li key={link.id}>
                      <a
                        href={link.href}
                        aria-current={isActive ? 'location' : undefined}
                        onClick={(e) => scrollToSection(e, link.href)}
                        className={`flex items-center justify-between min-h-[44px] px-4 py-[clamp(0.5rem,1.2dvh,0.75rem)] rounded-xl font-sans text-sm transition-transform duration-150 active:scale-98 ${
                          isActive
                            ? 'neu-inset text-[#141921] font-semibold'
                            : 'text-[#2F3745] font-medium hover:text-[#141921]'
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <IconComponent
                            className={`w-4 h-4 shrink-0 ${
                              isActive ? 'text-[#141921]' : 'text-[#3F4959]'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{link.label}</span>
                        </span>
                        {isActive && (
                          <ChevronRight className="w-4 h-4 text-[#252C38] shrink-0" aria-hidden="true" />
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Compact Sheet Footer */}
            <div className="px-5 pt-3 pb-[calc(1rem+env(safe-area-inset-bottom))] shrink-0">
              <div className="neu-divider mb-3.5" />
              <PWAInstallButton
                onInstalled={() => setMobileOpen(false)}
                className="w-full mb-3"
              />
              <p className="font-mono text-[11px] font-medium text-[#2F3745]">
                PwC India · Gurugram
              </p>
              <p className="font-mono text-[10px] text-[#404A5A] mt-0.5">
                © {new Date().getFullYear()} Ashutosh Singh
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Desktop Left Sticky Neumorphic Rail (Fluid percentage width & viewport-height scaling) */}
      <aside
        aria-label="Profile sidebar"
        className="hidden lg:flex flex-col justify-center lg:w-[21%] lg:min-w-[232px] lg:max-w-[292px] shrink-0 h-dvh sticky top-0 py-[clamp(0.75rem,2.4dvh,1.5rem)] pl-[clamp(0.875rem,1.6vw,1.5rem)] pr-2 select-none"
      >
        <div className="neu-raised rounded-3xl flex flex-col justify-between items-center w-full max-h-full text-center px-[clamp(0.9rem,1.35vw,1.35rem)] py-[clamp(0.9rem,2.2dvh,1.65rem)] overflow-y-auto">
          {/* Top Profile Identity Block */}
          <div className="w-full flex flex-col items-center shrink-0">
            <div className="relative mb-[clamp(0.45rem,1.3dvh,0.95rem)] p-1 rounded-full neu-avatar-ring transition-transform duration-200 ease-out hover:scale-103">
              <img
                src="./dp.jpg"
                alt="Ashutosh Singh"
                width={80}
                height={80}
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-[clamp(3.25rem,8.5dvh,5rem)] h-[clamp(3.25rem,8.5dvh,5rem)] rounded-full object-cover"
              />
              <span
                title="Verified Cyber & Digital Risk Practitioner"
                className="absolute bottom-0 right-0 w-[clamp(1.25rem,2.8dvh,1.5rem)] h-[clamp(1.25rem,2.8dvh,1.5rem)] rounded-full neu-btn-accent text-white flex items-center justify-center ring-2 ring-[#E0E5EC]"
              >
                <ShieldCheck className="w-[clamp(0.7rem,1.6dvh,0.875rem)] h-[clamp(0.7rem,1.6dvh,0.875rem)]" aria-hidden="true" />
              </span>
            </div>

            <p className="font-display text-[clamp(0.95rem,2.05dvh,1.1875rem)] font-bold tracking-tight text-[#141921] leading-snug">
              Ashutosh Singh
            </p>

            <p className="font-mono text-[clamp(0.625rem,1.3dvh,0.6875rem)] font-semibold tracking-[0.05em] text-[#2F3745] mt-0.5">
              Associate - PwC India
            </p>

            <p className="font-mono text-[clamp(0.6rem,1.2dvh,0.6875rem)] text-[#404A5A] mt-0.5 leading-snug">
              Cyber &amp; Digital Risk · Gurugram
            </p>
          </div>

          <div className="w-full px-1 my-[clamp(0.5rem,1.6dvh,1.15rem)] shrink-0">
            <div className="neu-divider" />
          </div>

          {/* Center Vertical Navigation Menu (Fluid vertical rhythm so all 8 items always fit cleanly) */}
          <nav
            aria-label="Main Navigation"
            className="w-full flex-1 flex flex-col justify-center min-h-0"
          >
            <ul className="flex flex-col items-center space-y-[clamp(0.125rem,0.55dvh,0.375rem)] w-full">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                const IconComponent = link.Icon;
                return (
                  <li key={link.id} className="w-full">
                    <a
                      href={link.href}
                      aria-current={isActive ? 'location' : undefined}
                      onClick={(e) => scrollToSection(e, link.href)}
                      className={`flex items-center gap-3 w-full px-[clamp(0.75rem,1.1vw,1rem)] py-[clamp(0.35rem,0.95dvh,0.625rem)] rounded-xl font-sans text-[clamp(0.75rem,1.55dvh,0.84rem)] leading-tight transition-transform duration-150 ease-out hover:translate-x-0.5 active:scale-98 whitespace-nowrap ${
                        isActive
                          ? 'neu-inset text-[#141921] font-semibold'
                          : 'text-[#2F3745] font-medium hover:text-[#141921]'
                      }`}
                    >
                      <IconComponent
                        className={`w-[clamp(0.875rem,1.8dvh,1rem)] h-[clamp(0.875rem,1.8dvh,1rem)] shrink-0 stroke-[1.6] ${
                          isActive ? 'text-[#141921]' : 'text-[#3F4959]'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{link.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Clean Bottom Install Action & Copyright */}
          <div className="w-full mt-[clamp(0.5rem,1.5dvh,1.1rem)] shrink-0">
            <div className="neu-divider mb-[clamp(0.5rem,1.3dvh,0.9rem)]" />
            <PWAInstallButton compact className="w-full mb-[clamp(0.45rem,1.1dvh,0.8rem)]" />
            <p className="font-mono text-[clamp(0.6rem,1.15dvh,0.65rem)] text-[#404A5A]">
              © {new Date().getFullYear()} Ashutosh Singh
            </p>
          </div>
        </div>
      </aside>
    </>
  );
};
