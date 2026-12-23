'use client';

import Link from 'next/link';
import React from 'react';
import { motion } from 'framer-motion';
import { PROFILE } from '@/data/portfolio';

const Logo = () => {
  return (
    <Link
      href="/"
      aria-label={`${PROFILE.name} — Home`}
      className="group inline-flex items-center gap-2.5 rounded-full focus-visible:outline-none"
    >
      <motion.span
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
        className="flex h-10 w-10 items-center justify-center rounded-full bg-ink font-display text-sm font-bold tracking-tight text-bg transition-colors duration-200 group-hover:bg-accent group-hover:text-accent-ink"
      >
        {PROFILE.initials}
      </motion.span>
      <span className="hidden font-display text-sm font-semibold tracking-tight text-ink sm:inline">
        {PROFILE.name}
      </span>
    </Link>
  );
};

export default Logo;