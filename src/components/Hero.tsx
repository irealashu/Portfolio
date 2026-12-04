import React from 'react';

export const Hero: React.FC = () => {
  return (
    <>
      {/* 1. Executive Portfolio Header (#home) */}
      <section
        id="home"
        aria-label="Introduction"
        className="pt-[calc(5.75rem+env(safe-area-inset-top))] sm:pt-[calc(7rem+env(safe-area-inset-top))] pb-10 sm:pb-14 bg-gradient-to-b from-[var(--md-sys-color-surface-low)] to-[var(--md-sys-color-background)] border-b border-[var(--md-sys-color-outline-variant)]"
      >
        <div className="max-w-[1080px] mx-auto px-6 sm:px-8">
          <div className="flex flex-col md:flex-row-reverse md:items-center md:justify-between gap-6 md:gap-12">
            {/* Desktop Portrait (balanced on right) */}
            <img
              src="./dp.jpg"
              alt="Ashutosh Singh"
              width={144}
              height={144}
              decoding="async"
              referrerPolicy="no-referrer"
              className="hidden md:block w-32 h-32 lg:w-36 lg:h-36 rounded-2xl object-cover object-top border border-[var(--md-sys-color-outline-variant)] shrink-0"
            />

            {/* Primary Identity & Summary */}
            <div className="min-w-0 max-w-2xl">
              {/* Mobile: compact inline portrait + name/role row */}
              <div className="flex items-center gap-4 md:block mb-4 md:mb-3">
                <img
                  src="./dp.jpg"
                  alt="Ashutosh Singh"
                  width={64}
                  height={64}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="md:hidden w-16 h-16 rounded-2xl object-cover object-top border border-[var(--md-sys-color-outline-variant)] shrink-0"
                />
                <div className="min-w-0">
                  <h1 className="font-display text-[clamp(1.75rem,4.5vw,3.25rem)] font-bold tracking-[-0.03em] text-[var(--md-sys-color-on-surface)] leading-[1.08]">
                    Ashutosh Singh
                  </h1>
                  <p className="font-sans text-[14px] sm:text-base font-medium text-[var(--md-sys-color-primary)] mt-1">
                    Cyber &amp; Digital Risk Advisory · PwC India
                  </p>
                </div>
              </div>

              <p className="font-sans text-[15px] sm:text-base text-[var(--md-sys-color-on-surface-variant)] leading-[1.7] max-w-[58ch]">
                Computerized System Validation, IT General Controls, and audit readiness for regulated pharmaceutical labs and enterprise platforms.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Background Section (#about) */}
      <section
        id="about"
        className="py-12 sm:py-16"
      >
        <div className="max-w-[1080px] mx-auto px-6 sm:px-8 grid grid-cols-1 md:grid-cols-[220px_1fr] gap-6 md:gap-12 items-start">
          <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[var(--md-sys-color-on-surface)]">
            Background
          </h2>

          <div className="space-y-4 font-sans text-[15px] text-[var(--md-sys-color-on-surface-variant)] leading-[1.75] max-w-[64ch]">
            <p>
              Over the past 5+ years, I&apos;ve moved from running analytical tests in pharma Quality Control labs to handling Computerized System Validation and enterprise IT risk.
            </p>
            <p>
              Starting on the lab floor changed how I look at compliance. I&apos;ve used these instruments and signed off on batch records myself, so I focus on how teams actually use a system every day and align those workflows with GAMP 5, 21 CFR Part 11, EU GMP Annex 11, and ALCOA++ rules.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};
