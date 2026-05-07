'use client';

import React from 'react';
import { motion } from 'framer-motion';
import BorderGlow from './BorderGlow';

export function SpotlightCard({ children, className = '', colSpan = 1 }: any) {
  return (
    <motion.div
      whileHover={{ scale: 0.99 }}
      className={`
        relative w-full h-full
        ${colSpan === 2 ? 'md:col-span-2' : ''}
        ${colSpan === 3 ? 'md:col-span-3' : ''}
      `}
    >
      {/* The new BorderGlow wrapper takes over the background and hover effects */}
      <BorderGlow
        edgeSensitivity={40}
        glowColor="40 80 80"
        backgroundColor="#0A0A0A" // Deep black to match the billion-dollar dark mode
        borderRadius={24} // Matches tailwind's rounded-3xl
        glowRadius={60}
        glowIntensity={1}
        coneSpread={25}
        animated={false} // Follows the mouse precisely
        colors={['#22D3EE', '#F472B6', '#A855F7']} // Huly.io palette: Cyan, Pink, Purple
      >
        {/* Content wrapper */}
        <div className={`relative z-10 p-6 h-full flex flex-col ${className}`}>
          {children}
        </div>
      </BorderGlow>
    </motion.div>
  );
}