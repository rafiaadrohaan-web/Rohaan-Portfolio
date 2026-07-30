import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Clock, Film } from 'lucide-react';

interface TimelineSection {
  id: string;
  shortCode: string;
  label: string;
  color: string;
}

const TIMELINE_SECTIONS: TimelineSection[] = [
  { id: 'hero', shortCode: '01 HERO', label: 'Intro', color: 'bg-indigo-900/90 text-indigo-200 border-indigo-700' },
  { id: 'portfolio', shortCode: '02 WORK', label: 'Portfolio', color: 'bg-sky-900/90 text-sky-200 border-sky-700' },
  { id: 'before-after', shortCode: '03 GRADE', label: 'Color & FX', color: 'bg-amber-900/90 text-amber-200 border-amber-700' },
  { id: 'skills', shortCode: '04 STACK', label: 'Software', color: 'bg-purple-900/90 text-purple-200 border-purple-700' },
  { id: 'services', shortCode: '05 RATES', label: 'Services', color: 'bg-emerald-900/90 text-emerald-200 border-emerald-700' },
  { id: 'calculator', shortCode: '06 QUOTE', label: 'Estimator', color: 'bg-blue-900/90 text-blue-200 border-blue-700' },
  { id: 'testimonials', shortCode: '07 REVIEWS', label: 'Reviews', color: 'bg-yellow-900/90 text-yellow-200 border-yellow-700' },
  { id: 'contact', shortCode: '08 BOOK', label: 'Contact', color: 'bg-red-900/90 text-red-200 border-red-700' }
];

export const DavinciTimelineBar: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0); // 0 to 1
  const [activeSection, setActiveSection] = useState('hero');
  const [isPlaying, setIsPlaying] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const timelineRef = useRef<HTMLDivElement>(null);
  const playIntervalRef = useRef<any>(null);

  // Sync with scroll position
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight <= 0) return;
      const current = window.scrollY;
      const progress = Math.min(Math.max(current / totalHeight, 0), 1);
      setScrollProgress(progress);

      const sectionElements = TIMELINE_SECTIONS.map(s => document.getElementById(s.id));
      for (let i = sectionElements.length - 1; i >= 0; i--) {
        const el = sectionElements[i];
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.45) {
            setActiveSection(TIMELINE_SECTIONS[i].id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Auto-play scroll effect
  useEffect(() => {
    if (isPlaying) {
      playIntervalRef.current = setInterval(() => {
        window.scrollBy({ top: 5, behavior: 'smooth' });
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (window.scrollY >= totalHeight - 10) {
          setIsPlaying(false);
        }
      }, 25);
    } else if (playIntervalRef.current) {
      clearInterval(playIntervalRef.current);
    }
    return () => {
      if (playIntervalRef.current) clearInterval(playIntervalRef.current);
    };
  }, [isPlaying]);

  // Handle Scrubbing
  const handleScrub = (clientX: number) => {
    if (!timelineRef.current) return;
    const rect = timelineRef.current.getBoundingClientRect();
    const offsetX = clientX - rect.left;
    const width = rect.width;
    const progress = Math.min(Math.max(offsetX / width, 0), 1);

    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({
      top: progress * totalHeight,
      behavior: isDragging ? 'auto' : 'smooth'
    });
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    handleScrub(e.clientX);
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) handleScrub(e.clientX);
    };
    const handleMouseUp = () => {
      if (isDragging) setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  // Format timecode
  const totalSeconds = Math.round(scrollProgress * 240); // 4 min duration
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  const frames = Math.floor((scrollProgress * 100) % 24);
  const formattedTimecode = `00:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}:${frames.toString().padStart(2, '0')}`;

  const currentSec = TIMELINE_SECTIONS.find(s => s.id === activeSection) || TIMELINE_SECTIONS[0];

  return (
    <aside aria-label="DaVinci Timeline Scroll Bar" className="fixed bottom-0 left-0 right-0 z-40 bg-[#0c0c0d]/95 backdrop-blur-md border-t border-zinc-800/80 shadow-2xl font-mono select-none">
      
      {/* Sleek Mini Status Bar */}
      <div className="max-w-7xl mx-auto px-3 py-1 flex items-center justify-between text-[10px] text-zinc-400">
        
        {/* Left: DaVinci Brand Tag */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 text-zinc-200 font-bold uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            <Film className="w-3 h-3 text-red-500" />
            <span className="text-zinc-300 hidden sm:inline">DAVINCI RESOLVE TIMELINE</span>
          </div>
          <span className="text-zinc-600 hidden sm:inline">|</span>
          <span className="text-zinc-400 text-[9px] uppercase">{currentSec.shortCode}</span>
        </div>

        {/* Center / Right: Timecode & Play Control */}
        <div className="flex items-center gap-3">
          
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1 px-2 py-0.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 text-[10px] uppercase font-bold transition-colors"
          >
            {isPlaying ? <Pause className="w-3 h-3 text-red-400" /> : <Play className="w-3 h-3 text-emerald-400" />}
            <span className="hidden sm:inline">{isPlaying ? 'PAUSE' : 'PLAY'}</span>
          </button>

          {/* Timecode Box */}
          <div className="bg-black text-red-500 border border-red-950 font-mono font-black text-xs px-2.5 py-0.5 tracking-widest flex items-center gap-1.5 shadow-inner">
            <Clock className="w-3 h-3 text-red-600 shrink-0" />
            <span>{formattedTimecode}</span>
          </div>

        </div>

      </div>

      {/* Ultra-Slim Interactive Timeline Bar */}
      <div 
        ref={timelineRef}
        onMouseDown={handleMouseDown}
        className="relative h-6 bg-black border-t border-zinc-900 cursor-pointer overflow-hidden group flex items-center px-1"
      >
        {/* Track Clips Grid */}
        <div className="w-full h-4 flex items-center gap-1 relative z-10">
          {TIMELINE_SECTIONS.map((sec) => {
            const isActive = activeSection === sec.id;
            return (
              <button
                key={sec.id}
                onClick={(e) => {
                  e.stopPropagation();
                  document.getElementById(sec.id)?.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`h-full flex-1 border text-[8px] font-bold uppercase transition-all flex items-center justify-between px-1.5 truncate ${
                  isActive 
                    ? 'bg-zinc-100 text-black border-white shadow-md' 
                    : `${sec.color} opacity-70 hover:opacity-100`
                }`}
                title={`Jump to ${sec.label}`}
              >
                <span className="truncate">{sec.shortCode}</span>
                {isActive && <span className="w-1 h-1 bg-red-600 rounded-full shrink-0 ml-1" />}
              </button>
            );
          })}
        </div>

        {/* Dynamic Red Playhead Scrubber */}
        <div 
          className="absolute top-0 bottom-0 z-30 pointer-events-none transition-all duration-75 flex flex-col items-center"
          style={{ left: `${scrollProgress * 100}%` }}
        >
          {/* Small red needle header */}
          <div className="w-2.5 h-1.5 bg-red-600 -mt-0.5 shadow-sm" />
          {/* Red scrubber line */}
          <div className="w-0.5 h-full bg-red-500 shadow-[0_0_6px_rgba(239,68,68,0.9)]" />
        </div>

      </div>

    </aside>
  );
};
