'use client';

import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { FiDownload, FiArrowDown } from 'react-icons/fi';
import AnimatedText from '@/components/AnimatedText';
import SKills from '@/components/SKills';
import Experience from '@/components/Experience';
import Education from '@/components/Education';
import Achievements from '@/components/Achievements';
import { PROFILE } from '@/data/portfolio';

const SECTION_LINKS = [
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#education', label: 'Education' },
  { href: '#achievements', label: 'Achievements' },
];

export default function AboutPage() {
  const skillsRef = useRef(null);

  return (
    <main className="container-shell pb-10 pt-10 sm:pt-16">
      {/* Intro */}
      <section className="border-b border-line/80 pb-14 sm:pb-16">
        <p className="section-eyebrow mb-3">About</p>
        <AnimatedText
          text="Engineering dependable software from API contract to production."
          className="max-w-4xl text-3xl leading-[1.12] sm:text-5xl"
        />

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.14 }}
          className="mt-7 max-w-3xl space-y-4 text-base leading-relaxed text-ink-secondary sm:text-lg"
        >
          {PROFILE.summaryParagraphs.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </motion.div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={PROFILE.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            download="Prashant_Sharma_Resume.pdf"
            className="btn-primary"
          >
            <FiDownload className="h-4 w-4" />
            Download Resume
          </a>
          <div className="flex flex-wrap items-center gap-2 pl-1">
            {SECTION_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex items-center gap-1 rounded-lg border border-line/80 bg-surface px-3.5 py-2.5 text-xs font-medium text-ink-secondary transition-colors hover:border-ink/30 hover:text-ink"
              >
                {link.label}
                <FiArrowDown className="h-3 w-3 text-ink-muted" />
              </a>
            ))}
          </div>
        </div>
      </section>

      <SKills skillsRef={skillsRef} />
      <Experience />
      <Education />
      <Achievements />
    </main>
  );
}
