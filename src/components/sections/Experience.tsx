import { Reveal, StaggerItem, StaggerList } from '@/components/ui/Motion';
import { Chips, Section } from '@/components/ui/Section';
import { experience } from '@/data/profile';

export const Experience = () => (
  <Section
    id="experience"
    index="01"
    label="Experience"
    title="Shipping product features on a founding engineering team."
  >
    <div className="space-y-12">
      {experience.map((job) => (
        <article key={job.company} className="relative pl-8 sm:pl-10">
          {/* Timeline rail */}
          <span aria-hidden="true" className="absolute bottom-0 left-1.25 top-2 w-px bg-linear-to-b from-accent via-line to-transparent" />
          <span aria-hidden="true" className="absolute left-0 top-1.5 flex h-2.75 w-2.75">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex h-2.75 w-2.75 rounded-full bg-accent" />
          </span>

          <Reveal>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                {job.title} <span className="text-muted">at</span>{' '}
                <span className="text-accent">{job.company}</span>
              </h3>
              <p className="font-mono text-xs text-muted">
                {job.period} · {job.location}
              </p>
            </div>
            <p className="mt-1.5 text-sm text-muted">{job.note}</p>
          </Reveal>

          <StaggerList className="mt-6 space-y-3">
            {job.points.map((point) => (
              <StaggerItem key={point} className="flex gap-3 leading-relaxed text-soft">
                <span aria-hidden="true" className="mt-[0.7em] h-1 w-1 shrink-0 rounded-full bg-accent" />
                <span>{point}</span>
              </StaggerItem>
            ))}
          </StaggerList>

          <Reveal className="mt-7">
            <Chips items={job.stack} />
          </Reveal>
        </article>
      ))}
    </div>
  </Section>
);
