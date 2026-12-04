import React, { useState } from 'react';
import {
  VALIDATED_SYSTEMS,
  SystemCategory,
  ValidatedSystemItem,
} from '../data/portfolioData';

const CATEGORIES: SystemCategory[] = [
  'All',
  'Enterprise & Governance',
  'Chromatography & Titration',
  'Spectroscopy & Thermal',
];

interface SystemRowProps {
  system: ValidatedSystemItem;
}

const SystemRow: React.FC<SystemRowProps> = ({ system }) => {
  return (
    <article className="pt-5 border-t border-[var(--md-sys-color-outline-variant)] animate-gpu-fade-up">
      <p className="font-sans text-[13px] font-medium text-[var(--md-sys-color-primary)] mb-1">
        {system.gampCategory}
      </p>

      <h3 className="font-display text-base font-bold text-[var(--md-sys-color-on-surface)] mb-2">
        {system.name}
      </h3>

      <p className="font-sans text-[15px] text-[var(--md-sys-color-on-surface-variant)] leading-relaxed mb-3">
        {system.description}
      </p>

      <ul className="space-y-1.5 font-sans text-[15px] text-[var(--md-sys-color-on-surface-variant)] list-disc pl-4 marker:text-[var(--md-sys-color-primary)]">
        {system.controlHighlights.map((item) => (
          <li key={item} className="leading-relaxed">
            {item}
          </li>
        ))}
      </ul>
    </article>
  );
};

export const Projects: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<SystemCategory>('All');

  const filteredSystems =
    selectedCategory === 'All'
      ? VALIDATED_SYSTEMS
      : VALIDATED_SYSTEMS.filter((s) => s.category === selectedCategory);

  return (
    <section
      id="work"
      className="py-12 sm:py-16"
    >
      <div className="max-w-[1080px] mx-auto px-6 sm:px-8">
        <div className="max-w-[64ch] mb-6">
          <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[var(--md-sys-color-on-surface)] mb-2.5">
            Systems I&apos;ve validated
          </h2>
          <p className="font-sans text-[15px] text-[var(--md-sys-color-on-surface-variant)] leading-relaxed">
            A selection of the 15+ lab and enterprise systems I&apos;ve qualified across pharma and advisory work.
          </p>
        </div>

        {/* Clean Underline Tab Bar */}
        <div
          role="tablist"
          aria-label="Filter validated systems by category"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-[var(--md-sys-color-outline-variant)] mb-8"
        >
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`-mb-px pb-3 border-b-2 font-sans text-[14px] transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'border-[var(--md-sys-color-primary)] text-[var(--md-sys-color-primary)] font-semibold'
                    : 'border-transparent text-[var(--md-sys-color-on-surface-variant)] font-medium hover:text-[var(--md-sys-color-on-surface)]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* 2-Column Borderless Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
          {filteredSystems.map((system) => (
            <SystemRow
              key={`${selectedCategory}-${system.id}`}
              system={system}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
