import React from 'react';
import {
  ShieldCheck,
  FileCheck2,
  Lock,
  Database,
} from 'lucide-react';
import { ABOUT_PILLARS } from '../data/portfolioData';

const PILLAR_ICONS = {
  shield: <ShieldCheck className="w-5 h-5 text-[#252C38] stroke-[1.7]" aria-hidden="true" />,
  check: <FileCheck2 className="w-5 h-5 text-[#252C38] stroke-[1.7]" aria-hidden="true" />,
  lock: <Lock className="w-5 h-5 text-[#252C38] stroke-[1.7]" aria-hidden="true" />,
  database: <Database className="w-5 h-5 text-[#252C38] stroke-[1.7]" aria-hidden="true" />,
};

const REGULATORY_STANDARDS = [
  'GAMP 5 (2nd Ed.)',
  '21 CFR Part 11',
  'EU GMP Annex 11',
  'ALCOA++',
  'ITGC & ISO 27001',
];

export const Hero: React.FC = () => {
  return (
    <>
      {/* 1. Neumorphic Hero Section (#home) */}
      <section
        id="home"
        aria-label="Introduction"
        className="px-5 sm:px-8 lg:px-[clamp(1.5rem,3vw,3rem)] pt-[clamp(1rem,2.4dvh,1.5rem)] pb-6 lg:pb-8"
      >
        <div className="neu-raised rounded-3xl px-[clamp(1.5rem,3.2vw,3rem)] py-[clamp(1.75rem,3.8dvh,3.5rem)]">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#404A5A] mb-3.5">
              Cyber &amp; Digital Risk Advisory · PwC India
            </p>

            <h1 className="font-display text-[clamp(2rem,4vw,3.25rem)] font-bold tracking-tight text-[#141921] leading-[1.08] mb-4 text-balance">
              <span className="text-[#404A5A] font-medium">Hi, I&apos;m </span>
              Ashutosh Singh
            </h1>

            <p className="font-sans text-base sm:text-[17px] text-[#2F3745] leading-relaxed mb-7 max-w-2xl">
              I&apos;m part of the Cyber &amp; Digital Risk Advisory team at{' '}
              <span className="font-semibold text-[#141921]">
                PwC India
              </span>
              . My day job? Computerized System Validation (CSV), IT General Controls and keeping
              regulated lab and enterprise systems ready for audits.
            </p>

            <div className="neu-divider mb-5" />

            {/* Clean Unboxed Standards Metadata Line */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs text-[#2F3745]">
              {REGULATORY_STANDARDS.map((std, idx) => (
                <React.Fragment key={std}>
                  <span className="font-medium text-[#252C38]">
                    {std}
                  </span>
                  {idx < REGULATORY_STANDARDS.length - 1 && (
                    <span aria-hidden="true" className="text-[#404A5A] font-bold">
                      ·
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. About Section (#about) */}
      <section
        id="about"
        className="px-5 sm:px-10 lg:px-12 py-10 lg:py-14"
      >
        <div className="max-w-3xl">
          <span className="inline-block font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#404A5A] mb-2">
            About
          </span>
          <h2 className="font-display text-2xl sm:text-[28px] font-bold tracking-tight text-[#141921] mb-5">
            Background
          </h2>

          <div className="space-y-4 font-sans text-[15px] sm:text-base text-[#2F3745] leading-[1.78]">
            <p>
              I work as an Associate in Cyber &amp; Digital Risk Advisory at{' '}
              <strong className="text-[#141921] font-semibold">
                PwC India
              </strong>
              . Over the past 5+ years, I&apos;ve gone from running tests in pharma Quality Control
              labs to handling Computerized System Validation and enterprise IT risk.
            </p>
            <p>
              Starting on the lab floor changed how I look at compliance. I&apos;ve used these
              instruments and signed off on batch records myself, so I don&apos;t treat validation
              like a paperwork exercise. I look at how teams actually use a system every day and
              line those workflows up with GAMP 5, 21 CFR Part 11, EU GMP Annex 11 and ALCOA++
              rules.
            </p>
          </div>
        </div>

        {/* 4 Tactile Neumorphic Pillar Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-9">
          {ABOUT_PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="group rounded-2xl neu-surface p-6 flex flex-col items-center justify-center text-center transition-transform duration-200 ease-out hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-full neu-icon-well flex items-center justify-center mb-4 transition-transform duration-200 group-hover:scale-105">
                {PILLAR_ICONS[pillar.icon]}
              </div>
              <h3 className="font-display text-sm font-semibold text-[#141921]">
                {pillar.title}
              </h3>
            </div>
          ))}
        </div>

        <div className="neu-divider mt-14" />
      </section>
    </>
  );
};
