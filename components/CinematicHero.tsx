'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { FaInstagram, FaYoutube, FaLinkedin } from 'react-icons/fa';
import { ArrowDownRight } from 'lucide-react';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import MagicRings from './MagicRings';

export function CinematicHero() {
  const { data } = usePortfolioStore();
  const creator = data?.creator || {};
  const portfolio = data?.portfolio || {};

  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const yText = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacityText = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scaleImage = useTransform(scrollYProgress, [0, 1], [1, 1.05]);

  return (
    <section 
      ref={containerRef} 
      // Swapped to min-h and added massive bottom padding to protect against the dashboard overlap
      className="relative min-h-[100dvh] pb-[150px] w-full flex flex-col items-center justify-center overflow-hidden bg-[#050505]"
    >

        
      <motion.div 
        style={{ y: yText, opacity: opacityText }}
        className="flex flex-col items-center z-20 px-4 w-full max-w-5xl pt-16"
      >
        
        {/* SMALLER GLOWING PROFILE PICTURE CONTAINER */}
        <motion.div 
          style={{ scale: scaleImage }}
          className="relative flex items-center justify-center mb-8 group"
        >
          {/* Shrunk the Rings Container and adjusted mask */}
          <div 
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] pointer-events-none -z-20 flex items-center justify-center"
            style={{
              maskImage: 'radial-gradient(circle, black 40%, transparent 65%)',
              WebkitMaskImage: 'radial-gradient(circle, black 40%, transparent 65%)'
            }}
          >
            <MagicRings
              color="#F472B6" 
              colorTwo="#22D3EE" 
              ringCount={5}
              speed={1.2}
              attenuation={18} 
              lineThickness={2.5}
              baseRadius={0.18} // Tuned for the smaller 500px container
              radiusStep={0.07} 
              scaleRate={0.1}
              opacity={1}
              blur={0}
              noiseAmount={0.1}
              rotation={0}
              ringGap={1.5}
              fadeIn={0.7}
              fadeOut={0.5}
              followMouse={true}
              mouseInfluence={0.15}
              hoverScale={1.1}
              parallax={0.05}
              clickBurst={true}
            />
          </div>

          <div className="absolute -inset-3 bg-gradient-to-r from-pink-500/40 via-cyan-500/40 to-blue-600/40 rounded-full blur-[25px] opacity-60 group-hover:opacity-100 transition duration-1000 animate-pulse -z-10" />
          
          {/* Scaled down the actual image */}
          <img 
            src={creator?.profilePic || '/default-avatar.png'} 
            alt={creator?.username || 'Creator'}
            className="relative w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-[3px] border-white/20 shadow-[0_0_40px_rgba(0,0,0,0.8)] z-10 bg-[#111]"
          />
        </motion.div>

        {/* Live Availability Badge */}
        <div className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-500/40 bg-cyan-500/10 backdrop-blur-xl mb-6 shadow-[0_0_30px_rgba(34,211,238,0.15)] z-20">
          <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="text-cyan-400 text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase">
            Available for Collabs
          </span>
        </div>

        {/* Smart Typography */}
        <h1 className="font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-white/95 to-white/30 text-center mb-4 drop-shadow-2xl text-balance relative z-20 pb-2"
            style={{ fontSize: 'clamp(2.5rem, 8vw, 7rem)', lineHeight: '1.05' }}>
          {portfolio?.headline || creator?.name || 'Marketing Agency'}
        </h1>

        <p className="text-base md:text-xl text-gray-300 font-medium tracking-tight text-center max-w-2xl whitespace-pre-wrap px-4 text-balance relative z-20">
          {portfolio?.customBio || creator?.bio || "Building the future of digital influence."}
        </p>

        {/* The Social Pills */}
        <div className="relative z-40 flex flex-wrap items-center justify-center gap-3 mt-8">
          {creator?.socials?.instagram && (
            <SocialPill 
              icon={<FaInstagram size={18} />} 
              label={`@${creator.username || 'instagram'}`} 
              hoverColor="group-hover:text-pink-400" 
              url={`https://instagram.com/${creator.username}`}
            />
          )}
          {creator?.socials?.youtube && (
            <SocialPill 
              icon={<FaYoutube size={18} />} 
              label="YouTube" 
              hoverColor="group-hover:text-red-500" 
              url={`https://youtube.com/@${creator.username}`}
            />
          )}
          {creator?.socials?.linkedin && (
            <SocialPill 
              icon={<FaLinkedin size={18} />} 
              label="LinkedIn" 
              hoverColor="group-hover:text-cyan-400" 
              url="#"
            />
          )}
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        style={{ opacity: opacityText }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-gray-500 z-20 pointer-events-none"
      >
        <span className="text-[9px] font-bold uppercase tracking-[0.3em]">Explore Metrics</span>
        <ArrowDownRight size={18} className="animate-bounce text-cyan-400" />
      </motion.div>
    </section>
  );
}

function SocialPill({ icon, label, hoverColor, url }: any) {
  return (
    <a 
      href={url} 
      target="_blank" 
      rel="noreferrer" 
      className="group relative px-6 py-3 rounded-full bg-white/10 border border-white/20 cursor-pointer overflow-hidden backdrop-blur-2xl transition-all duration-300 hover:bg-white/20 hover:border-white/40 hover:-translate-y-1 shadow-[0_0_20px_rgba(0,0,0,0.3)]"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-pink-500/30 to-cyan-500/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className={`relative flex items-center gap-2 text-white ${hoverColor} transition-colors duration-300`}>
        {icon}
        <span className="text-sm font-bold tracking-wide">{label}</span>
      </div>
    </a>
  );
}