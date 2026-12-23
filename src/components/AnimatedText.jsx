'use client';

import React from 'react';
import { motion } from 'framer-motion';

const AnimatedText = ({ text, className = '', as = 'h1', delay = 0 }) => {
  const Tag = motion[as] || motion.h1;

  return (
    <Tag
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`font-display font-bold tracking-tight text-ink ${className}`}
    >
      {text}
    </Tag>
  );
};

export default AnimatedText;
