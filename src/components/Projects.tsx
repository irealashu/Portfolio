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
    <article className="rounded-[26px] clay-card p-6 sm:p-7 animate-gpu-fade-up">
      <p className="font-sans text-[13px] font-semibold text-[var(--clay-accent)] mb-1">
        {system.gampCategory}
      </p>

      <h3 className="font-display text-base font-bold text-[var(--clay-text)] mb-2">
        {system.name}
      </h3>

      <p className="font-sans text-[15px] text-[var(--clay-text-muted)] leading-relaxed mb-3">
        {system.description}
      </p>

      <ul className="space-y-1.5 font-sans text-[15px] text-[var(--clay-text-muted)] list-disc pl-4 marker:text-[var(--clay-accent)]">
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
      className="py-8 sm:py-12"
    >
      <div className="max-w-[1080px] mx-auto px-5 sm:px-8">
        <div className="max-w-[64ch] mb-6">
          <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[var(--clay-text)] mb-2">
            Systems I&apos;ve validated
          </h2>
          <p className="font-sans text-[15px] text-[var(--clay-text-muted)] leading-relaxed">
            A selection of the 15+ lab and enterprise systems I&apos;ve qualified across pharma and advisory work.
          </p>
        </div>

        {/* Sculpted Clay Segmented Category Filter */}
        <div
          role="tablist"
          aria-label="Filter validated systems by category"
          className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-[22px] clay-inset mb-7 max-w-full"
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
                className={`min-h-[38px] px-4 py-1.5 rounded-2xl font-sans text-[13px] sm:text-[14px] transition-all duration-150 cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'clay-btn-accent font-semibold'
                    : 'text-[var(--clay-text-muted)] font-medium hover:text-[var(--clay-text)] hover:bg-[var(--clay-surface-soft)]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* 2-Column Claymorphism System Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
