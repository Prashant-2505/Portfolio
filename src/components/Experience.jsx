'use client';

import React, { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import { FiCalendar, FiMapPin } from 'react-icons/fi';
import LiIcons from './LiIcons';
import { EXPERIENCES } from '@/data/portfolio';

const ExperienceItem = ({ item }) => {
  const itemRef = useRef(null);

  return (
    <li ref={itemRef} className="relative pb-10 pl-0 last:pb-0 md:pl-12">
      <LiIcons reference={itemRef} />
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="surface-card p-6 sm:p-7"
      >
        <div className="flex flex-col justify-between gap-2 border-b border-line/70 pb-4 sm:flex-row sm:items-start">
          <div>
            <h3 className="font-display text-xl font-bold tracking-tight text-ink">
              {item.position}
            </h3>
            <p className="mt-0.5 text-base font-semibold text-accent">
              {item.company}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-ink-muted sm:flex-col sm:items-end">
            <span className="inline-flex items-center gap-1.5">
              <FiCalendar className="h-3.5 w-3.5" />
              {item.time}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <FiMapPin className="h-3.5 w-3.5" />
              {item.location}
            </span>
          </div>
        </div>

        <ul className="mt-5 space-y-3 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
          {item.highlights.map((bullet, idx) => (
            <li key={idx} className="flex gap-3">
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
              />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap gap-2 pt-1">
          {item.tags.map((tag) => (
            <span key={tag} className="tag-chip">
              {tag}
            </span>
          ))}
        </div>
      </motion.article>
    </li>
  );
};

const Experience = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end center'],
  });

  return (
    <section id="experience" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mb-10 max-w-2xl space-y-2.5">
        <p className="section-eyebrow">Career</p>
        <h2 className="section-heading">Professional Experience</h2>
        <p className="text-base leading-relaxed text-ink-secondary">
          Shipping production distributed services, partner integrations, and workflow
          orchestration for gold-loan fintech.
        </p>
      </div>

      <div ref={containerRef} className="relative">
        <div
          aria-hidden="true"
          className="absolute bottom-2 left-0 top-2 hidden w-[2px] bg-line md:block"
        />
        <motion.div
          aria-hidden="true"
          style={{ scaleY: scrollYProgress }}
          className="absolute bottom-2 left-0 top-2 hidden w-[2px] origin-top bg-accent md:block"
        />

        <ul className="flex flex-col">
          {EXPERIENCES.map((item) => (
            <ExperienceItem key={item.id} item={item} />
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Experience;
