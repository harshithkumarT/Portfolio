'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { Github } from '@/components/ui/Icons';
import { CountUp, Reveal, SpotCard } from '@/components/ui/Motion';
import { Chips, Section } from '@/components/ui/Section';
import { projects, type Project } from '@/data/profile';

const ProjectCard = ({ project, number }: { project: Project; number: string }) => {
  const [open, setOpen] = useState(false);
  const detailsId = `details-${number}`;

  return (
    <Reveal>
      <SpotCard className="rounded-2xl border border-line bg-surface transition-colors duration-300 hover:border-accent/40">
        <article className="relative p-6 sm:p-9">
          <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
                <span className="text-accent">{number}</span> · {project.kind}
              </p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                {project.name}
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {project.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group/link inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-sm font-medium transition-all hover:-translate-y-0.5 ${
                    link.label === 'Live demo'
                      ? 'bg-accent text-black'
                      : 'border border-line text-ink hover:border-accent hover:text-accent'
                  }`}
                >
                  {link.label === 'GitHub' && <Github size={15} aria-hidden="true" />}
                  {link.label}
                  <span className="sr-only"> for {project.name}</span>
                  <ArrowUpRight
                    size={14}
                    aria-hidden="true"
                    className="transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                  />
                </a>
              ))}
            </div>
          </div>

          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-ink">{project.tagline}</p>

          <div className="mt-7 grid gap-6 md:grid-cols-2">
            <div>
              <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-muted">The problem</h4>
              <p className="mt-2 leading-relaxed text-soft">{project.problem}</p>
            </div>
            <div>
              <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-muted">What I built</h4>
              <p className="mt-2 leading-relaxed text-soft">{project.solution}</p>
            </div>
          </div>

          <dl className="mt-8 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-3">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="flex flex-col-reverse justify-end gap-1 bg-bg p-4">
                <dt className="text-sm leading-snug text-muted">{metric.label}</dt>
                <dd className="font-mono text-2xl font-medium tracking-tight text-accent">
                  <CountUp value={metric.value} />
                </dd>
              </div>
            ))}
          </dl>

          <h4 className="mt-9 font-mono text-xs uppercase tracking-[0.16em] text-muted">How it works</h4>
          <motion.ol
            className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '0px 0px -60px 0px' }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.14 } } }}
          >
            {project.flow.map((step, i) => (
              <motion.li
                key={step.title}
                variants={{
                  hidden: { opacity: 0, x: -14 },
                  show: { opacity: 1, x: 0, transition: { duration: 0.45 } },
                }}
                className="relative rounded-lg border border-line bg-bg/70 p-4"
              >
                {i < project.flow.length - 1 && (
                  <span aria-hidden="true" className="flow-link hidden lg:block" />
                )}
                <p className="flex items-center gap-2 text-sm font-semibold text-ink">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent/15 font-mono text-[0.7rem] text-accent">
                    {i + 1}
                  </span>
                  {step.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-soft">{step.detail}</p>
              </motion.li>
            ))}
          </motion.ol>

          <button
            type="button"
            aria-expanded={open}
            aria-controls={detailsId}
            onClick={() => setOpen((v) => !v)}
            className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-accent"
          >
            {open ? 'Hide engineering details' : 'Show engineering details'}
            <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.25 }}>
              <ChevronDown size={16} aria-hidden="true" />
            </motion.span>
          </button>
          {/* Kept in the page when closed so search engines and resume parsers still read it. */}
          <motion.div
            id={detailsId}
            inert={!open}
            initial={false}
            animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <ul className="space-y-2.5 pt-4">
              {project.points.map((point) => (
                <li key={point} className="flex gap-3 text-[0.95rem] leading-relaxed text-soft">
                  <span aria-hidden="true" className="mt-[0.7em] h-1 w-1 shrink-0 rounded-full bg-accent" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <div className="mt-7 border-t border-line pt-6">
            <Chips items={project.stack} />
          </div>
        </article>
      </SpotCard>
    </Reveal>
  );
};

export const Projects = () => (
  <Section
    id="projects"
    index="02"
    label="Projects"
    title="Four AI systems, each with the problem, the design and the numbers."
  >
    <div className="space-y-8">
      {projects.map((project, i) => (
        <ProjectCard key={project.name} project={project} number={`0${i + 1}`} />
      ))}
    </div>
  </Section>
);
