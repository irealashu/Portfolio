import React from 'react';

export const Hero: React.FC = () => {
  return (
    <>
      {/* 1. Executive Portfolio Header (#home) */}
      <section
        id="home"
        aria-label="Introduction"
        className="pt-[calc(5.25rem+env(safe-area-inset-top))] sm:pt-[calc(6.25rem+env(safe-area-inset-top))] pb-6 sm:pb-8"
      >
        <div className="max-w-[1080px] mx-auto px-5 sm:px-8">
          <div className="rounded-[32px] clay-card-hero p-7 sm:p-10 md:p-12">
            <div className="flex flex-col md:flex-row-reverse md:items-center md:justify-between gap-6 md:gap-12">
              {/* Desktop Portrait (balanced on right) */}
              <div className="hidden md:block p-2 rounded-[28px] clay-portrait-frame shrink-0">
                <img
                  src="./dp.jpg"
                  alt="Ashutosh Singh"
                  width={144}
                  height={144}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-32 h-32 lg:w-36 lg:h-36 rounded-[20px] object-cover object-top block"
                />
              </div>

              {/* Primary Identity & Summary */}
              <div className="min-w-0 max-w-2xl">
                {/* Mobile: compact inline portrait + name/role row */}
                <div className="flex items-center gap-4 md:block mb-4 md:mb-3">
                  <div className="md:hidden p-1.5 rounded-[22px] clay-portrait-frame shrink-0">
                    <img
                      src="./dp.jpg"
                      alt="Ashutosh Singh"
                      width={64}
                      height={64}
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 rounded-[16px] object-cover object-top block"
                    />
                  </div>
                  <div className="min-w-0">
                    <h1 className="font-display text-[clamp(1.75rem,4.5vw,3.25rem)] font-bold tracking-[-0.03em] text-[var(--clay-text)] leading-[1.08]">
                      Ashutosh Singh
                    </h1>
                    <p className="font-sans text-[14px] sm:text-base font-semibold text-[var(--clay-accent)] mt-1.5">
                      Cyber &amp; Digital Risk Advisory · PwC India
                    </p>
                  </div>
                </div>

                <p className="font-sans text-[15px] sm:text-base text-[var(--clay-text-muted)] leading-[1.7] max-w-[58ch]">
                  Computerized System Validation, IT General Controls, and audit readiness for regulated pharmaceutical labs and enterprise platforms.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Background Section (#about) */}
      <section
        id="about"
        className="py-6 sm:py-8"
      >
        <div className="max-w-[1080px] mx-auto px-5 sm:px-8">
          <div className="rounded-[28px] clay-card p-7 sm:p-9 grid grid-cols-1 md:grid-cols-[200px_1fr] gap-5 md:gap-10 items-start">
            <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[var(--clay-text)]">
              Background
            </h2>

            <div className="space-y-4 font-sans text-[15px] text-[var(--clay-text-muted)] leading-[1.75] max-w-[64ch]">
              <p>
                Over the past 5+ years, I&apos;ve moved from running analytical tests in pharma Quality Control labs to handling Computerized System Validation and enterprise IT risk.
              </p>
              <p>
                Starting on the lab floor changed how I look at compliance. I&apos;ve used these instruments and signed off on batch records myself, so I focus on how teams actually use a system every day and align those workflows with GAMP 5, 21 CFR Part 11, EU GMP Annex 11, and ALCOA++ rules.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
