'use client';

import React, { useEffect, useRef } from 'react';
import { MotionConfig, animate, motion, useInView, useReducedMotion } from 'framer-motion';

const ease = [0.21, 0.47, 0.32, 0.98] as const;

/** Honours the visitor's "reduce motion" setting for every animation below. */
export const MotionProvider = ({ children }: { children: React.ReactNode }) => (
  <MotionConfig reducedMotion="user">{children}</MotionConfig>
);

/** Fades and lifts its children into place the first time they scroll into view. */
export const Reveal = ({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '0px 0px -70px 0px' }}
    transition={{ duration: 0.65, delay, ease }}
  >
    {children}
  </motion.div>
);

const listVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
};

/** A list whose items appear one after another when it scrolls into view. */
export const StaggerList = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <motion.ul
    className={className}
    variants={listVariants}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, margin: '0px 0px -50px 0px' }}
  >
    {children}
  </motion.ul>
);

export const StaggerItem = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <motion.li className={className} variants={itemVariants}>
    {children}
  </motion.li>
);

/**
 * Counts up to the first number in `value` when it scrolls into view.
 * Text around the number ("430+", "~0.1 s", "100%") is kept as is.
 * The server renders the final value, so it is readable without JavaScript.
 */
export const CountUp = ({ value }: { value: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -40px 0px' });
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    const match = value.match(/^(\D*?)(\d+(?:\.\d+)?)(.*)$/);
    if (!el || !match || !inView || reduced) return;
    const [, prefix, num, suffix] = match;
    const decimals = num.split('.')[1]?.length ?? 0;
    const controls = animate(0, Number(num), {
      duration: 1.5,
      ease: 'easeOut',
      onUpdate: (v) => {
        el.textContent = `${prefix}${v.toFixed(decimals)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, reduced, value]);

  return <span ref={ref}>{value}</span>;
};

/** Card that lights up under the cursor. The glow itself is drawn in globals.css (.spot). */
export const SpotCard = ({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div
    className={`spot ${className}`}
    onMouseMove={(e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty('--x', `${e.clientX - rect.left}px`);
      e.currentTarget.style.setProperty('--y', `${e.clientY - rect.top}px`);
    }}
  >
    {children}
  </div>
);
