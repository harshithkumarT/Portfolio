import { FileText } from 'lucide-react';
import { profile } from '@/data/profile';

const links = [
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar = () => (
  <header className="sticky top-0 z-40 border-b border-line bg-bg/80 backdrop-blur-md">
    <nav
      aria-label="Main"
      className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-5 sm:px-8"
    >
      <a href="#top" className="font-semibold tracking-tight text-ink">
        {profile.name}
      </a>
      <div className="flex items-center gap-1 sm:gap-2">
        <ul className="hidden items-center sm:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-md px-3 py-2 text-sm text-soft transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href={profile.resume}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-md border border-line px-3 py-1.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
        >
          <FileText size={15} aria-hidden="true" />
          Resume
        </a>
      </div>
    </nav>
  </header>
);
