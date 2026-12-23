'use client';

import React from 'react';
import { Analytics } from '@vercel/analytics/react';
import { MotionConfig } from 'framer-motion';
import { ThemeContextProvider } from './context/theme';

export default function Providers({ children }) {
  return (
    <ThemeContextProvider>
      <MotionConfig reducedMotion="user">
        {children}
        <Analytics />
      </MotionConfig>
    </ThemeContextProvider>
  );
}
