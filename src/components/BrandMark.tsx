import { useState } from 'react';

interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'dark' | 'light';
}

export const FIRM_LOGO_PATH = '/assets/aistudio/image_4c5a9c11.png';

export function BrandMark({ size = 'md', variant = 'dark' }: BrandMarkProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const dimensions =
    size === 'sm'
      ? 'w-12 h-10'
      : size === 'lg'
      ? 'w-24 h-20'
      : 'w-16 h-[54px]';

  const borderClass =
    variant === 'light'
      ? 'border border-white/15'
      : 'border border-[#0022FF]/20';

  return (
    <div
      className={`${dimensions} ${borderClass} bg-[#0022FF] rounded-sm flex items-center justify-center shrink-0 overflow-hidden`}
    >
      {!imgFailed ? (
        <img
          src={FIRM_LOGO_PATH}
          alt="Logo Veritas & Arete — Legal, Fiscal, Contable"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-contain select-none"
        />
      ) : (
        <span
          className="font-sans font-bold tracking-wider text-white text-xs"
          aria-hidden="true"
        >
          VA
        </span>
      )}
    </div>
  );
}
