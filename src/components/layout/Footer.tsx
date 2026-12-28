import { ArrowUp } from 'lucide-react';
import { profile } from '@/data/profile';

export const Footer = () => (
  <footer className="border-t border-line">
    <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-6 text-sm text-muted sm:px-8">
      <span>
        {profile.name} · {profile.role} · {profile.location}
      </span>
      <a href="#top" className="group inline-flex items-center gap-1.5 transition-colors hover:text-accent">
        Back to top
        <ArrowUp size={14} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5" />
      </a>
    </div>
  </footer>
);
