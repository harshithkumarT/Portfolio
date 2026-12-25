import { Chips, Section } from '@/components/ui/Section';
import { experience } from '@/data/profile';

export const Experience = () => (
  <Section id="experience" label="Experience">
    <div className="space-y-12">
      {experience.map((job) => (
        <article key={job.company}>
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h3 className="text-xl font-semibold tracking-tight text-ink">
              {job.title} <span className="text-muted">at</span> {job.company}
            </h3>
            <p className="font-mono text-xs text-muted">
              {job.period} · {job.location}
            </p>
          </div>
          <ul className="mt-5 space-y-2.5">
            {job.points.map((point) => (
              <li key={point} className="flex gap-3 leading-relaxed text-soft">
                <span aria-hidden="true" className="mt-[0.7em] h-1 w-1 shrink-0 rounded-full bg-accent" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <Chips items={job.stack} />
          </div>
        </article>
      ))}
    </div>
  </Section>
);
