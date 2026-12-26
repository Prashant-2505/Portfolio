'use client';

import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import AnimatedText from '@/components/AnimatedText';
import ProjectCard from '@/components/ProjectCard';
import { PROJECTS } from '@/data/portfolio';

const CATEGORIES = ['All', 'Featured', 'Real-time', 'Full-stack', 'Frontend'];

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const featuredProjects = useMemo(
    () => PROJECTS.filter((project) => project.featured),
    []
  );

  const otherProjects = useMemo(
    () => PROJECTS.filter((project) => !project.featured),
    []
  );

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    if (activeCategory === 'Featured') return featuredProjects;
    return PROJECTS.filter((project) => project.category === activeCategory);
  }, [activeCategory, featuredProjects]);

  return (
    <main className="container-shell pb-10 pt-10 sm:pt-16">
      <header className="mb-10 max-w-3xl space-y-3 sm:mb-12">
        <p className="section-eyebrow">Portfolio</p>
        <AnimatedText
          text="Projects & Builds"
          className="text-3xl leading-[1.1] sm:text-5xl"
        />
        <p className="text-base leading-relaxed text-ink-secondary sm:text-lg">
          A collection of full-stack applications, real-time communication tools, and frontend
          experiments built across Next.js, Node.js, MongoDB, Socket.IO, and Firebase.
        </p>

        {/* Filter bar */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-2 pt-4"
        >
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`relative rounded-xl px-4 py-2 text-xs font-semibold transition-colors duration-200 ${
                  active
                    ? 'text-bg'
                    : 'border border-line/80 bg-surface text-ink-secondary hover:border-ink/30 hover:text-ink'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-ink"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>
      </header>

      {activeCategory === 'All' ? (
        <div className="space-y-16">
          <section aria-labelledby="featured-heading">
            <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-line/70 pb-3">
              <h2
                id="featured-heading"
                className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl"
              >
                Featured
              </h2>
              <span className="font-mono text-xs text-ink-muted">
                {featuredProjects.length} projects
              </span>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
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

          <section aria-labelledby="more-projects-heading">
            <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-line/70 pb-3">
              <h2
                id="more-projects-heading"
                className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl"
              >
                More Projects
              </h2>
              <span className="font-mono text-xs text-ink-muted">
                {otherProjects.length} projects
              </span>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {otherProjects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </div>
          </section>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      )}
    </main>
  );
}
