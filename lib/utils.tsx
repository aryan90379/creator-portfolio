// lib/utils.ts
import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// lib/motion.ts
// The exact easing curve used by Apple/Linear for fluid, non-mechanical motion.
export const APPLE_EASE = [0.16, 1, 0.3, 1];
export const SMOOTH_EASE = [0.25, 0.1, 0.25, 1];

export const MASK_VARIANTS = {
  hidden: { opacity: 0, y: 20, filter: 'blur(10px)' },
  visible: { 
    opacity: 1, 
    y: 0, 
    filter: 'blur(0px)',
    transition: { duration: 0.8, ease: APPLE_EASE } 
  }
};