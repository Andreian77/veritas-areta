interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'dark' | 'light';
}

export const FIRM_LOGO_PATH = '/assets/logo/icono.svg';
export const FIRM_LOGO_LOCKUP_LIGHT = '/assets/logo/logo-positivo-caja.svg';
export const FIRM_LOGO_LOCKUP_DARK = '/assets/logo/logo-negativo-caja.svg';

/**
 * 'lg'  -> solo el ícono (emblema).
 * 'sm' / 'md' -> logo completo a caja (ícono + nombre).
 * variant 'dark' = logo positivo (fondo claro); 'light' = logo negativo (fondo oscuro).
 */
export function BrandMark({ size = 'md', variant = 'dark' }: BrandMarkProps) {
  if (size === 'lg') {
    return (
      <img
        src={FIRM_LOGO_PATH}
        alt="Emblema Veritas & Arete"
        className="h-[72px] w-auto shrink-0 select-none"
      />
    );
  }

  return (
    <img
      src={variant === 'light' ? FIRM_LOGO_LOCKUP_DARK : FIRM_LOGO_LOCKUP_LIGHT}
      alt="Veritas & Arete"
      className={`${size === 'sm' ? 'h-10' : 'h-14'} w-auto shrink-0 select-none`}
    />
  );
}
