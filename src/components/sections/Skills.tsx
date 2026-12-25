import { Section } from '@/components/ui/Section';
import { certifications, education, languages, skills } from '@/data/profile';

export const Skills = () => (
  <>
    <Section id="skills" label="Skills">
      <dl className="divide-y divide-line border-y border-line">
        {skills.map((row) => (
          <div key={row.group} className="grid gap-1 py-3.5 sm:grid-cols-[11rem_1fr] sm:gap-6">
            <dt className="text-sm text-muted">{row.group}</dt>
            <dd className="text-ink">{row.items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </Section>

    <Section id="education" label="Education">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className="text-xl font-semibold tracking-tight text-ink">{education.degree}</h3>
        <p className="font-mono text-xs text-muted">{education.date}</p>
      </div>
      <p className="mt-1 text-soft">
        {education.school}, {education.location}
      </p>
      <p className="mt-4 text-soft">
        CGPA <span className="font-mono text-ink">{education.cgpa}</span>
      </p>
      <p className="mt-1 text-sm text-muted">
        Relevant coursework: {education.coursework.join(', ')}
      </p>

      <h3 className="mt-10 text-sm text-muted">Certifications</h3>
      <ul className="mt-3 divide-y divide-line border-y border-line">
        {certifications.map((cert) => (
          <li
            key={cert.name}
            className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3.5"
          >
            <span className="text-ink">
              {cert.name} <span className="text-muted">· {cert.issuer}</span>
            </span>
            <span className="font-mono text-xs text-muted">{cert.year}</span>
          </li>
        ))}
      </ul>

      <h3 className="mt-10 text-sm text-muted">Languages</h3>
      <p className="mt-2 text-ink">{languages.join(', ')}</p>
    </Section>
  </>
);
