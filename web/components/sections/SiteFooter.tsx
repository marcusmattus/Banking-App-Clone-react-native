import { LogoLockup } from '@/components/brand/Logo';

const COLUMNS = [
  {
    heading: 'Product',
    links: [
      { label: 'Offerings', href: '#offerings' },
      { label: 'How settlement works', href: '#settlement' },
      { label: 'Access and compliance', href: '#access' },
    ],
  },
  {
    heading: 'Build',
    links: [
      { label: 'Docs', href: '#access' },
      { label: 'API reference', href: '#access' },
      { label: 'GitHub', href: 'https://github.com/digital-asset/canton' },
    ],
  },
  {
    heading: 'Contact',
    links: [
      { label: 'access@privity.example', href: 'mailto:access@privity.example' },
      { label: 'support@privity.example', href: 'mailto:support@privity.example' },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mx-auto max-w-[1180px] px-4 py-14 sm:px-8">
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))]">
        <div>
          <LogoLockup height={22} />
          <p className="mt-4 max-w-[30ch] text-body-sm text-muted">
            Private settlement of tokenised allocations and fund units on the
            Canton Network.
          </p>
        </div>

        {COLUMNS.map((c) => (
          <nav key={c.heading} aria-label={c.heading}>
            <h2 className="font-mono text-mono-sm uppercase tracking-[0.08em] text-muted">
              {c.heading}
            </h2>
            <ul className="mt-3.5 space-y-2">
              {c.links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="rounded-[2px] text-body-sm text-paper transition-colors duration-[120ms] hover:text-brand"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="mt-14 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-withheld pt-6 font-mono text-mono-sm text-muted">
        <p className="flex items-center gap-2">
          <span
            aria-hidden
            className="inline-block h-1.5 w-1.5 rounded-full bg-settled"
          />
          Synchroniser reachable · indexer synced
        </p>
        <p>Privity is not a public exchange. Access is granted per party.</p>
      </div>
    </footer>
  );
}
