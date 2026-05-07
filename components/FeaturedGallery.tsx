'use client';

import { Play, Heart, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

export function FeaturedGallery({ posts }: { posts: any[] }) {
  if (!posts || posts.length === 0) return null;

  return (
    <div className="w-full mt-32 mb-20 relative z-20">
      <div className="max-w-6xl mx-auto px-6 mb-10 flex items-end justify-between">
        <div>
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white to-white/40 mb-2">
            Featured Content
          </h2>
          <p className="text-gray-400 font-medium text-lg">High-converting viral media.</p>
        </div>
      </div>

      {/* Horizontal Scroll Container */}
      <div className="flex overflow-x-auto pb-16 pt-4 px-6 md:px-12 gap-6 snap-x snap-mandatory scrollbar-hide" style={{ scrollbarWidth: 'none' }}>
        {posts.map((post, i) => (
          <motion.a 
            href={post.postUrl}
            target="_blank"
            rel="noopener noreferrer"
            key={post.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.7, ease: [0.25, 1, 0.5, 1] }}
            // 🔥 The Card Container: Fixed height, overflow hidden.
            className="group relative flex-none w-[320px] h-[480px] rounded-[2rem] bg-[#0A0A0A] border border-white/5 p-2 overflow-hidden snap-center cursor-pointer hover:bg-[#111] hover:border-white/10 hover:shadow-[0_0_40px_rgba(34,211,238,0.05)] transition-all duration-500"
          >
            {/* 🔥 Glassy Bottom Blur (Mimics the CSS mask, hides the sharp image edge initially) */}
            <div 
              className="absolute bottom-2 left-2 right-2 h-[35%] z-10 backdrop-blur-xl rounded-b-[1.5rem] transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:translate-y-[150%]"
              style={{ 
                WebkitMaskImage: 'linear-gradient(transparent, black 80%)',
                maskImage: 'linear-gradient(transparent, black 80%)'
              }}
            />

            {/* Video Indicator Badge */}
            {post.type === 'Video' && (
              <div className="absolute top-6 right-6 w-10 h-10 bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center border border-white/10 z-20 group-hover:scale-110 group-hover:bg-cyan-500/20 transition-all duration-500">
                <Play size={16} className="text-white ml-1 group-hover:text-cyan-400 transition-colors" />
              </div>
            )}

            {/* 🔥 The Image Engine: Shrinks from 2/3 to 1/1 on hover, automatically pulling the text up! */}
            <img 
              src={post.cdnUrl || '/default-post.jpg'} 
              alt="Content thumbnail" 
              className="w-full aspect-[2/3] group-hover:aspect-square object-cover object-[50%_5%] group-hover:object-[50%_15%] rounded-[1.5rem] transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] z-0 relative bg-white/5"
            />

            {/* 🔥 Content Section: Hidden out of bounds initially, slides up gracefully */}
            <div className="px-4 pt-6 pb-2 flex flex-col justify-between flex-1">
               
               <div>
                 <h3 className="text-xl font-bold text-white mb-1 opacity-0 translate-y-6 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] delay-75 line-clamp-1">
                   {post.caption || "Data-backed Performance"}
                 </h3>
                 <p className="text-sm text-gray-500 opacity-0 translate-y-6 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] delay-100">
                   Verified metrics & engagement
                 </p>
               </div>

               {/* Metrics & Action Button */}
               <div className="mt-4 flex items-center justify-between opacity-0 translate-y-6 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] delay-150">
                 
                 <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1.5 text-sm font-bold text-gray-300 group-hover:text-cyan-400 transition-colors duration-500">
                       <Play size={16} /> {post.videoViewCount?.toLocaleString() || "0"}
                    </span>
                    <span className="flex items-center gap-1.5 text-sm font-bold text-gray-300 group-hover:text-pink-400 transition-colors duration-500 delay-75">
                       <Heart size={16} /> {post.likes?.toLocaleString() || "0"}
                    </span>
                 </div>

                 {/* Huly style action pill */}
                 <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black hover:scale-105 transition-all duration-300">
                    <ArrowUpRight size={18} />
                 </div>

               </div>
            </div>
            
          </motion.a>
        ))}
      </div>
    </div>
  );
}