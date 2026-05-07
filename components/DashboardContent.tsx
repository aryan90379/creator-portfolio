'use client';

import { usePortfolioStore } from '@/store/usePortfolioStore';
import { SpotlightCard } from '@/components/SpotlightCard';
import { BentoGrid } from '@/components/BentoGrid';
import { FeaturedGallery } from '@/components/FeaturedGallery';
import { Mail, ArrowUpRight, Activity, Users, Eye, Zap, Target, TrendingUp } from 'lucide-react';

export function DashboardContent() {
  const { data } = usePortfolioStore();
  
  // Safety check while Zustand hydrates
  if (!data) return null;

  const { creator, portfolio, metrics, aiOverview, commercials, topPosts } = data;

  return (
    <div className="relative z-10 bg-[#050505]/80 backdrop-blur-3xl border-t border-white/10 rounded-t-[3rem] pb-32 pt-20 mt-[-100px] shadow-[0_-30px_60px_rgba(0,0,0,0.6)]">
      <div className="max-w-6xl mx-auto px-6 space-y-16">
        
        {/* 🔥 THE BILLION-DOLLAR BENTO GRID 🔥 */}
        <BentoGrid>
          
          {/* 1. Audience Size */}
          <SpotlightCard>
            <div className="flex justify-between items-start mb-4">
              <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">Total Audience</p>
              <Users size={16} className="text-blue-400" />
            </div>
            <h3 className="text-5xl md:text-6xl font-black tracking-tighter text-white mt-auto">
              {creator?.followers?.toLocaleString() || "0"}
            </h3>
            <p className="text-gray-500 text-xs mt-2 font-medium">Verified Active Followers</p>
          </SpotlightCard>

          {/* 2. Engagement Rate */}
          <SpotlightCard>
            <div className="flex justify-between items-start mb-4">
              <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">Engagement Rate</p>
              <div className="px-2 py-1 bg-emerald-500/10 text-emerald-400 text-[10px] rounded-full border border-emerald-500/20 font-bold">
                {metrics?.avgER > 5 ? 'TOP 5%' : 'ACTIVE'}
              </div>
            </div>
            <h3 className="text-5xl md:text-6xl font-black tracking-tighter text-white mt-auto">
              {metrics?.avgER || 0}%
            </h3>
            <p className="text-gray-500 text-xs mt-2 font-medium">Real Organic Engagement</p>
          </SpotlightCard>

          {/* 3. InfNova Score (Proprietary Metric) */}
          <SpotlightCard className="border-purple-500/30 bg-purple-900/10">
            <div className="flex justify-between items-start mb-4">
              <p className="text-purple-400 text-xs font-bold uppercase tracking-widest">InfNova Score™</p>
              <Zap size={16} className="text-purple-400 animate-pulse" />
            </div>
            <h3 className="text-5xl md:text-6xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-purple-400 to-blue-400 mt-auto">
              {metrics?.infNovaScore || 0}
            </h3>
            <p className="text-purple-300/60 text-xs mt-2 font-medium">AI Profile Quality Rating</p>
          </SpotlightCard>

          {/* 4. Secondary Metrics Row (3 Columns) */}
          <SpotlightCard>
            <div className="flex items-center gap-2 mb-2 text-gray-400">
              <Eye size={14} /> <span className="text-xs font-bold uppercase tracking-widest">Total Views</span>
            </div>
            <h4 className="text-3xl font-bold text-white">{metrics?.totalViews?.toLocaleString() || 0}</h4>
          </SpotlightCard>

          <SpotlightCard>
            <div className="flex items-center gap-2 mb-2 text-gray-400">
              <Target size={14} /> <span className="text-xs font-bold uppercase tracking-widest">Avg Views</span>
            </div>
            <h4 className="text-3xl font-bold text-white">{metrics?.avgViews?.toLocaleString() || 0}</h4>
          </SpotlightCard>

          <SpotlightCard>
            <div className="flex items-center gap-2 mb-2 text-gray-400">
              <TrendingUp size={14} /> <span className="text-xs font-bold uppercase tracking-widest">Total Interactions</span>
            </div>
            <h4 className="text-3xl font-bold text-white">{metrics?.totalEng?.toLocaleString() || 0}</h4>
          </SpotlightCard>

          {/* 5. AI Overview (Spans 2 columns) */}
          {portfolio?.toggles?.showAIOverview && aiOverview && (
            <SpotlightCard colSpan={2}>
              <h3 className="text-sm uppercase tracking-widest font-bold mb-4 flex items-center gap-2 text-gray-400">
                ✨ AI Creator Intelligence
              </h3>
              <p className="text-gray-300 leading-relaxed text-lg font-medium">
                {aiOverview}
              </p>
            </SpotlightCard>
          )}

          {/* 6. Pricing (If enabled, spans 1 column) */}
          {portfolio?.toggles?.showPricing && commercials?.estimated ? (
             <SpotlightCard className="bg-gradient-to-br from-emerald-900/20 to-transparent border-emerald-500/20">
              <p className="text-emerald-400 text-xs font-bold uppercase tracking-widest mb-4">Media Kit Rate</p>
              <h3 className="text-4xl md:text-5xl font-black tracking-tighter text-emerald-400 mt-auto drop-shadow-[0_0_15px_rgba(52,211,113,0.3)]">
                ₹{commercials.estimated.toLocaleString()}
              </h3>
              <p className="text-emerald-500/60 text-xs mt-2 font-medium">Estimated Base Rate</p>
            </SpotlightCard>
          ) : null}

          {/* 7. Connect CTA (Spans across all 3 columns at the bottom) */}
          <SpotlightCard colSpan={3} className="!bg-purple-900/20 !border-purple-500/30 mt-4 relative overflow-hidden group">
            {/* Ambient hover glow inside the card */}
            <div className="absolute right-0 top-0 w-96 h-96 bg-purple-600/20 blur-[100px] rounded-full pointer-events-none group-hover:bg-purple-500/40 transition duration-700" />
            
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between p-4">
              <div>
                <h3 className="text-3xl md:text-4xl font-black tracking-tight mb-2 text-white">Ready to collaborate?</h3>
                <p className="text-purple-200/80 text-lg font-medium">Book a campaign based on actual data.</p>
              </div>
              <a 
                href={`mailto:${portfolio?.contactEmail || 'contact@example.com'}`}
                className="mt-6 md:mt-0 px-8 py-4 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform flex items-center gap-2 shadow-[0_0_40px_rgba(255,255,255,0.15)]"
              >
                <Mail size={18} />
                Pitch Campaign <ArrowUpRight size={18} />
              </a>
            </div>
          </SpotlightCard>

        </BentoGrid>
      </div>

      {/* 🔥 THE FEATURED CONTENT GALLERY 🔥 */}
      {portfolio?.toggles?.showTopPosts && topPosts && topPosts.length > 0 && (
        <FeaturedGallery posts={topPosts} />
      )}

    </div>
  );
}