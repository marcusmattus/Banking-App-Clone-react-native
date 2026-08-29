/**
 * WithheldBlock — the primitive the whole design rests on.
 *
 * Width-preserving flat fill standing in for a value the party was never sent.
 * Never blurred: blur implies the data is present but obscured, which is a lie
 * about what Canton does. Flat fill states the truth — this was not sent to you.
 */
export function WithheldBlock({
  width = '100%',
  height = 12,
  className = '',
}: {
  /** Width the real value would have occupied. */
  width?: number | string;
  height?: number;
  className?: string;
}) {
  return (
    <span
      className={`inline-block align-middle withheld-fill rounded-[1px] ${className}`}
      style={{ width, height }}
      role="img"
      aria-label="Withheld — you are not party to this transaction"
    />
  );
}
