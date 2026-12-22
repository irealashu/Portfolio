import React, { useState, useRef, useEffect } from 'react';
import { Check, ChevronDown, Moon, Palette, Sun } from 'lucide-react';
import {
  DARK_THEMES,
  LIGHT_THEMES,
  ThemeDefinition,
  ThemeId,
} from '../hooks/useTheme';

interface ThemeToggleProps {
  themeId: ThemeId;
  activeTheme: ThemeDefinition;
  onSelectTheme: (id: ThemeId) => void;
  className?: string;
}

const ThemeOptionRow: React.FC<{
  theme: ThemeDefinition;
  isSelected: boolean;
  onSelect: (id: ThemeId) => void;
}> = ({ theme, isSelected, onSelect }) => (
  <button
    type="button"
    role="menuitemradio"
    aria-checked={isSelected}
    onClick={() => onSelect(theme.id)}
    className={`w-full min-h-[38px] px-2.5 py-1.5 rounded-xl flex items-center justify-between gap-2 text-left font-sans text-[13px] cursor-pointer transition-all duration-150 ${
      isSelected
        ? 'clay-inset font-semibold text-[var(--clay-accent)]'
        : 'text-[var(--clay-text)] font-medium hover:bg-[var(--clay-surface-soft)]'
    }`}
  >
    <span className="flex items-center gap-2 min-w-0">
      <span
        aria-hidden="true"
        className="w-4 h-4 rounded-full clay-swatch-orb shrink-0 inline-flex items-center justify-center border border-white/40"
        style={{
          background: `linear-gradient(135deg, ${theme.surface} 0%, ${theme.bg} 46%, ${theme.accent} 46%, ${theme.accent} 100%)`,
        }}
      />
      <span className="truncate">{theme.name}</span>
    </span>
    {isSelected && (
      <Check
        className="w-3.5 h-3.5 text-[var(--clay-accent)] shrink-0 animate-gpu-scale-in"
        aria-hidden="true"
      />
    )}
  </button>
);

export const ThemeToggle: React.FC<ThemeToggleProps> = ({
  themeId,
  activeTheme,
  onSelectTheme,
  className = '',
}) => {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open || !menuRef.current) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    menuRef.current.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'nearest',
    });
  }, [open]);

  const handleSelect = (id: ThemeId) => {
    onSelectTheme(id);
  };

  return (
    <div className={`w-full ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={`Themes (current: ${activeTheme.name})`}
        aria-expanded={open}
        aria-controls="clay-theme-menu"
        className="w-full min-h-[40px] px-3.5 py-2 rounded-2xl clay-btn inline-flex items-center justify-between gap-2 font-sans text-[13px] font-semibold text-[var(--clay-text)] cursor-pointer whitespace-nowrap"
      >
        <span className="flex items-center gap-2 min-w-0">
          <span
            aria-hidden="true"
            className="w-4 h-4 rounded-full clay-swatch-orb shrink-0 border border-white/50"
            style={{
              background: `linear-gradient(135deg, ${activeTheme.surface} 0%, ${activeTheme.surface} 45%, ${activeTheme.accent} 45%, ${activeTheme.accent} 100%)`,
            }}
          />
          <span className="truncate">Themes</span>
        </span>
        <span className="inline-flex items-center gap-1.5 shrink-0 text-[var(--clay-text-muted)]">
          <Palette className="w-3.5 h-3.5" aria-hidden="true" />
          <ChevronDown
            className={`w-3.5 h-3.5 transition-transform duration-150 ${
              open ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </span>
      </button>

      {open && (
        <div
          ref={menuRef}
          id="clay-theme-menu"
          role="menu"
          aria-label="Choose color theme"
          className="mt-2 pt-2 px-0.5 animate-gpu-fade-in"
        >
          <div className="mb-2">
            <div className="flex items-center gap-1.5 px-2 pb-1 text-[10px] font-semibold tracking-[0.06em] uppercase text-[var(--clay-text-muted)]">
              <Sun className="w-3 h-3 text-[var(--clay-accent)]" aria-hidden="true" />
              <span>Light</span>
            </div>
            <div className="space-y-1">
              {LIGHT_THEMES.map((theme) => (
                <ThemeOptionRow
                  key={theme.id}
                  theme={theme}
                  isSelected={themeId === theme.id}
                  onSelect={handleSelect}
                />
              ))}
            </div>
          </div>

          <div
            className="h-px my-2 mx-2 bg-[var(--clay-divider)]"
            aria-hidden="true"
          />

          <div>
            <div className="flex items-center gap-1.5 px-2 pb-1 text-[10px] font-semibold tracking-[0.06em] uppercase text-[var(--clay-text-muted)]">
              <Moon className="w-3 h-3 text-[var(--clay-accent)]" aria-hidden="true" />
              <span>Dark</span>
            </div>
            <div className="space-y-1">
              {DARK_THEMES.map((theme) => (
                <ThemeOptionRow
                  key={theme.id}
                  theme={theme}
                  isSelected={themeId === theme.id}
                  onSelect={handleSelect}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ThemeToggle;
