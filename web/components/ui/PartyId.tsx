'use client';

import { useState } from 'react';

function truncateMiddle(id: string, head = 15, tail = 4) {
  if (id.length <= head + tail + 1) return id;
  return `${id.slice(0, head)}…${id.slice(-tail)}`;
}

/**
 * PartyId — truncated through the middle, full value in the title, copy on click.
 * A party ID is an identifier the user must be able to check against the ledger,
 * so it is never paraphrased and never hidden behind a label.
 */
export function PartyId({
  id,
  head = 15,
  tail = 4,
  className = '',
}: {
  id: string;
  head?: number;
  tail?: number;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(id);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      title={id}
      aria-label={`Party ${id}. Copy to clipboard.`}
      className={`group inline-flex items-center gap-1.5 font-mono text-mono-sm text-paper transition-colors duration-[120ms] hover:text-brand ${className}`}
    >
      <span className="tabular-nums">{truncateMiddle(id, head, tail)}</span>
      <span
        aria-hidden
        className="text-muted group-hover:text-brand"
      >
        {copied ? '✓' : '⧉'}
      </span>
    </button>
  );
}
