import React from 'react';
import { Reveal } from '@/components/ui/Motion';

/** Page section with a numbered label, a heading and animated content. */
export const Section = ({
  id,
  index,
  label,
  title,
  children,
}: {
  id: string;
  index: string;
  label: string;
  title: string;
  children: React.ReactNode;
}) => (
  <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line py-16 md:py-24">
    <Reveal>
      <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-accent">
        <span aria-hidden="true">{index}</span>
        <span aria-hidden="true" className="h-px w-8 bg-accent/50" />
        {label}
      </p>
      <h2
        id={`${id}-title`}
        className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
      >
        {title}
      </h2>
    </Reveal>
    <div className="mt-10 min-w-0 md:mt-12">{children}</div>
  </section>
);

export const Chips = ({ items }: { items: string[] }) => (
  <ul className="flex flex-wrap gap-2">
    {items.map((item) => (
      <li
        key={item}
        className="rounded-md border border-line bg-bg/60 px-2.5 py-1 font-mono text-xs text-soft transition-colors hover:border-accent/60 hover:text-accent"
      >
        {item}
      </li>
    ))}
  </ul>
);
