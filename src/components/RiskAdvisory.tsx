import React from 'react';
import { EXPERTISE_ITEMS } from '../data/portfolioData';

export const RiskAdvisory: React.FC = () => {
  return (
    <section
      id="services"
      className="py-12 sm:py-16 bg-[var(--md-sys-color-surface-low)] border-y border-[var(--md-sys-color-outline-variant)]"
    >
      <div className="max-w-[1080px] mx-auto px-6 sm:px-8">
        <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[var(--md-sys-color-on-surface)] mb-8">
          What I work on
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
          {EXPERTISE_ITEMS.map((item) => (
            <div
              key={item.id}
              className="pt-4 border-t border-[var(--md-sys-color-outline-variant)]"
            >
              <h3 className="font-display text-base font-bold text-[var(--md-sys-color-on-surface)] mb-2">
                {item.title}
              </h3>

              <p className="font-sans text-[15px] text-[var(--md-sys-color-on-surface-variant)] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RiskAdvisory;
