import React from 'react';

/** Page section with a small label on the left and content on the right. */
export const Section = ({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
}) => (
  <section
    id={id}
    aria-labelledby={`${id}-label`}
    className="grid gap-6 border-t border-line py-14 md:grid-cols-[10rem_1fr] md:gap-10 md:py-20"
  >
    <h2
      id={`${id}-label`}
      className="font-mono text-xs uppercase tracking-[0.18em] text-muted md:pt-1.5"
    >
      {label}
    </h2>
    <div className="min-w-0">{children}</div>
  </section>
);

export const ExternalLink = ({
  href,
  children,
  className = '',
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={`inline-flex items-center gap-1 underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent ${className}`}
  >
    {children}
  </a>
);

export const Chips = ({ items }: { items: string[] }) => (
  <ul className="flex flex-wrap gap-2">
    {items.map((item) => (
      <li
        key={item}
        className="rounded-md border border-line px-2.5 py-1 font-mono text-xs text-soft"
      >
        {item}
      </li>
    ))}
  </ul>
);
