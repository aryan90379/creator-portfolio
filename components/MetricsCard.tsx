'use client';
import { motion } from 'framer-motion';
import { BentoCard } from './BentoGrid';

export function MetricsCard({ title, value, subtitle, delay = 0 }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
    >
      <BentoCard>
        <p className="text-gray-400 text-sm font-medium">{title}</p>
        <h3 className="text-4xl md:text-5xl font-bold tracking-tighter text-white mt-2 mb-1">
          {value}
        </h3>
        <p className="text-gray-500 text-xs">{subtitle}</p>
      </BentoCard>
    </motion.div>
  );
}