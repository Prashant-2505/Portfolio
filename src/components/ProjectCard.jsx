'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { BsGithub } from 'react-icons/bs';
import { FiArrowUpRight } from 'react-icons/fi';

const ProjectCard = ({ project, featured = false, index = 0 }) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.2), ease: [0.22, 1, 0.36, 1] }}
      className="surface-card-interactive group flex h-full flex-col overflow-hidden"
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-line/70 bg-surface-muted p-2">
        <div className="relative h-full w-full overflow-hidden rounded-lg bg-surface">
          <Image
            src={project.image}
            alt={`${project.title} application preview`}
            fill
            sizes={
              featured
                ? '(max-width: 768px) 100vw, 50vw'
                : '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
            }
            className="object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-2 flex items-center justify-between gap-2">
          <h3 className="font-display text-xl font-bold tracking-tight text-ink">
            {project.title}
          </h3>
          <span className="shrink-0 rounded-md bg-surface-muted px-2 py-0.5 font-mono text-[11px] font-medium text-ink-muted">
            {project.category}
          </span>
        </div>

        <p className="text-sm leading-relaxed text-ink-secondary">
          {project.summary}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.map((tech) => (
            <span key={tech} className="tag-chip text-[11px]">
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary px-4 py-2.5 text-xs"
            >
              Live Demo
              <FiArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ) : null}

          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary px-4 py-2.5 text-xs"
          >
            <BsGithub className="h-3.5 w-3.5" />
            Source Code
          </a>
        </div>
      </div>
    </motion.article>
  );
};

export default ProjectCard;
