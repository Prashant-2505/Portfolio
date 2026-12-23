import React from 'react';
import Link from 'next/link';
import { BsLinkedin, BsGithub, BsEnvelope, BsTelephone } from 'react-icons/bs';
import { SiLeetcode, SiHackerrank } from 'react-icons/si';
import { PROFILE } from '@/data/portfolio';

const SOCIAL_ICONS = {
  LinkedIn: BsLinkedin,
  GitHub: BsGithub,
  LeetCode: SiLeetcode,
  HackerRank: SiHackerrank,
};

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-20 border-t border-line/80 bg-surface-muted/45">
      <div className="container-shell py-12">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div className="max-w-md space-y-3">
            <p className="section-eyebrow">Get in touch</p>
            <h2 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Let&apos;s build something reliable together.
            </h2>
            <p className="text-sm leading-relaxed text-ink-secondary">
              Based in {PROFILE.location}. Open to conversations around backend architecture,
              distributed systems, and software engineering roles.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-sm font-medium text-ink">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-accent"
              >
                <BsEnvelope className="h-4 w-4 text-accent" />
                {PROFILE.email}
              </a>
              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 text-ink-secondary transition-colors hover:text-accent"
              >
                <BsTelephone className="h-3.5 w-3.5 text-accent" />
                {PROFILE.phone}
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-5 md:items-end">
            <div className="flex flex-wrap items-center gap-2">
              {PROFILE.socials.map((social) => {
                const Icon = SOCIAL_ICONS[social.name];
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="inline-flex items-center gap-2 rounded-lg border border-line/80 bg-surface px-3 py-2 text-xs font-medium text-ink-secondary transition-all duration-200 hover:-translate-y-0.5 hover:border-ink/30 hover:text-ink"
                  >
                    {Icon ? <Icon className="h-3.5 w-3.5" /> : null}
                    {social.name}
                  </a>
                );
              })}
            </div>
            <nav aria-label="Footer navigation" className="flex items-center gap-5 text-xs font-medium text-ink-muted">
              <Link href="/" className="transition-colors hover:text-ink">
                Home
              </Link>
              <Link href="/abouts" className="transition-colors hover:text-ink">
                About
              </Link>
              <Link href="/project" className="transition-colors hover:text-ink">
                Projects
              </Link>
              <a
                href={PROFILE.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-ink"
              >
                Resume
              </a>
            </nav>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-line/70 pt-6 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p>© {year} {PROFILE.name}. All rights reserved.</p>
          <p>{PROFILE.role} · {PROFILE.company}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
