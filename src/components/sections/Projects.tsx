import { ArrowUpRight } from 'lucide-react';
import { Chips, ExternalLink, Section } from '@/components/ui/Section';
import { otherProjects, projects } from '@/data/profile';

export const Projects = () => (
  <Section id="projects" label="Projects">
    <div className="space-y-6">
      {projects.map((project) => (
        <article
          key={project.name}
          className="rounded-xl border border-line bg-surface p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
            <h3 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
              {project.name}
            </h3>
            <div className="flex items-center gap-4 text-sm text-ink">
              {project.links.map((link) => (
                <ExternalLink key={link.label} href={link.href}>
                  {link.label}
                  <span className="sr-only"> for {project.name}</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </ExternalLink>
              ))}
            </div>
          </div>
          <p className="mt-3 max-w-2xl leading-relaxed text-soft">{project.summary}</p>

          <dl className="mt-6 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-3">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="flex flex-col-reverse justify-end gap-1 bg-bg p-4">
                <dt className="text-sm leading-snug text-muted">{metric.label}</dt>
                <dd className="font-mono text-2xl font-medium tracking-tight text-accent">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>

          <ul className="mt-6 space-y-2.5">
            {project.points.map((point) => (
              <li key={point} className="flex gap-3 text-[0.95rem] leading-relaxed text-soft">
                <span aria-hidden="true" className="mt-[0.7em] h-1 w-1 shrink-0 rounded-full bg-accent" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6">
            <Chips items={project.stack} />
          </div>
        </article>
      ))}
    </div>

    <p className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-soft">
      <span className="text-muted">Other projects:</span>
      {otherProjects.map((project) => (
        <ExternalLink key={project.name} href={project.href}>
          {project.name}
          <ArrowUpRight size={14} aria-hidden="true" />
        </ExternalLink>
      ))}
    </p>
  </Section>
);
