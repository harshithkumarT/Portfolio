import { FileText, Mail } from 'lucide-react';
import { Github, Linkedin } from '@/components/ui/Icons';
import { profile, proof } from '@/data/profile';

export const Hero = () => (
  <section id="top" className="pb-14 pt-16 sm:pt-24 md:pb-20">
    <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
      {profile.role} · {profile.location}
    </p>
    <h1 className="mt-5 text-4xl font-semibold tracking-tight text-ink sm:text-6xl">
      {profile.name}
    </h1>
    <p className="mt-6 max-w-3xl text-2xl leading-snug tracking-tight text-ink sm:text-3xl">
      {profile.headline}
    </p>
    <p className="mt-5 max-w-2xl text-base leading-relaxed text-soft sm:text-lg">
      {profile.summary}
    </p>

    <div className="mt-9 flex flex-wrap items-center gap-3">
      <a
        href={profile.resume}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-black transition-opacity hover:opacity-90"
      >
        <FileText size={16} aria-hidden="true" />
        View resume
      </a>
      <a
        href={`mailto:${profile.email}`}
        className="inline-flex items-center gap-2 rounded-md border border-line px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
      >
        <Mail size={16} aria-hidden="true" />
        Email me
      </a>
      <a
        href={profile.github}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-md px-3 py-2.5 text-sm text-soft transition-colors hover:text-ink"
      >
        <Github size={16} aria-hidden="true" />
        GitHub
      </a>
      <a
        href={profile.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-md px-3 py-2.5 text-sm text-soft transition-colors hover:text-ink"
      >
        <Linkedin size={16} aria-hidden="true" />
        LinkedIn
      </a>
    </div>

    <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-4">
      {proof.map((item) => (
        <div key={item.label} className="flex flex-col-reverse justify-end gap-2 bg-surface p-5">
          <dt className="text-sm leading-snug text-muted">{item.label}</dt>
          <dd className="font-mono text-3xl font-medium tracking-tight text-ink">{item.value}</dd>
        </div>
      ))}
    </dl>
  </section>
);
