import React, { useState, useRef, useEffect } from 'react';
import { Check, Moon, Palette, Sun } from 'lucide-react';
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
    className={`w-full min-h-[42px] px-3 py-2 rounded-2xl flex items-center justify-between gap-2.5 text-left font-sans text-[13px] cursor-pointer transition-all duration-150 ${
      isSelected
        ? 'clay-inset font-semibold text-[var(--clay-accent)]'
        : 'text-[var(--clay-text)] font-medium hover:bg-[var(--clay-surface-soft)]'
    }`}
  >
    <span className="flex items-center gap-2.5 min-w-0">
      <span
        aria-hidden="true"
        className="w-5 h-5 rounded-full clay-swatch-orb shrink-0 inline-flex items-center justify-center border border-white/40"
        style={{
          background: `linear-gradient(135deg, ${theme.surface} 0%, ${theme.bg} 46%, ${theme.accent} 46%, ${theme.accent} 100%)`,
        }}
      />
      <span className="truncate">{theme.name}</span>
    </span>
    {isSelected && (
      <Check
        className="w-4 h-4 text-[var(--clay-accent)] shrink-0 animate-gpu-scale-in"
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
  const containerRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const handleSelect = (id: ThemeId) => {
    onSelectTheme(id);
    setOpen(false);
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={`Change theme (current: ${activeTheme.name})`}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-controls="clay-theme-menu"
        className="h-10 px-3 sm:px-3.5 rounded-2xl clay-btn inline-flex items-center gap-2 font-sans text-[13px] font-semibold text-[var(--clay-text)] cursor-pointer shrink-0 whitespace-nowrap"
      >
        <span
          aria-hidden="true"
          className="w-4 h-4 rounded-full clay-swatch-orb shrink-0 border border-white/50"
          style={{
            background: `linear-gradient(135deg, ${activeTheme.surface} 0%, ${activeTheme.surface} 45%, ${activeTheme.accent} 45%, ${activeTheme.accent} 100%)`,
          }}
        />
        <span className="hidden sm:inline">{activeTheme.name}</span>
        <Palette className="w-3.5 h-3.5 text-[var(--clay-text-muted)] shrink-0" aria-hidden="true" />
      </button>

      {open && (
        <div
          id="clay-theme-menu"
          role="menu"
          aria-label="Choose color theme"
          className="absolute right-0 top-[calc(100%+10px)] w-60 max-w-[calc(100vw-2rem)] rounded-[24px] clay-popover p-3 z-50 origin-top-right animate-gpu-scale-in"
        >
          <div className="mb-2.5">
            <div className="flex items-center gap-1.5 px-2.5 pb-1.5 text-[11px] font-semibold tracking-[0.06em] uppercase text-[var(--clay-text-muted)]">
              <Sun className="w-3.5 h-3.5 text-[var(--clay-accent)]" aria-hidden="true" />
              <span>Light Themes</span>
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
            className="h-px my-2.5 mx-2 bg-[var(--clay-divider)]"
            aria-hidden="true"
          />

          <div>
            <div className="flex items-center gap-1.5 px-2.5 pb-1.5 text-[11px] font-semibold tracking-[0.06em] uppercase text-[var(--clay-text-muted)]">
              <Moon className="w-3.5 h-3.5 text-[var(--clay-accent)]" aria-hidden="true" />
              <span>Dark Themes</span>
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
