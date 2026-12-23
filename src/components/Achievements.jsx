'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FiAward, FiArrowUpRight } from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';
import { ACHIEVEMENTS } from '@/data/portfolio';

const Achievements = () => {
  return (
    <section id="achievements" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mb-10 max-w-2xl space-y-2.5">
        <p className="section-eyebrow">Recognition</p>
        <h2 className="section-heading">Achievements</h2>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {ACHIEVEMENTS.map((item, idx) => {
          const Icon = item.id === 'leetcode' ? SiLeetcode : FiAward;
          return (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="surface-card-interactive flex flex-col justify-between p-6 sm:p-7"
            >
              <div>
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-surface-muted text-accent">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="font-mono text-xs font-medium uppercase tracking-wider text-ink-muted">
                  {item.organization}
                </p>
                <h3 className="mt-1 font-display text-xl font-bold tracking-tight text-ink">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                  {item.description}
                </p>
              </div>

              {item.href && (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-accent transition-colors hover:text-accent-hover"
                >
                  {item.linkLabel}
                  <FiArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </motion.article>
          );
        })}
      </div>
    </section>
  );
};

export default Achievements;
