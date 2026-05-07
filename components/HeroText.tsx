'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export function HeroText({ headline, subheadline }: { headline: string, subheadline: string }) {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate headline
      gsap.fromTo('.hero-title', 
        { y: 50, opacity: 0, rotateX: -20 },
        { y: 0, opacity: 1, rotateX: 0, duration: 1, stagger: 0.1, ease: 'power3.out' }
      );
      // Animate subheadline
      gsap.fromTo('.hero-sub',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, delay: 0.4, ease: 'power2.out' }
      );
    }, container);

    return () => ctx.revert(); // Cleanup on unmount
  }, []);

  return (
    <div ref={container} className="perspective-1000">
      <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-4 text-transparent bg-clip-text bg-gradient-to-br from-white to-white/60 hero-title">
        {headline}
      </h1>
      <p className="text-xl text-gray-400 max-w-2xl leading-relaxed font-medium hero-sub">
        {subheadline}
      </p>
    </div>
  );
}