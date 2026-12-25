import { Mail, Phone } from 'lucide-react';
import { Github, Linkedin } from '@/components/ui/Icons';
import { Section } from '@/components/ui/Section';
import { profile } from '@/data/profile';

export const Contact = () => {
  const rows = [
    {
      icon: <Phone size={16} aria-hidden="true" />,
      label: 'Phone',
      value: profile.phoneDisplay,
      href: profile.phoneHref,
      external: false,
    },
    {
      icon: <Linkedin size={16} aria-hidden="true" />,
      label: 'LinkedIn',
      value: 'linkedin.com/in/harshithkumar-t',
      href: profile.linkedin,
      external: true,
    },
    {
      icon: <Github size={16} aria-hidden="true" />,
      label: 'GitHub',
      value: 'github.com/harshithkumarT',
      href: profile.github,
      external: true,
    },
  ];

  return (
    <Section id="contact" label="Contact">
      <p className="max-w-2xl text-2xl leading-snug tracking-tight text-ink sm:text-3xl">
        Open to AI engineering roles. Email is the fastest way to reach me.
      </p>
      <a
        href={`mailto:${profile.email}`}
        className="mt-7 inline-flex max-w-full items-center gap-3 rounded-md bg-accent px-5 py-3 font-semibold text-black transition-opacity hover:opacity-90"
      >
        <Mail size={18} aria-hidden="true" className="shrink-0" />
        <span className="break-all">{profile.email}</span>
      </a>

      <ul className="mt-10 divide-y divide-line border-y border-line">
        {rows.map((row) => (
          <li key={row.label}>
            <a
              href={row.href}
              {...(row.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="group flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-3.5"
            >
              <span className="inline-flex items-center gap-2.5 text-sm text-muted">
                {row.icon}
                {row.label}
              </span>
              <span className="text-ink transition-colors group-hover:text-accent">
                {row.value}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
};
