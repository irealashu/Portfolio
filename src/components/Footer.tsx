import React, { useState, useRef, useEffect } from 'react';
import { Mail, MapPin, Check, Copy, ArrowUpRight } from 'lucide-react';

interface FooterProps {
  onCopySuccess?: (message: string) => void;
}

const EMAIL_ADDRESS = 'kshatriya205902@gmail.com';

const copyTextWithFallback = async (text: string): Promise<boolean> => {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall back for sandboxed iframes or restricted clipboard contexts
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.select();
    const copied = document.execCommand('copy');
    document.body.removeChild(textarea);
    return copied;
  } catch {
    return false;
  }
};

const LinkedinIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const GithubIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export const Footer: React.FC<FooterProps> = ({ onCopySuccess }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const copyEmailToClipboard = async () => {
    const copied = await copyTextWithFallback(EMAIL_ADDRESS);
    if (copied) {
      setCopiedEmail(true);
      onCopySuccess?.('Email address copied to clipboard');
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedEmail(false);
        copyTimerRef.current = null;
      }, 2400);
    } else {
      onCopySuccess?.(`Email: ${EMAIL_ADDRESS}`);
    }
  };

  return (
    <section
      id="contact"
      aria-label="Contact"
      className="pt-12 pb-14 sm:pt-16 sm:pb-16"
    >
      <div className="max-w-[1080px] mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-6 md:gap-12 items-start">
          <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[var(--md-sys-color-on-surface)]">
            Contact
          </h2>

          <div>
            <p className="font-sans text-[15px] text-[var(--md-sys-color-on-surface-variant)] leading-relaxed max-w-[64ch] mb-6">
              Got a question about CSV, IT risk work, or just want to connect? Drop me a note anytime.
            </p>

            {/* Clean Hairline-Separated Contact Directory */}
            <div className="divide-y divide-[var(--md-sys-color-outline-variant)] border-y border-[var(--md-sys-color-outline-variant)]">
              <button
                type="button"
                onClick={copyEmailToClipboard}
                className="w-full text-left flex items-center justify-between gap-4 py-4 hover:text-[var(--md-sys-color-primary)] transition-colors duration-150 cursor-pointer group"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-6 min-w-0">
                  <span className="inline-flex items-center gap-2 font-sans text-[13px] font-medium text-[var(--md-sys-color-on-surface-variant)] w-28 shrink-0">
                    <Mail className="w-4 h-4 text-[var(--md-sys-color-primary)] shrink-0" aria-hidden="true" />
                    <span>Email</span>
                  </span>
                  <span className="font-sans text-[15px] font-semibold text-[var(--md-sys-color-on-surface)] group-hover:text-[var(--md-sys-color-primary)] transition-colors duration-150 break-all sm:break-normal">
                    kshatriya205902@gmail.com
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 font-sans text-[13px] text-[var(--md-sys-color-on-surface-variant)] shrink-0">
                  {copiedEmail ? (
                    <>
                      <Check className="w-4 h-4 text-[var(--md-sys-color-primary)] animate-gpu-scale-in" aria-hidden="true" />
                      <span className="hidden sm:inline text-[var(--md-sys-color-primary)]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span className="hidden sm:inline">Copy</span>
                    </>
                  )}
                </span>
              </button>

              <a
                href="https://www.linkedin.com/in/irealashu/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-between gap-4 py-4 group"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-6 min-w-0">
                  <span className="inline-flex items-center gap-2 font-sans text-[13px] font-medium text-[var(--md-sys-color-on-surface-variant)] w-28 shrink-0">
                    <LinkedinIcon className="w-4 h-4 text-[var(--md-sys-color-primary)] shrink-0" />
                    <span>LinkedIn</span>
                  </span>
                  <span className="font-sans text-[15px] font-semibold text-[var(--md-sys-color-on-surface)] group-hover:text-[var(--md-sys-color-primary)] transition-colors duration-150 truncate">
                    linkedin.com/in/irealashu
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[var(--md-sys-color-on-surface-variant)] group-hover:text-[var(--md-sys-color-primary)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="https://github.com/irealashu"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-between gap-4 py-4 group"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-6 min-w-0">
                  <span className="inline-flex items-center gap-2 font-sans text-[13px] font-medium text-[var(--md-sys-color-on-surface-variant)] w-28 shrink-0">
                    <GithubIcon className="w-4 h-4 text-[var(--md-sys-color-primary)] shrink-0" />
                    <span>GitHub</span>
                  </span>
                  <span className="font-sans text-[15px] font-semibold text-[var(--md-sys-color-on-surface)] group-hover:text-[var(--md-sys-color-primary)] transition-colors duration-150 truncate">
                    github.com/irealashu
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[var(--md-sys-color-on-surface-variant)] group-hover:text-[var(--md-sys-color-primary)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150 shrink-0" aria-hidden="true" />
              </a>

              <div className="w-full flex items-center justify-between gap-4 py-4">
                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-6 min-w-0">
                  <span className="inline-flex items-center gap-2 font-sans text-[13px] font-medium text-[var(--md-sys-color-on-surface-variant)] w-28 shrink-0">
                    <MapPin className="w-4 h-4 text-[var(--md-sys-color-primary)] shrink-0" aria-hidden="true" />
                    <span>Location</span>
                  </span>
                  <p className="font-sans text-[15px] font-semibold text-[var(--md-sys-color-on-surface)]">
                    Gurugram, Haryana, India
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <footer className="mt-14 pt-6 sm:pr-16 border-t border-[var(--md-sys-color-outline-variant)] flex flex-col sm:flex-row items-center justify-between gap-2 font-sans text-[13px] text-[var(--md-sys-color-on-surface-variant)]">
          <span>© {new Date().getFullYear()} Ashutosh Singh · irealashu.in</span>
          <span>Cyber &amp; Digital Risk Advisory · CSV &amp; GxP Compliance</span>
        </footer>
      </div>
    </section>
  );
};

export default Footer;
