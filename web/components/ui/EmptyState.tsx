import type { ReactNode } from 'react';

/**
 * EmptyState — explains what would appear here and how to make it appear.
 * Empty is a correct state, not a broken one, and never carries an error tone.
 */
export function EmptyState({
  title,
  body,
  action,
  className = '',
}: {
  title: string;
  body: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`flex flex-col items-start gap-3 border border-dashed border-withheld px-5 py-8 ${className}`}
    >
      <h3 className="font-display text-[17px] font-semibold">{title}</h3>
      <p className="max-w-prose text-body-sm text-muted">{body}</p>
      {action}
    </div>
  );
}
