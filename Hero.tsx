import React, { useState, useEffect, useRef } from 'react';
import { Play, Sparkles, Eye, Flame, Video, TrendingUp, Target } from 'lucide-react';
import { motion, useInView } from 'motion/react';

interface HeroProps {
  onPlayShowreel: () => void;
  onOpenAddVideo: () => void;
  onScrollToPortfolio: () => void;
}

interface StatConfig {
  label: string;
  targetValue: number;
  prefix?: string;
  suffix: string;
  decimals?: number;
  icon: React.ElementType;
  sub: string;
  glowColor: string;
}

const AnimatedStatCard: React.FC<{ stat: StatConfig; index: number }> = ({ stat, index }) => {
  const [count, setCount] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: '-50px' });
  const Icon = stat.icon;

  useEffect(() => {
    if (!isInView) return;

    let startTime: number | null = null;
    const duration = 1800; // 1.8 seconds count up

    const animateCount = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // Ease-out cubic formula
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const currentVal = easeOut * stat.targetValue;
      setCount(currentVal);

      if (progress < 1) {
        requestAnimationFrame(animateCount);
      }
    };

    const frameId = requestAnimationFrame(animateCount);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, stat.targetValue]);

  const formattedValue = `${stat.prefix || ''}${count.toFixed(stat.decimals || 0)}${stat.suffix}`;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.5, delay: index * 0.12, ease: [0.215, 0.61, 0.355, 1] }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="relative bg-zinc-900/60 border border-zinc-800/80 p-6 flex flex-col justify-between group overflow-hidden shadow-xl"
    >
      {/* Background Animated Gradient Glow on Hover */}
      <div 
        className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-gradient-to-br ${stat.glowColor}`} 
      />

      {/* Top Animated Shimmer Border Sweep */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-blue-400 to-transparent opacity-0 group-hover:opacity-100"
        initial={{ x: '-100%' }}
        whileHover={{ x: '100%' }}
        transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
      />

      <div className="flex items-center justify-between mb-4 relative z-10">
        <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-400 group-hover:text-zinc-200 transition-colors">
          {stat.label}
        </span>
        <div className="p-2 bg-zinc-950/80 border border-zinc-800/80 rounded group-hover:border-blue-500/50 group-hover:bg-blue-950/30 transition-all duration-300">
          <Icon className="w-4 h-4 text-blue-400 group-hover:text-blue-300 group-hover:scale-110 transition-transform duration-300" />
        </div>
      </div>

      <div className="relative z-10">
        <div className="text-3xl sm:text-4xl font-black text-zinc-100 tracking-tight font-mono group-hover:text-white transition-colors flex items-baseline gap-1">
          {formattedValue}
        </div>
        <div className="text-[11px] text-zinc-500 group-hover:text-zinc-400 mt-1.5 uppercase tracking-wider font-mono transition-colors">
          {stat.sub}
        </div>
      </div>
    </motion.div>
  );
};

export const Hero: React.FC<HeroProps> = ({ onPlayShowreel, onOpenAddVideo, onScrollToPortfolio }) => {
  const stats: StatConfig[] = [
    { 
      label: 'CAMPAIGN VIEWS', 
      targetValue: 15, 
      suffix: 'M+', 
      decimals: 0,
      icon: Eye, 
      sub: 'Across Video Ads & Reels',
      glowColor: 'from-blue-500/10 via-transparent to-transparent'
    },
    { 
      label: 'AVERAGE ROAS', 
      targetValue: 3.8, 
      suffix: 'x', 
      decimals: 1,
      icon: TrendingUp, 
      sub: 'Direct Response Ads',
      glowColor: 'from-emerald-500/10 via-transparent to-transparent'
    },
    { 
      label: 'RETENTION BOOST', 
      targetValue: 48, 
      prefix: '+', 
      suffix: '%', 
      decimals: 0,
      icon: Flame, 
      sub: 'Viewer Engagement',
      glowColor: 'from-amber-500/10 via-transparent to-transparent'
    },
    { 
      label: 'CLIENT RATING', 
      targetValue: 4.9, 
      suffix: '/5', 
      decimals: 1,
      icon: Target, 
      sub: 'Over 40 Client Reviews',
      glowColor: 'from-indigo-500/10 via-transparent to-transparent'
    },
  ];

  return (
    <section id="hero" className="relative overflow-hidden bg-[#0A0A0A] pt-16 pb-24 border-b border-zinc-900">
      
      {/* Subtle ambient gradient overlay */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] bg-gradient-to-b from-blue-900/10 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top pill badge */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-zinc-900/90 border border-zinc-800 text-xs font-mono tracking-wider text-zinc-300 uppercase">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>ACCEPTING CLIENTS</span>
            <span className="text-zinc-700">|</span>
            <span className="text-zinc-300 font-bold flex items-center gap-1.5">
              VIDEO EDITOR & CREATIVE SPECIALIST
            </span>
          </div>
        </div>

        {/* Main Heading */}
        <div className="text-center max-w-5xl mx-auto space-y-6">
          <h1 className="text-4xl sm:text-6xl lg:text-8xl font-black tracking-tight text-zinc-100 uppercase leading-[0.95]">
            HIGH-ENGAGEMENT <br className="hidden sm:inline" />
            <span className="text-zinc-400 italic">VIDEO EDITING & CREATIVES</span>
          </h1>

          <p className="text-base sm:text-lg text-zinc-400 font-normal max-w-2xl mx-auto leading-relaxed">
            I&apos;m <strong className="text-zinc-100 font-bold uppercase tracking-wider">Rafiaad Ahmed Rohaan</strong> — video editor specializing in sales engagement content, high-converting video ads, UGC reels, and dynamic visual storytelling.
          </p>

          {/* Software & Specialization Badge Bar */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            <span className="text-xs uppercase font-mono tracking-widest text-zinc-500 mr-2">EXPERTISE:</span>
            {[
              'Video Ads',
              'UGC Creatives',
              'Sales VSLs',
              'Reels & Shorts',
              'DaVinci Resolve',
              'After Effects',
              'Photoshop'
            ].map((tool) => (
              <span
                key={tool}
                className="px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-zinc-300 bg-zinc-900/80 border border-zinc-800"
              >
                {tool}
              </span>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
            <button
              onClick={onPlayShowreel}
              className="w-full sm:w-auto px-8 py-4 bg-zinc-100 hover:bg-zinc-300 text-black font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-3 transition-all duration-200 shadow-xl group"
            >
              <Play className="w-4 h-4 text-black fill-black" />
              <span>Watch Showreel</span>
            </button>

            <button
              onClick={onScrollToPortfolio}
              className="w-full sm:w-auto px-7 py-4 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all duration-200"
            >
              <Video className="w-4 h-4 text-zinc-300" />
              <span>Explore Video Portfolio</span>
            </button>

            <button
              onClick={onOpenAddVideo}
              className="w-full sm:w-auto px-6 py-4 bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-zinc-200 font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all duration-200"
              title="Test adding your own video link to see it in action"
            >
              <Sparkles className="w-4 h-4 text-zinc-400" />
              <span>Add Live Video Link</span>
            </button>
          </div>

        </div>

        {/* Animated Stats Bar */}
        <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {stats.map((stat, idx) => (
            <AnimatedStatCard key={stat.label} stat={stat} index={idx} />
          ))}
        </div>

      </div>
    </section>
  );
};


