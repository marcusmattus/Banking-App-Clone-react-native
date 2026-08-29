import { LogoLockup } from '@/components/brand/Logo';
import { ButtonLink } from '@/components/ui/Button';

const LINKS = [
  { href: '#problem', label: 'The problem' },
  { href: '#settlement', label: 'How settlement works' },
  { href: '#offerings', label: 'Offerings' },
  { href: '#access', label: 'Access and compliance' },
];

export function SiteNav() {
  return (
    <header className="sticky top-0 z-20 border-b border-withheld bg-ink/92 backdrop-blur-[2px]">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-[1180px] items-center gap-6 px-4 sm:px-8"
      >
        <a
          href="#top"
          className="shrink-0 rounded-[2px] py-2"
          aria-label="Privity — top of page"
        >
          <LogoLockup height={22} priority />
        </a>

        <ul className="ml-4 hidden items-center gap-7 lg:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-[2px] text-body-sm text-muted transition-colors duration-[120ms] hover:text-paper"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex items-center gap-4">
          <a
            href="#access"
            className="hidden rounded-[2px] text-body-sm text-muted transition-colors duration-[120ms] hover:text-paper sm:block"
          >
            Docs
          </a>
          <ButtonLink href="#access" size="sm" variant="primary">
            Request access
          </ButtonLink>
        </div>
      </nav>
    </header>
  );
}
