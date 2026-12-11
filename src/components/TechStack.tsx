import React from 'react';
import { ChevronDown } from 'lucide-react';
import {
  COMPETENCY_GROUPS,
  EDUCATION_ITEMS,
  CAREER_MILESTONES,
} from '../data/portfolioData';

export const ExperienceSection: React.FC = () => {
  return (
    <section
      id="experience"
      className="py-8 sm:py-12"
    >
      <div className="max-w-[1080px] mx-auto px-5 sm:px-8">
        <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[var(--clay-text)] mb-6">
          Work experience
        </h2>

        <div className="space-y-5">
          {CAREER_MILESTONES.map((milestone) => (
            <article
              key={milestone.organization}
              className="rounded-[28px] clay-card p-6 sm:p-8 grid grid-cols-1 md:grid-cols-[200px_1fr] gap-5 md:gap-10"
            >
              {/* Left Column: Period, Location & Company Logo */}
              <div className="flex md:flex-col items-center md:items-start justify-between md:justify-start gap-3">
                <div className="rounded-2xl bg-white px-2.5 py-1.5 shadow-xs border border-black/5 shrink-0">
                  <img
                    src={milestone.logoUrl}
                    alt={`${milestone.organization} logo`}
                    width={56}
                    height={32}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-14 h-8 object-contain block"
                  />
                </div>
                <div className="text-right md:text-left">
                  <p className="font-sans text-[13px] font-semibold text-[var(--clay-text)] tabular-nums">
                    {milestone.period}
                  </p>
                  <p className="font-sans text-[13px] text-[var(--clay-text-muted)]">
                    {milestone.location}
                  </p>
                </div>
              </div>

              {/* Right Column: Role, Organization, Summary & Highlights */}
              <div>
                <h3 className="font-display text-base font-bold text-[var(--clay-text)] leading-snug">
                  {milestone.role}
                </h3>
                <p className="font-sans text-[15px] font-semibold text-[var(--clay-accent)] mb-3">
                  {milestone.organization}
                </p>

                <p className="font-sans text-[15px] text-[var(--clay-text-muted)] leading-relaxed mb-3 max-w-[65ch]">
                  {milestone.summary}
                </p>

                <ul className="space-y-1.5 font-sans text-[15px] text-[var(--clay-text-muted)] list-disc pl-5 marker:text-[var(--clay-accent)] max-w-[65ch]">
                  {milestone.highlights.map((item) => (
                    <li key={item} className="leading-relaxed">{item}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export const SkillsAndEducationSection: React.FC = () => {
  return (
    <>
      {/* Skills & Deliverables Section (#skills) */}
      <section
        id="skills"
        className="py-8 sm:py-12"
      >
        <div className="max-w-[1080px] mx-auto px-5 sm:px-8">
          <div className="max-w-[64ch] mb-6">
            <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[var(--clay-text)] mb-2">
              Skills &amp; deliverables
            </h2>
            <p className="font-sans text-[15px] text-[var(--clay-text-muted)] leading-relaxed">
              The documents, assessments, and controls I build and test every week across CSV and ITGC projects.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {COMPETENCY_GROUPS.map((group) => (
              <div
                key={group.id}
                className="rounded-[26px] clay-card p-6 sm:p-7"
              >
                <p className="font-sans text-[13px] font-semibold text-[var(--clay-accent)] mb-1">
                  {group.focus}
                </p>
                <h3 className="font-display text-base font-bold text-[var(--clay-text)] mb-3">
                  {group.category}
                </h3>
                <ul className="space-y-1.5 font-sans text-[15px] text-[var(--clay-text-muted)] list-disc pl-4 marker:text-[var(--clay-accent)]">
                  {group.deliverables.map((item) => (
                    <li key={item} className="leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section (#education) */}
      <section
        id="education"
        className="py-8 sm:py-12"
      >
        <div className="max-w-[1080px] mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-[200px_1fr] gap-5 md:gap-10 items-start">
          <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[var(--clay-text)]">
            Education
          </h2>

          <div className="space-y-4">
            {EDUCATION_ITEMS.map((item, index) => (
              <details
                key={item.id}
                open={index === 0}
                className="rounded-[26px] clay-card px-6 sm:px-7 py-2"
              >
                <summary className="w-full flex items-center justify-between py-4 text-left font-sans text-[15px] font-bold text-[var(--clay-text)] hover:text-[var(--clay-accent)] transition-colors duration-150 cursor-pointer select-none">
                  <span className="leading-snug pr-4">{item.degree}</span>
                  <span className="flex items-center gap-3 shrink-0">
                    <span className="hidden sm:inline-block font-sans text-[13px] font-medium text-[var(--clay-text-muted)] tabular-nums">
                      {item.period}
                    </span>
                    <ChevronDown className="disclosure-chevron w-4 h-4 text-[var(--clay-text-muted)] transition-transform duration-200 shrink-0" aria-hidden="true" />
                  </span>
                </summary>

                <div className="pb-5 pt-2 border-t border-[var(--clay-divider)]">
                  <p className="font-sans text-[13px] font-semibold text-[var(--clay-accent)] mb-2.5 tabular-nums">
                    {item.institution} · {item.period}
                  </p>
                  <div className="space-y-2.5 font-sans text-[15px] text-[var(--clay-text-muted)] leading-relaxed max-w-[64ch]">
                    <p>{item.leftColumn}</p>
                    <p>{item.rightColumn}</p>
                  </div>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export const TechStack: React.FC = () => (
  <>
    <ExperienceSection />
    <SkillsAndEducationSection />
  </>
);

export default TechStack;
