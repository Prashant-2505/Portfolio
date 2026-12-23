'use client';

import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { BsLinkedin, BsGithub, BsSunFill, BsMoonStarsFill } from 'react-icons/bs';
import { SiHackerrank, SiLeetcode } from 'react-icons/si';
import { HiOutlineMenuAlt3, HiOutlineX } from 'react-icons/hi';
import { AnimatePresence, motion } from 'framer-motion';
import Logo from './Logo';
import { useThemeContext } from '@/app/context/theme';
import { PROFILE } from '@/data/portfolio';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/abouts', label: 'About' },
  { href: '/project', label: 'Projects' },
];

const SOCIAL_ICONS = {
  LinkedIn: BsLinkedin,
  GitHub: BsGithub,
  LeetCode: SiLeetcode,
  HackerRank: SiHackerrank,
};

const Navbar = () => {
  const pathname = usePathname();
  const { isDark, mounted, toggleTheme } = useThemeContext();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'border-b border-line/80 bg-bg/90 shadow-nav backdrop-blur-md'
          : 'border-b border-transparent bg-bg/80 backdrop-blur-sm'
      }`}
    >
      <div className="container-shell flex h-20 items-center justify-between gap-4">
        <Logo />

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                  active ? 'text-ink' : 'text-ink-secondary hover:bg-surface-muted/80 hover:text-ink'
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-accent"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-2 md:flex">
          <div className="mr-1 flex items-center gap-1 border-r border-line/80 pr-3">
            {PROFILE.socials.map((social) => {
              const Icon = SOCIAL_ICONS[social.name];
              return (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.name}
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-ink-secondary transition-colors duration-200 hover:bg-surface-muted hover:text-ink"
                >
                  {Icon ? <Icon className="h-[17px] w-[17px]" /> : null}
                </a>
              );
            })}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={mounted && isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={mounted && isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-line/80 bg-surface text-ink-secondary transition-all duration-200 hover:border-ink/30 hover:text-accent"
          >
            {mounted && isDark ? (
              <BsSunFill className="h-4 w-4" />
            ) : (
              <BsMoonStarsFill className="h-4 w-4" />
            )}
          </button>

          <a
            href={PROFILE.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 inline-flex h-9 items-center justify-center rounded-lg bg-ink px-3.5 text-xs font-semibold text-bg transition-colors duration-200 hover:bg-accent hover:text-accent-ink"
          >
            Resume
          </a>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={mounted && isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-line/80 bg-surface text-ink-secondary transition-colors hover:text-accent"
          >
            {mounted && isDark ? (
              <BsSunFill className="h-4 w-4" />
            ) : (
              <BsMoonStarsFill className="h-4 w-4" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-line/80 bg-surface text-ink transition-colors hover:bg-surface-muted"
          >
            {isOpen ? (
              <HiOutlineX className="h-5 w-5" />
            ) : (
              <HiOutlineMenuAlt3 className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 top-20 z-30 bg-ink/25 backdrop-blur-[2px] md:hidden"
            />
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="absolute inset-x-0 top-20 z-40 border-b border-line bg-bg px-5 pb-6 pt-4 shadow-card-hover md:hidden"
            >
              <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
                {NAV_LINKS.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                        active
                          ? 'bg-surface-muted text-ink'
                          : 'text-ink-secondary hover:bg-surface-muted/60 hover:text-ink'
                      }`}
                    >
                      <span>{item.label}</span>
                      {active && <span className="h-1.5 w-1.5 rounded-full bg-accent" />}
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-line/80 pt-5">
                <div className="flex items-center gap-2">
                  {PROFILE.socials.map((social) => {
                    const Icon = SOCIAL_ICONS[social.name];
                    return (
                      <a
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className="flex h-10 w-10 items-center justify-center rounded-lg border border-line/80 bg-surface text-ink-secondary transition-colors hover:text-ink"
                      >
                        {Icon ? <Icon className="h-[18px] w-[18px]" /> : null}
                      </a>
                    );
                  })}
                </div>
                <a
                  href={PROFILE.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary px-4 py-2.5 text-sm"
                >
                  Resume
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
