import type { ReactNode } from 'react';

/** Card — slate ground, 1px withheld border, no shadow. Elevation is colour. */
export function Card({
  children,
  className = '',
  as: Tag = 'div',
}: {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'section' | 'article' | 'li';
}) {
  return (
    <Tag
      className={`bg-slate border border-withheld rounded-[2px] ${className}`}
    >
      {children}
    </Tag>
  );
}

export function CardHeader({
  title,
  aside,
  className = '',
}: {
  title: ReactNode;
  aside?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`flex items-center justify-between gap-4 border-b border-withheld px-4 py-3 sm:px-5 ${className}`}
    >
      <h3 className="font-display text-[15px] font-semibold tracking-[-0.01em]">
        {title}
      </h3>
      {aside}
    </div>
  );
}
