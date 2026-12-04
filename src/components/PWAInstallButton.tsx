import React, { useRef } from 'react';
import { Download, Share, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  onInstalled?: () => void;
  className?: string;
  compact?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  onInstalled,
  className = '',
  compact = false,
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);

  if (isInstalled) {
    return null;
  }

  const sizeClasses = compact
    ? 'min-h-[40px] px-3.5 py-2 text-[13px]'
    : 'min-h-[44px] px-4 py-2.5 text-[13px]';

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={async () => {
          const accepted = await install();
          if (accepted) onInstalled?.();
        }}
        className={`inline-flex items-center justify-center gap-2 rounded-full m3-btn-tonal font-sans font-semibold cursor-pointer whitespace-nowrap ${sizeClasses} ${className}`}
      >
        <Download className="w-3.5 h-3.5 text-[var(--md-sys-color-primary)] shrink-0" aria-hidden="true" />
        <span>Install App</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => dialogRef.current?.showModal()}
          className={`inline-flex items-center justify-center gap-2 rounded-full m3-btn-tonal font-sans font-semibold cursor-pointer whitespace-nowrap ${sizeClasses} ${className}`}
        >
          <Download className="w-3.5 h-3.5 text-[var(--md-sys-color-primary)] shrink-0" aria-hidden="true" />
          <span>Install App</span>
        </button>

        <dialog
          ref={dialogRef}
          aria-labelledby="ios-install-title"
          onClick={(e) => {
            if (cardRef.current && !cardRef.current.contains(e.target as Node)) {
              dialogRef.current?.close();
            }
          }}
          className="m-auto p-5 bg-transparent border-0 max-w-none max-h-none backdrop:bg-black/45 backdrop:backdrop-blur-xs open:flex items-center justify-center animate-gpu-fade-in"
        >
          <div
            ref={cardRef}
            className="w-full max-w-sm rounded-3xl m3-card-elevated p-6 text-left animate-gpu-scale-in"
          >
            <div className="flex items-center justify-between gap-3 mb-4">
              <h2
                id="ios-install-title"
                className="font-display text-base font-bold text-[var(--md-sys-color-on-surface)]"
              >
                Install on iPhone or iPad
              </h2>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label="Close install instructions"
                className="w-11 h-11 rounded-full m3-btn-tonal inline-flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <ol className="space-y-2.5 font-sans text-[15px] text-[var(--md-sys-color-on-surface-variant)] leading-relaxed">
              <li className="flex items-start gap-2.5">
                <span className="font-sans text-[13px] font-semibold text-[var(--md-sys-color-primary)] mt-0.5 tabular-nums">1.</span>
                <span>
                  Tap the{' '}
                  <strong className="inline-flex items-center gap-1 text-[var(--md-sys-color-on-surface)] font-semibold">
                    Share <Share className="w-3.5 h-3.5 inline" aria-hidden="true" />
                  </strong>{' '}
                  button in Safari.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="font-sans text-[13px] font-semibold text-[var(--md-sys-color-primary)] mt-0.5 tabular-nums">2.</span>
                <span>
                  Scroll down and tap <strong className="text-[var(--md-sys-color-on-surface)] font-semibold">Add to Home Screen</strong>.
                </span>
              </li>
            </ol>

            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="mt-5 w-full min-h-[44px] py-2.5 rounded-full m3-btn-tonal font-sans text-[13px] font-semibold cursor-pointer"
            >
              Got it
            </button>
          </div>
        </dialog>
      </>
    );
  }

  return null;
};

export default PWAInstallButton;
