import type { ComponentPropsWithoutRef, ReactNode } from 'react';

type Variant = 'primary' | 'ghost' | 'destructive';

const BASE =
  'inline-flex items-center justify-center gap-2 rounded-[2px] font-sans font-medium ' +
  'transition-colors duration-[120ms] select-none';

const SIZES = {
  md: 'h-11 px-5 text-body-sm',
  sm: 'h-9 px-3.5 text-body-sm',
} as const;

const VARIANTS: Record<Variant, string> = {
  // The only place brand purple lands on an interactive surface.
  primary: 'bg-brand text-paper hover:bg-brand/85',
  ghost: 'border border-withheld text-paper hover:border-paper/60 hover:bg-paper/5',
  destructive:
    'border border-rejected/60 text-rejected hover:bg-rejected/10',
};

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...rest
}: {
  variant?: Variant;
  size?: keyof typeof SIZES;
  children: ReactNode;
} & ComponentPropsWithoutRef<'button'>) {
  return (
    <button
      className={[BASE, SIZES[size], VARIANTS[variant], className].join(' ')}
      {...rest}
    >
      {children}
    </button>
  );
}

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...rest
}: {
  variant?: Variant;
  size?: keyof typeof SIZES;
  children: ReactNode;
} & ComponentPropsWithoutRef<'a'>) {
  return (
    <a
      className={[BASE, SIZES[size], VARIANTS[variant], className].join(' ')}
      {...rest}
    >
      {children}
    </a>
  );
}
