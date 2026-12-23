'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  FiCode,
  FiServer,
  FiDatabase,
  FiLayout,
  FiTool,
} from 'react-icons/fi';
import { SKILL_CATEGORIES } from '@/data/portfolio';

const ICON_MAP = {
  languages: FiCode,
  backend: FiServer,
  databases: FiDatabase,
  frontend: FiLayout,
  testing: FiTool,
};

const Skills = ({ skillsRef }) => {
  return (
    <section
      id="skills"
      ref={skillsRef}
      className="scroll-mt-24 py-16 sm:py-20"
    >
      <div className="mb-10 max-w-2xl space-y-2.5">
        <p className="section-eyebrow">Technical Stack</p>
        <h2 className="section-heading">Skills &amp; Tooling</h2>
        <p className="text-base leading-relaxed text-ink-secondary">
          Technologies I use daily to design, build, test, and observe production backend
          systems and full-stack web applications.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SKILL_CATEGORIES.map((category, index) => {
          const Icon = ICON_MAP[category.id] || FiCode;
          const isWide = category.id === 'testing';

          return (
            <motion.article
              key={category.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className={`surface-card flex flex-col p-6 ${isWide ? 'md:col-span-2' : ''}`}
            >
              <div className="mb-4 flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface-muted text-accent">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold tracking-tight text-ink">
                    {category.title}
                  </h3>
                  <p className="mt-0.5 text-sm leading-snug text-ink-muted">
                    {category.description}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {category.items.map((skill) => (
                  <span key={skill} className="tag-chip">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
};

export default Skills;
