'use client';

import React from 'react';
import { motion, useScroll } from 'framer-motion';

const LiIcons = ({ reference }) => {
  const { scrollYProgress } = useScroll({
    target: reference,
    offset: ['center end', 'center center'],
  });

  return (
    <figure
      aria-hidden="true"
      className="pointer-events-none absolute -left-[19px] top-1 hidden h-9 w-9 md:block"
    >
      <svg width="36" height="36" viewBox="0 0 100 100" className="overflow-visible">
        <circle
          cx="50"
          cy="50"
          r="34"
          className="fill-bg stroke-line"
          strokeWidth="10"
        />
        <motion.circle
          cx="50"
          cy="50"
          r="34"
          style={{ pathLength: scrollYProgress }}
          className="fill-bg stroke-accent"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <circle cx="50" cy="50" r="14" className="fill-accent" />
      </svg>
    </figure>
  );
};

export default LiIcons;
