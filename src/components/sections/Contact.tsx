'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail, Phone } from 'lucide-react';
import { Github, Linkedin } from '@/components/ui/Icons';
import { Reveal, StaggerItem, StaggerList } from '@/components/ui/Motion';
import { Section } from '@/components/ui/Section';
import { profile } from '@/data/profile';

const rows = [
  {
    icon: Phone,
    label: 'Phone',
    value: profile.phoneDisplay,
    href: profile.phoneHref,
    external: false,
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/harshithkumar-t',
    href: profile.linkedin,
    external: true,
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/harshithkumarT',
    href: profile.github,
    external: true,
  },
];

export const Contact = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard is blocked (for example on an insecure page): open the mail app instead.
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <Section
      id="contact"
      index="05"
      label="Contact"
      title="Open to AI, generative AI, agentic AI, Python full-stack and forward deployed engineering roles. Email is the fastest way to reach me."
    >
      <Reveal>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="btn-shine inline-flex max-w-full items-center gap-3 rounded-md bg-accent px-5 py-3 font-semibold text-black transition-transform hover:-translate-y-0.5"
          >
            <Mail size={18} aria-hidden="true" className="shrink-0" />
            <span className="break-all">{profile.email}</span>
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex items-center gap-2 rounded-md border border-line px-4 py-3 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={copied ? 'done' : 'copy'}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.15 }}
                className="inline-flex items-center gap-2"
              >
                {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                {copied ? 'Copied' : 'Copy email'}
              </motion.span>
            </AnimatePresence>
          </button>
          <span aria-live="polite" className="sr-only">
            {copied ? 'Email address copied' : ''}
          </span>
        </div>
      </Reveal>

      <StaggerList className="mt-10 grid gap-4 sm:grid-cols-3">
        {rows.map((row) => (
          <StaggerItem key={row.label}>
            <a
              href={row.href}
              {...(row.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="group flex h-full flex-col gap-3 rounded-xl border border-line bg-surface p-5 transition-all hover:-translate-y-1 hover:border-accent/50"
            >
              <span className="flex items-center justify-between text-muted">
                <span className="inline-flex items-center gap-2.5 text-sm">
                  <row.icon size={16} aria-hidden="true" />
                  {row.label}
                </span>
                <ArrowUpRight
                  size={16}
                  aria-hidden="true"
                  className="transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                />
              </span>
              <span className="break-all text-ink transition-colors group-hover:text-accent">
                {row.value}
              </span>
            </a>
          </StaggerItem>
        ))}
      </StaggerList>
    </Section>
  );
};
