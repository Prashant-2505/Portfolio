'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FiBookOpen, FiCalendar, FiMapPin } from 'react-icons/fi';
import { EDUCATION } from '@/data/portfolio';

const Education = () => {
  return (
    <section id="education" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mb-10 max-w-2xl space-y-2.5">
        <p className="section-eyebrow">Academic Background</p>
        <h2 className="section-heading">Education</h2>
      </div>

      <div className="grid grid-cols-1 gap-5">
        {EDUCATION.map((edu) => (
          <motion.article
            key={edu.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45 }}
            className="surface-card p-6 sm:p-8"
          >
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface-muted text-accent">
                  <FiBookOpen className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold tracking-tight text-ink">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-base font-medium text-ink-secondary">
                    {edu.institution}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-ink-muted">
                    <span className="inline-flex items-center gap-1.5">
                      <FiCalendar className="h-3.5 w-3.5" />
                      {edu.time}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <FiMapPin className="h-3.5 w-3.5" />
                      {edu.location}
                    </span>
                  </div>
                </div>
              </div>

              <span className="inline-flex w-fit shrink-0 items-center rounded-lg border border-line bg-surface-muted px-3 py-1.5 font-mono text-sm font-semibold text-ink">
                {edu.score}
              </span>
            </div>

            <div className="mt-6 border-t border-line/70 pt-5">
              <p className="mb-3 font-mono text-xs font-medium uppercase tracking-wider text-ink-muted">
                Relevant Coursework
              </p>
              <div className="flex flex-wrap gap-2">
                {edu.coursework.map((course) => (
                  <span key={course} className="tag-chip">
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
};

export default Education;
