import React, { useState, useRef } from 'react';
import { Sparkles, MoveHorizontal, Zap, Film, Scissors, Volume2 } from 'lucide-react';

export const BeforeAfterSlider: React.FC = () => {
  const [sliderPos, setSliderPos] = useState(50);
  const [activePreset, setActivePreset] = useState<'color' | 'vfx' | 'pacing'>('color');
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const PRESETS = {
    color: {
      title: 'Studio Color Grading & Skin Tone Match',
      beforeLabel: 'FLAT LOG / RAW CAMERA FOOTAGE',
      afterLabel: 'HIGH-CTR FACEBOOK AD GRADE',
      img: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=1400&q=80',
      beforeFilter: 'grayscale(0.7) contrast(0.65) brightness(0.85)',
      afterFilter: 'contrast(1.15) saturate(1.25) brightness(1.05)',
      description: 'Transform flat camera profiles into vivid, eye-catching Facebook feed visuals engineered to stop users scrolling.'
    },
    vfx: {
      title: 'Facebook Motion FX, CTA Badges & Captions',
      beforeLabel: 'RAW TALKING HEAD / NO HOOKS',
      afterLabel: 'CTA BADGES + NATIVE FB CAPTIONS',
      img: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1400&q=80',
      beforeFilter: 'brightness(0.9)',
      afterFilter: 'contrast(1.1) saturate(1.1)',
      description: 'Add pattern-interrupt hooks, animated lower thirds, customer review popups, and bold captions for muted Facebook auto-play.'
    },
    pacing: {
      title: 'Shorts & Facebook Reels 9:16 Re-framing',
      beforeLabel: 'STATIC 16:9 WIDESCREEN FOOTAGE',
      afterLabel: 'DYNAMIC 9:16 VERTICAL + ZOOM CUTS',
      img: 'https://images.unsplash.com/photo-1518173946687-a4c8a383392e?auto=format&fit=crop&w=1400&q=80',
      beforeFilter: 'brightness(0.85)',
      afterFilter: 'contrast(1.2) saturate(1.2)',
      description: 'Convert horizontal widescreen clips into high-converting 9:16 vertical Shorts & Reels with snappy zoom-cuts and face tracking.'
    }
  };

  const current = PRESETS[activePreset];

  const updateSliderPosition = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percentage = (x / rect.width) * 100;
    setSliderPos(Math.round(percentage));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    updateSliderPosition(e.clientX);
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging) {
      updateSliderPosition(e.clientX);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(false);
  };

  const selectPreset = (presetKey: 'color' | 'vfx' | 'pacing') => {
    setActivePreset(presetKey);
    setSliderPos(50);
  };

  return (
    <section id="before-after" className="py-20 bg-[#0A0A0A] border-b border-zinc-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-zinc-500">
            <Sparkles className="w-4 h-4 text-red-500" />
            <span>EDITING TRANSFORMATIONS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-zinc-100 uppercase tracking-tight">
            Raw Footage vs. Master Edit
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base font-light">
            Click or drag the slider anywhere across the video canvas to compare raw footage with polished edits.
          </p>
        </div>

        {/* Preset Selector Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-8 font-mono text-xs uppercase tracking-widest">
          {[
            { id: 'color', label: 'Color Grade' },
            { id: 'vfx', label: 'VFX & Motion' },
            { id: 'pacing', label: 'Shorts Re-frame' }
          ].map((preset) => (
            <button
              key={preset.id}
              onClick={() => selectPreset(preset.id as any)}
              className={`px-5 py-2.5 transition-all ${
                activePreset === preset.id
                  ? 'bg-zinc-100 text-black font-bold border border-zinc-100 shadow-lg scale-105'
                  : 'bg-zinc-900/80 text-zinc-400 hover:text-zinc-100 border border-zinc-800'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>

        {/* Interactive Comparison Canvas */}
        <div className="max-w-4xl mx-auto">
          <div 
            ref={containerRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            className="relative aspect-video w-full overflow-hidden select-none border border-zinc-800 bg-zinc-950 shadow-2xl group cursor-ew-resize touch-none"
          >
            
            {/* Base "After" Image (Master Edit) */}
            <div className="absolute inset-0 w-full h-full overflow-hidden bg-zinc-950">
              
              {/* Special layout for Pacing / Shorts Re-frame preset */}
              {activePreset === 'pacing' ? (
                <div className="relative w-full h-full flex items-center justify-center bg-black">
                  {/* Blurred Background Wings */}
                  <img
                    src={current.img}
                    alt="Background Blur"
                    referrerPolicy="no-referrer"
                    style={{ filter: `${current.afterFilter} blur(16px)` }}
                    className="absolute inset-0 w-full h-full object-cover opacity-40 scale-110"
                  />
                  
                  {/* Centered 9:16 Vertical Crop Container */}
                  <div className="relative aspect-[9/16] h-full max-h-full border-2 border-emerald-500/80 shadow-2xl overflow-hidden z-10 flex flex-col justify-between p-4">
                    <img
                      src={current.img}
                      alt="Vertical Crop"
                      referrerPolicy="no-referrer"
                      style={{ filter: current.afterFilter }}
                      className="absolute inset-0 w-full h-full object-cover scale-125"
                    />
                    
                    {/* Top Reel Badge */}
                    <div className="relative z-10 self-start bg-emerald-600 text-white text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded shadow">
                      9:16 REEL FRAME
                    </div>

                    {/* Animated Kinetic Subtitle Overlay */}
                    <div className="relative z-10 bg-black/80 backdrop-blur border border-zinc-700 p-2 text-center rounded">
                      <span className="text-yellow-400 font-extrabold text-xs uppercase tracking-wider block animate-pulse">
                        &quot;STOP SCROLLING NOW!&quot;
                      </span>
                      <span className="text-[9px] text-zinc-300 font-mono uppercase block mt-0.5">
                        +115% Audience Completion
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                /* Standard Full 16:9 Image for Color & VFX presets */
                <img
                  src={current.img}
                  alt="Master Edit"
                  referrerPolicy="no-referrer"
                  style={{ filter: current.afterFilter }}
                  className="w-full h-full object-cover"
                />
              )}

              {/* After Side Visual Overlays (VFX / Badges) */}
              {activePreset === 'vfx' && (
                <div className="absolute bottom-10 right-6 bg-black/90 border border-emerald-500/80 p-3 rounded shadow-2xl animate-pulse flex items-center gap-2">
                  <Zap className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-mono font-bold text-emerald-300 uppercase">+128% Retention Spike</span>
                </div>
              )}

              {/* After Label Tag */}
              <div className="absolute top-4 right-4 bg-black/90 text-zinc-100 border border-emerald-800/80 text-[10px] font-mono font-bold uppercase tracking-widest px-3 py-1.5 z-10 flex items-center gap-1.5 shadow-lg">
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                <span>{current.afterLabel}</span>
              </div>
            </div>

            {/* Clipped "Before" Image (Raw Footage) */}
            <div
              className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-10"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <img
                src={current.img}
                alt="Raw Footage"
                referrerPolicy="no-referrer"
                style={{ filter: current.beforeFilter }}
                className="w-full h-full object-cover"
              />

              {/* Before Label Tag */}
              <div className="absolute top-4 left-4 bg-black/90 text-zinc-400 border border-zinc-800 text-[10px] font-mono font-bold uppercase tracking-widest px-3 py-1.5 z-10 shadow-lg">
                {current.beforeLabel}
              </div>
            </div>

            {/* Slider Drag Divider Line & Handle */}
            <div
              className="absolute inset-y-0 w-1 bg-white cursor-ew-resize z-20 flex items-center justify-center shadow-[0_0_15px_rgba(255,255,255,0.9)] pointer-events-none"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="w-10 h-10 rounded-full bg-white text-black font-bold flex items-center justify-center shadow-2xl border-2 border-black transform transition-transform group-hover:scale-110">
                <MoveHorizontal className="w-5 h-5 text-black" />
              </div>
            </div>

            {/* Accessibility range slider */}
            <input
              type="range"
              min="0"
              max="100"
              value={sliderPos}
              onChange={(e) => setSliderPos(Number(e.target.value))}
              className="sr-only"
              aria-label="Comparison slider"
            />

          </div>

          <div className="mt-4 p-4 bg-zinc-900/60 border border-zinc-800/80 text-center font-mono text-xs text-zinc-400">
            <span className="font-bold text-zinc-200 uppercase tracking-widest mr-2">{current.title}:</span>
            {current.description}
          </div>

        </div>

      </div>
    </section>
  );
};


