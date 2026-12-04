import React from 'react';

interface ThemeToggleProps {
  isDark: boolean;
  onToggle: () => void;
  className?: string;
}

/**
 * Compact (52x26) tactile Day/Night pill switcher with sun/clouds and moon/stars microinteractions.
 */
export const ThemeToggle: React.FC<ThemeToggleProps> = ({
  isDark,
  onToggle,
  className = '',
}) => {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      onClick={onToggle}
      className={`sky-switch ${isDark ? 'is-dark' : 'is-light'} ${className}`}
    >
      {/* Day Sky Gradient, Halo & Clouds */}
      <span className="sky-switch-day-bg" aria-hidden="true">
        <span className="sky-switch-sun-halo" />
        <svg
          viewBox="0 0 52 26"
          className="sky-switch-clouds-back"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 26C12 22.8 14.5 20.2 17.8 20.2C18.8 20.2 19.8 20.5 20.6 21C21.8 18.4 24.4 16.6 27.4 16.6C29.2 16.6 30.8 17.3 32 18.4C33.6 14.4 37.5 11.6 42 11.6C43.6 11.6 45 12 46.3 12.6C47.5 8.8 50.6 6 54 6V26H12Z"
            fill="#CEE3F5"
            fillOpacity="0.92"
          />
        </svg>
        <svg
          viewBox="0 0 52 26"
          className="sky-switch-clouds-front"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M17 26C17 23.5 19 21.5 21.5 21.5C22.5 21.5 23.5 21.9 24.3 22.5C25.4 20.1 27.8 18.4 30.6 18.4C32.5 18.4 34.2 19.2 35.4 20.5C36.9 17.6 39.8 15.6 43.2 15.6C45 15.6 46.6 16.1 48 17C49.2 13 52 10.2 55 10.2V26H17Z"
            fill="#FFFFFF"
          />
        </svg>
      </span>

      {/* Night Sky Gradient, Lunar Halo & Stars */}
      <span className="sky-switch-night-bg" aria-hidden="true">
        <span className="sky-switch-moon-halo" />
        <svg
          viewBox="0 0 52 26"
          className="sky-switch-stars"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12.5 6L13.2 8L15.2 8.7L13.2 9.4L12.5 11.4L11.8 9.4L9.8 8.7L11.8 8L12.5 6Z"
            fill="#F1F5FB"
          />
          <path
            d="M23.5 11.5L24 13L25.5 13.5L24 14L23.5 15.5L23 14L21.5 13.5L23 13L23.5 11.5Z"
            fill="#F1F5FB"
          />
          <circle cx="8" cy="13.5" r="0.85" fill="#E3EAF4" />
          <circle cx="11" cy="19.5" r="0.75" fill="#C9D3E3" />
          <circle cx="18" cy="17.5" r="0.8" fill="#DCE4F0" />
          <circle cx="20" cy="8.5" r="0.7" fill="#C9D3E3" />
        </svg>
      </span>

      {/* Tactile Sliding Sun / Moon Thumb */}
      <span className="sky-switch-thumb" aria-hidden="true">
        <span className="sky-switch-sun" />
        <span className="sky-switch-moon">
          <span className="sky-switch-crater sky-switch-crater-1" />
          <span className="sky-switch-crater sky-switch-crater-2" />
          <span className="sky-switch-crater sky-switch-crater-3" />
        </span>
      </span>
    </button>
  );
};

export default ThemeToggle;
