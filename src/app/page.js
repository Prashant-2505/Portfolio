'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiArrowRight, FiDownload, FiMail, FiMapPin } from 'react-icons/fi';
import profile from '../../public/images/profile.png';
import AnimatedText from '@/components/AnimatedText';
import ProjectCard from '@/components/ProjectCard';
import { EXPERIENCES, HIGHLIGHTS, PROFILE, PROJECTS } from '@/data/portfolio';

export default function Home() {
  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const currentRole = EXPERIENCES[0];

  return (
    <main className="overflow-x-clip">
      {/* Hero */}
      <section className="container-shell pb-16 pt-10 sm:pb-24 sm:pt-16 lg:pt-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="order-2 lg:order-1 lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="section-eyebrow mb-4 flex flex-wrap items-center gap-x-2 gap-y-1"
            >
              <span>{PROFILE.role}</span>
              <span aria-hidden="true" className="text-ink-muted">·</span>
              <span className="text-ink-secondary">{PROFILE.company}</span>
              <span aria-hidden="true" className="text-ink-muted">·</span>
              <span className="inline-flex items-center gap-1 text-ink-muted">
                <FiMapPin className="h-3 w-3" />
                {PROFILE.location}
              </span>
            </motion.p>

            <AnimatedText
              text={PROFILE.heroHeadline}
              delay={0.05}
              className="text-4xl leading-[1.08] sm:text-5xl lg:text-[3.5rem]"
            />

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.14 }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg"
            >
              {PROFILE.heroSubheading}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.22 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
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

              <a href={`mailto:${PROFILE.email}`} className="btn-secondary">
                <FiMail className="h-4 w-4" />
                Contact Me
              </a>

              <Link
                href="/abouts"
                className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-semibold text-ink-secondary transition-colors hover:text-accent"
              >
                More about me
                <FiArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 mx-auto w-full max-w-sm lg:order-2 lg:col-span-5 lg:max-w-md"
          >
            <div className="relative overflow-hidden rounded-3xl border border-line/80 bg-surface p-3 shadow-card-hover">
              <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-[#ffffff]">
                <Image
                  src={profile}
                  alt="Illustration of Prashant Sharma working on a laptop"
                  fill
                  priority
                  sizes="(max-width: 768px) 90vw, (max-width: 1024px) 420px, 440px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Highlights strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.28 }}
          className="mt-14 grid grid-cols-2 gap-4 border-t border-line/80 pt-10 sm:mt-20 lg:grid-cols-4 lg:gap-6"
        >
          {HIGHLIGHTS.map((stat) => (
            <div key={stat.label} className="surface-card px-5 py-4">
              <p className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-medium text-ink-muted sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Current Role Snapshot */}
      <section className="border-y border-line/70 bg-surface-muted/45 py-16 sm:py-20">
        <div className="container-shell">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-xl space-y-2">
              <p className="section-eyebrow">Currently</p>
              <h2 className="section-heading">
                {currentRole.position} at {currentRole.company}
              </h2>
              <p className="font-mono text-xs text-ink-muted">
                {currentRole.time} · {currentRole.location}
              </p>
            </div>
            <Link
              href="/abouts#experience"
              className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-accent transition-colors hover:text-accent-hover"
            >
              Full experience &amp; skills
              <FiArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="surface-card p-6 sm:p-8">
            <ul className="space-y-4 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
              {currentRole.highlights.slice(0, 3).map((point, idx) => (
                <li key={idx} className="flex gap-3.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-line/70 pt-5">
              {currentRole.tags.map((tag) => (
                <span key={tag} className="tag-chip">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="container-shell py-16 sm:py-20">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-xl space-y-2">
            <p className="section-eyebrow">Selected Work</p>
            <h2 className="section-heading">Featured Projects</h2>
            <p className="text-base text-ink-secondary">
              Full-stack applications highlighted on my resume, built with Next.js, Node.js,
              MongoDB, Socket.IO, and Firebase.
            </p>
          </div>
          <Link
            href="/project"
            className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-accent transition-colors hover:text-accent-hover"
          >
            View all {PROJECTS.length} projects
            <FiArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              featured
              index={index}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
