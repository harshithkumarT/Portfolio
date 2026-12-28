import { Award, GraduationCap, Trophy } from 'lucide-react';
import { Reveal, SpotCard, StaggerItem, StaggerList } from '@/components/ui/Motion';
import { Section } from '@/components/ui/Section';
import { achievements, certifications, education, languages, skills } from '@/data/profile';

const allSkills = skills.flatMap((row) => row.items);

export const Skills = () => (
  <>
    <Section id="skills" index="03" label="Skills" title="The tools I reach for.">
      {/* Decorative ticker; the real list is in the cards below. */}
      <div aria-hidden="true" className="marquee-mask mb-10 overflow-hidden">
        <div className="marquee flex w-max gap-3">
          {[...allSkills, ...allSkills].map((skill, i) => (
            <span
              key={`${skill}-${i}`}
              className="whitespace-nowrap rounded-full border border-line bg-surface px-4 py-2 font-mono text-sm text-soft"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((row, i) => (
          <Reveal key={row.group} delay={i * 0.06}>
            <SpotCard className="h-full rounded-xl border border-line bg-surface transition-colors hover:border-accent/40">
              <div className="relative p-5">
                <h3 className="text-sm font-semibold text-ink">{row.group}</h3>
                <StaggerList className="mt-4 flex flex-wrap gap-2">
                  {row.items.map((skill) => (
                    <StaggerItem
                      key={skill}
                      className="rounded-md border border-line bg-bg/60 px-2.5 py-1 font-mono text-xs text-soft transition-colors hover:border-accent/60 hover:text-accent"
                    >
                      {skill}
                    </StaggerItem>
                  ))}
                </StaggerList>
              </div>
            </SpotCard>
          </Reveal>
        ))}
      </div>
    </Section>

    <Section
      id="education"
      index="04"
      label="Education"
      title="Education, certifications and achievements."
    >
      <div className="grid gap-4 lg:grid-cols-2">
        <Reveal>
          <SpotCard className="h-full rounded-xl border border-line bg-surface">
            <div className="relative p-6">
              <GraduationCap size={22} aria-hidden="true" className="text-accent" />
              <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="text-xl font-semibold tracking-tight text-ink">{education.degree}</h3>
                <p className="font-mono text-xs text-muted">{education.date}</p>
              </div>
              <p className="mt-1 text-soft">
                {education.school}, {education.location}
              </p>
              <p className="mt-4 text-soft">
                CGPA <span className="font-mono text-lg text-accent">{education.cgpa}</span>
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Relevant coursework: {education.coursework.join(', ')}
              </p>
            </div>
          </SpotCard>
        </Reveal>

        <Reveal delay={0.1}>
          <SpotCard className="h-full rounded-xl border border-line bg-surface">
            <div className="relative p-6">
              <Award size={22} aria-hidden="true" className="text-accent" />
              <h3 className="mt-4 text-xl font-semibold tracking-tight text-ink">Certifications</h3>
              <ul className="mt-3 divide-y divide-line">
                {certifications.map((cert) => (
                  <li
                    key={cert.name}
                    className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3"
                  >
                    <span className="text-ink">
                      {cert.name} <span className="text-muted">· {cert.issuer}</span>
                    </span>
                    <span className="font-mono text-xs text-muted">{cert.year}</span>
                  </li>
                ))}
              </ul>
            </div>
          </SpotCard>
        </Reveal>

        <Reveal className="lg:col-span-2">
          <SpotCard className="rounded-xl border border-line bg-surface">
            <div className="relative grid gap-6 p-6 md:grid-cols-[1.4fr_1fr]">
              <div>
                <Trophy size={22} aria-hidden="true" className="text-accent" />
                <h3 className="mt-4 text-xl font-semibold tracking-tight text-ink">Achievements</h3>
                <ul className="mt-3 space-y-2">
                  {achievements.map((line) => (
                    <li key={line} className="leading-relaxed text-soft">
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-ink md:mt-[2.6rem]">Languages</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {languages.map((language) => (
                    <li
                      key={language}
                      className="rounded-md border border-line bg-bg/60 px-2.5 py-1 text-sm text-soft"
                    >
                      {language}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </SpotCard>
        </Reveal>
      </div>
    </Section>
  </>
);
