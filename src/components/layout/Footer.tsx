import { profile } from '@/data/profile';

export const Footer = () => (
  <footer className="border-t border-line">
    <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-5 py-6 text-sm text-muted sm:px-8">
      <span>
        {profile.name} · {profile.role}
      </span>
      <a href="#top" className="transition-colors hover:text-ink">
        Back to top
      </a>
    </div>
  </footer>
);
