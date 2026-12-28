'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, FileText, LoaderCircle, Mail, MapPin } from 'lucide-react';
import { Github, Linkedin } from '@/components/ui/Icons';
import { CountUp } from '@/components/ui/Motion';
import { profile, proof } from '@/data/profile';

const ease = [0.21, 0.47, 0.32, 0.98] as const;

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

/** Types each phrase, holds it, deletes it, then moves to the next one. */
const useTypewriter = (phrases: string[]) => {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(phrases[0].length);
  const [deleting, setDeleting] = useState(false);
  const phrase = phrases[index];

  useEffect(() => {
    if (reduced) return;
    let delay = deleting ? 35 : 70;
    if (!deleting && length === phrase.length) delay = 1900;
    const timer = setTimeout(() => {
      if (!deleting && length === phrase.length) {
        setDeleting(true);
      } else if (deleting && length === 0) {
        setDeleting(false);
        setIndex((i) => (i + 1) % phrases.length);
      } else {
        setLength((n) => n + (deleting ? -1 : 1));
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [deleting, length, phrase, phrases.length, reduced]);

  return phrase.slice(0, length);
};

// Decorative only: an illustration of the kind of pipeline the projects below run.
const steps = [
  'plan the task',
  'retrieve · BM25 + vector',
  'rerank · cross-encoder',
  'generate cited answer',
  'wait for human approval',
  'resume and deliver',
];

const PipelineCard = () => {
  const reduced = useReducedMotion();
  const [current, setCurrent] = useState(reduced ? steps.length : 0);

  useEffect(() => {
    if (reduced) return;
    const timer = setTimeout(
      () => setCurrent((c) => (c >= steps.length ? 0 : c + 1)),
      current >= steps.length ? 2600 : 1100,
    );
    return () => clearTimeout(timer);
  }, [current, reduced]);

  return (
    <div aria-hidden="true" className="float relative">
      <div className="absolute -inset-6 rounded-[2rem] bg-accent/10 blur-3xl" />
      <div className="relative overflow-hidden rounded-xl border border-line bg-surface/90 shadow-2xl shadow-black/40 backdrop-blur">
        <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
          <span className="ml-3 font-mono text-xs text-muted">workflow.run</span>
        </div>
        <ol className="space-y-1 p-4 font-mono text-[0.8rem]">
          {steps.map((step, i) => {
            const done = i < current;
            const running = i === current;
            return (
              <li
                key={step}
                className={`flex items-center gap-3 rounded-md px-2.5 py-2 transition-colors duration-300 ${
                  running ? 'bg-accent/10 text-ink' : done ? 'text-soft' : 'text-muted/60'
                }`}
              >
                <span className="flex h-4 w-4 items-center justify-center">
                  {done ? (
                    <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }}>
                      <Check size={14} className="text-accent" />
                    </motion.span>
                  ) : running ? (
                    <LoaderCircle size={14} className="animate-spin text-accent" />
                  ) : (
                    <span className="h-1.5 w-1.5 rounded-full bg-line" />
                  )}
                </span>
                <span>{step}</span>
              </li>
            );
          })}
        </ol>
        <div className="border-t border-line px-4 py-3">
          <div className="h-1 overflow-hidden rounded-full bg-line">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-accent to-sky-400"
              animate={{ width: `${(Math.min(current, steps.length) / steps.length) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export const Hero = () => {
  const typed = useTypewriter(profile.focus);

  return (
    <section id="top" className="relative pb-16 pt-14 sm:pt-20 md:pb-24">
      <div className="grid items-center gap-12 lg:grid-cols-[1.25fr_1fr]">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p
            variants={item}
            className="inline-flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs uppercase tracking-[0.18em] text-accent"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 normal-case tracking-normal">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              Open to work
            </span>
            <span className="inline-flex items-center gap-1.5 text-muted">
              <MapPin size={13} aria-hidden="true" />
              {profile.location}
            </span>
          </motion.p>

          <motion.div variants={item} className="mt-6 lg:hidden">
            <Image
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              width={404}
              height={556}
              sizes="96px"
              priority
              className="h-24 w-24 rounded-full border border-line object-cover object-top"
            />
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-6 text-[2.5rem] font-semibold leading-tight tracking-tight text-ink sm:text-7xl"
          >
            <span className="gradient-text">{profile.name}</span>
          </motion.h1>
          <motion.p variants={item} className="mt-3 font-mono text-sm text-soft sm:text-base">
            {profile.role} · Software Engineer Intern at BOOMO
          </motion.p>
          <motion.ul
            variants={item}
            aria-label="Roles I am open to"
            className="mt-4 flex max-w-2xl flex-wrap gap-2"
          >
            {profile.openTo.map((role) => (
              <li
                key={role}
                className="rounded-full border border-line bg-surface/70 px-3 py-1 font-mono text-xs text-soft"
              >
                {role}
              </li>
            ))}
          </motion.ul>

          <motion.p
            variants={item}
            aria-label={`I build ${profile.focus.join(', ')}, ${profile.headlineTail}`}
            className="mt-7 max-w-2xl text-2xl leading-snug tracking-tight text-ink sm:text-3xl"
          >
            <span aria-hidden="true">
              I build <span className="text-accent">{typed}</span>
              <span className="caret" />
              <br className="hidden sm:block" /> {profile.headlineTail}
            </span>
          </motion.p>
          <motion.p
            variants={item}
            className="mt-5 max-w-xl text-base leading-relaxed text-soft sm:text-lg"
          >
            {profile.summary}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="btn-shine inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-black transition-transform hover:-translate-y-0.5"
            >
              See my projects
            </a>
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-line px-5 py-2.5 text-sm font-medium text-ink transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent"
            >
              <FileText size={16} aria-hidden="true" />
              Resume
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email me"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line text-soft transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent"
            >
              <Mail size={17} aria-hidden="true" />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line text-soft transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent"
            >
              <Github size={17} aria-hidden="true" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line text-soft transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent"
            >
              <Linkedin size={17} aria-hidden="true" />
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="relative hidden h-[34rem] lg:block"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease }}
        >
          <div className="absolute right-0 top-0 w-64 overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl shadow-black/40">
            <Image
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              width={404}
              height={556}
              sizes="256px"
              priority
              className="h-auto w-full"
            />
          </div>
          <div className="absolute bottom-0 left-0 w-72">
            <PipelineCard />
          </div>
        </motion.div>
      </div>

      <motion.dl
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.7, ease }}
        className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-4"
      >
        {proof.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col-reverse justify-end gap-2 bg-surface p-5 transition-colors hover:bg-[#15181d]"
          >
            <dt className="text-sm leading-snug text-muted">{stat.label}</dt>
            <dd className="font-mono text-3xl font-medium tracking-tight text-ink">
              <CountUp value={stat.value} />
            </dd>
          </div>
        ))}
      </motion.dl>
    </section>
  );
};
