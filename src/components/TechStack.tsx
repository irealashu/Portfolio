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
      className="py-12 sm:py-16 bg-[var(--md-sys-color-surface-low)] border-y border-[var(--md-sys-color-outline-variant)]"
    >
      <div className="max-w-[1080px] mx-auto px-6 sm:px-8">
        <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[var(--md-sys-color-on-surface)] mb-8">
          Work experience
        </h2>

        <div className="divide-y divide-[var(--md-sys-color-outline-variant)]">
          {CAREER_MILESTONES.map((milestone, index) => (
            <article
              key={milestone.organization}
              className={`grid grid-cols-1 md:grid-cols-[220px_1fr] gap-4 md:gap-12 ${
                index === 0 ? 'pb-8' : 'py-8 last:pb-0'
              }`}
            >
              {/* Left Column: Period, Location & Company Logo */}
              <div className="flex md:flex-col items-center md:items-start justify-between md:justify-start gap-3">
                <img
                  src={milestone.logoUrl}
                  alt={`${milestone.organization} logo`}
                  width={56}
                  height={32}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-14 h-8 object-contain shrink-0 rounded-md bg-white p-0.5"
                />
                <div className="text-right md:text-left">
                  <p className="font-sans text-[13px] font-semibold text-[var(--md-sys-color-on-surface)] tabular-nums">
                    {milestone.period}
                  </p>
                  <p className="font-sans text-[13px] text-[var(--md-sys-color-on-surface-variant)]">
                    {milestone.location}
                  </p>
                </div>
              </div>

              {/* Right Column: Role, Organization, Summary & Highlights */}
              <div>
                <h3 className="font-display text-base font-bold text-[var(--md-sys-color-on-surface)] leading-snug">
                  {milestone.role}
                </h3>
                <p className="font-sans text-[15px] font-medium text-[var(--md-sys-color-primary)] mb-3">
                  {milestone.organization}
                </p>

                <p className="font-sans text-[15px] text-[var(--md-sys-color-on-surface-variant)] leading-relaxed mb-3 max-w-[65ch]">
                  {milestone.summary}
                </p>

                <ul className="space-y-1.5 font-sans text-[15px] text-[var(--md-sys-color-on-surface-variant)] list-disc pl-5 marker:text-[var(--md-sys-color-primary)] max-w-[65ch]">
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
        className="py-12 sm:py-16"
      >
        <div className="max-w-[1080px] mx-auto px-6 sm:px-8">
          <div className="max-w-[64ch] mb-8">
            <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[var(--md-sys-color-on-surface)] mb-2.5">
              Skills &amp; deliverables
            </h2>
            <p className="font-sans text-[15px] text-[var(--md-sys-color-on-surface-variant)] leading-relaxed">
              The documents, assessments, and controls I build and test every week across CSV and ITGC projects.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
            {COMPETENCY_GROUPS.map((group) => (
              <div
                key={group.id}
                className="pt-4 border-t border-[var(--md-sys-color-outline-variant)]"
              >
                <p className="font-sans text-[13px] font-medium text-[var(--md-sys-color-primary)] mb-1">
                  {group.focus}
                </p>
                <h3 className="font-display text-base font-bold text-[var(--md-sys-color-on-surface)] mb-3">
                  {group.category}
                </h3>
                <ul className="space-y-1.5 font-sans text-[15px] text-[var(--md-sys-color-on-surface-variant)] list-disc pl-4 marker:text-[var(--md-sys-color-primary)]">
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
        className="py-12 sm:py-16 bg-[var(--md-sys-color-surface-low)] border-y border-[var(--md-sys-color-outline-variant)]"
      >
        <div className="max-w-[1080px] mx-auto px-6 sm:px-8 grid grid-cols-1 md:grid-cols-[220px_1fr] gap-6 md:gap-12 items-start">
          <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[var(--md-sys-color-on-surface)]">
            Education
          </h2>

          <div className="divide-y divide-[var(--md-sys-color-outline-variant)] border-y border-[var(--md-sys-color-outline-variant)]">
            {EDUCATION_ITEMS.map((item, index) => (
              <details
                key={item.id}
                open={index === 0}
                className="py-1"
              >
                <summary className="w-full flex items-center justify-between py-4 text-left font-sans text-[15px] font-bold text-[var(--md-sys-color-on-surface)] hover:text-[var(--md-sys-color-primary)] transition-colors duration-150 cursor-pointer select-none">
                  <span className="leading-snug pr-4">{item.degree}</span>
                  <span className="flex items-center gap-3 shrink-0">
                    <span className="hidden sm:inline-block font-sans text-[13px] font-medium text-[var(--md-sys-color-on-surface-variant)] tabular-nums">
                      {item.period}
                    </span>
                    <ChevronDown className="disclosure-chevron w-4 h-4 text-[var(--md-sys-color-on-surface-variant)] transition-transform duration-200 shrink-0" aria-hidden="true" />
                  </span>
                </summary>

                <div className="pb-5 pt-1">
                  <p className="font-sans text-[13px] font-medium text-[var(--md-sys-color-on-surface-variant)] mb-2.5 tabular-nums">
                    {item.institution} · {item.period}
                  </p>
                  <div className="space-y-2.5 font-sans text-[15px] text-[var(--md-sys-color-on-surface-variant)] leading-relaxed max-w-[64ch]">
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
