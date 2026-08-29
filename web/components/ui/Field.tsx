import type { ComponentPropsWithoutRef, ReactNode } from 'react';

/**
 * Field — label, input, error.
 * Errors are written as direction, not apology: what happened, what to do next.
 */
export function Field({
  label,
  id,
  hint,
  error,
  children,
  ...rest
}: {
  label: string;
  id: string;
  hint?: ReactNode;
  error?: string;
  children?: ReactNode;
} & Omit<ComponentPropsWithoutRef<'input'>, 'id'>) {
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="font-mono text-mono-sm uppercase tracking-[0.08em] text-muted"
      >
        {label}
      </label>
      {children ?? (
        <input
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={[
            'h-11 w-full rounded-[2px] border bg-ink px-3',
            'font-mono text-mono text-paper tabular-nums',
            'transition-colors duration-[120ms] placeholder:text-muted',
            error ? 'border-rejected' : 'border-withheld hover:border-muted',
          ].join(' ')}
          {...rest}
        />
      )}
      {error ? (
        <p id={`${id}-error`} className="text-mono-sm font-mono text-rejected">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-mono-sm font-mono text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
