import React from 'react';
import { EXPERTISE_ITEMS } from '../data/portfolioData';

export const RiskAdvisory: React.FC = () => {
  return (
    <section
      id="services"
      className="py-8 sm:py-12"
    >
      <div className="max-w-[1080px] mx-auto px-5 sm:px-8">
        <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[var(--clay-text)] mb-6">
          What I work on
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {EXPERTISE_ITEMS.map((item) => (
            <div
              key={item.id}
              className="rounded-[26px] clay-card p-6 sm:p-7"
            >
              <h3 className="font-display text-base font-bold text-[var(--clay-text)] mb-2">
                {item.title}
              </h3>

              <p className="font-sans text-[15px] text-[var(--clay-text-muted)] leading-relaxed">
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
