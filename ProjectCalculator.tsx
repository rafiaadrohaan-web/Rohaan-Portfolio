import React, { useState } from 'react';
import { Calculator, Check, ArrowRight, DollarSign, Sparkles, Send, RefreshCw } from 'lucide-react';

interface ProjectCalculatorProps {
  onPreFillContact: (summaryText: string) => void;
}

export const ProjectCalculator: React.FC<ProjectCalculatorProps> = ({ onPreFillContact }) => {
  const [videoType, setVideoType] = useState<'vsl' | 'fb-reels' | 'ugc' | 'personal'>('vsl');
  const [footageLength, setFootageLength] = useState<'under30m' | '30to60m' | '1to2h' | '2hPlus'>('under30m');
  const [turnaround, setTurnaround] = useState<'standard' | 'express' | 'urgent'>('standard');
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['hooks', 'captions', 'soundfx']);

  // Base Prices (in BDT ৳)
  const basePrices = {
    vsl: 4500,
    'fb-reels': 3000,
    ugc: 3500,
    personal: 3000
  };

  const footageMultiplier = {
    under30m: 1.0,
    '30to60m': 1.2,
    '1to2h': 1.35,
    '2hPlus': 1.5
  };

  const turnaroundMultiplier = {
    standard: 1.0,
    express: 1.2,
    urgent: 1.35
  };

  const addonPrices: Record<string, { label: string; price: number }> = {
    hooks: { label: '3-5 Second Opening Hook Variations (A/B Test)', price: 1000 },
    captions: { label: 'Bold Animated FB Captions & Emoji Callouts', price: 500 },
    soundfx: { label: 'Custom Sound FX & Impact SFX Sync', price: 500 },
    color: { label: 'DaVinci Resolve Studio Color Grade', price: 800 },
    motion: { label: 'CTA Offer Popups & Motion Lower Thirds', price: 1000 }
  };

  // Calculation
  const calculatedBase = basePrices[videoType] * footageMultiplier[footageLength] * turnaroundMultiplier[turnaround];
  const addonsTotal = selectedAddons.reduce((sum, key) => sum + (addonPrices[key]?.price || 0), 0);
  const totalEstimate = Math.round(calculatedBase + addonsTotal);

  const toggleAddon = (key: string) => {
    if (selectedAddons.includes(key)) {
      setSelectedAddons(selectedAddons.filter((k) => k !== key));
    } else {
      setSelectedAddons([...selectedAddons, key]);
    }
  };

  const handleBookWithEstimate = () => {
    const summary = `PROJECT ESTIMATE REQUEST:
- Video Type: ${videoType.toUpperCase()}
- Footage Length: ${footageLength}
- Turnaround: ${turnaround}
- Add-ons: ${selectedAddons.map(k => addonPrices[k]?.label).join(', ')}
- Estimated Price: ৳${totalEstimate} BDT`;

    onPreFillContact(summary);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="calculator" className="py-20 bg-[#0A0A0A] border-b border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-zinc-500">
            <Calculator className="w-4 h-4 text-zinc-400" />
            <span>PROJECT CALCULATOR</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-zinc-100 uppercase tracking-tight">
            Calculate Your Edit Quote
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base font-light">
            Select video format, raw length, turnaround speed, and add-ons for an instant estimate.
          </p>
        </div>

        {/* Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 bg-zinc-950 border border-zinc-900 p-6 sm:p-8">
          
          <div className="lg:col-span-2 space-y-6">
            
            {/* Step 1: Video Format */}
            <div>
              <label className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 block mb-3">
                1. FORMAT & GENRE
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono">
                {[
                  { id: 'vsl', label: 'FB Direct VSL', sub: 'Sales Video Letter' },
                  { id: 'fb-reels', label: 'FB Reel & Story', sub: '9:16 Vertical Ad' },
                  { id: 'ugc', label: 'UGC Video Ad', sub: 'Unboxing & Review' },
                  { id: 'personal', label: 'Personal Video', sub: 'Celebrity / Vlog Edit' }
                ].map((type) => (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setVideoType(type.id as any)}
                    className={`p-3.5 border text-left transition-all ${
                      videoType === type.id
                        ? 'bg-zinc-100 text-black border-zinc-100 font-bold'
                        : 'bg-zinc-900/80 border-zinc-800 text-zinc-300 hover:border-zinc-700'
                    }`}
                  >
                    <div className="font-bold text-xs uppercase">{type.label}</div>
                    <div className="text-[10px] text-zinc-500 mt-1 uppercase">{type.sub}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Footage Length */}
            <div>
              <label className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 block mb-3">
                2. RAW FOOTAGE DURATION
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono">
                {[
                  { id: 'under30m', label: '< 30 MINS' },
                  { id: '30to60m', label: '30 - 60 MINS' },
                  { id: '1to2h', label: '1 - 2 HOURS' },
                  { id: '2hPlus', label: '2+ HOURS' }
                ].map((len) => (
                  <button
                    key={len.id}
                    type="button"
                    onClick={() => setFootageLength(len.id as any)}
                    className={`py-2.5 px-3 border text-center text-xs transition-all ${
                      footageLength === len.id
                        ? 'bg-zinc-100 text-black font-bold border-zinc-100'
                        : 'bg-zinc-900/80 border-zinc-800 text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    {len.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Turnaround Speed */}
            <div>
              <label className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 block mb-3">
                3. TURNAROUND SPEED
              </label>
              <div className="grid grid-cols-3 gap-3 font-mono">
                {[
                  { id: 'standard', label: 'Standard (3-4 Days)', extra: 'Base Pace' },
                  { id: 'express', label: 'Express (48h)', extra: '+25%' },
                  { id: 'urgent', label: 'Rush (24h)', extra: '+50%' }
                ].map((speed) => (
                  <button
                    key={speed.id}
                    type="button"
                    onClick={() => setTurnaround(speed.id as any)}
                    className={`p-3 border text-left transition-all ${
                      turnaround === speed.id
                        ? 'bg-zinc-100 text-black font-bold border-zinc-100'
                        : 'bg-zinc-900/80 border-zinc-800 text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    <div className="font-bold text-xs uppercase">{speed.label}</div>
                    <div className="text-[10px] text-zinc-500 mt-0.5">{speed.extra}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 4: Add-ons */}
            <div>
              <label className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 block mb-3">
                4. RECOMMENDED ADD-ONS
              </label>
              <div className="space-y-2 font-mono">
                {Object.entries(addonPrices).map(([key, item]) => {
                  const selected = selectedAddons.includes(key);
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => toggleAddon(key)}
                      className={`w-full p-3 border flex items-center justify-between text-xs transition-all ${
                        selected
                          ? 'bg-zinc-900 border-zinc-700 text-zinc-100'
                          : 'bg-zinc-900/40 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <div className={`w-4 h-4 flex items-center justify-center border ${
                          selected ? 'bg-zinc-100 border-zinc-100 text-black' : 'border-zinc-700'
                        }`}>
                          {selected && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                        <span className="uppercase text-[11px]">{item.label}</span>
                      </div>
                      <span className="font-bold text-zinc-200">+৳{item.price}</span>
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Right Summary Box */}
          <div className="bg-zinc-900/60 border border-zinc-800 p-6 flex flex-col justify-between font-mono">
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
                <span className="text-[11px] font-bold text-zinc-500 uppercase tracking-widest">ESTIMATED PRICE</span>
                <span className="px-2 py-0.5 bg-zinc-800 text-zinc-300 text-[10px]">
                  FIXED RATE (BDT)
                </span>
              </div>

              <div className="text-center py-2">
                <div className="text-4xl sm:text-5xl font-black text-zinc-100 tracking-tight">
                  ৳{totalEstimate.toLocaleString()}
                </div>
                <p className="text-[10px] text-zinc-500 mt-2 uppercase tracking-wider">
                  Range: ৳{Math.round(totalEstimate * 0.9).toLocaleString()} - ৳{Math.round(totalEstimate * 1.1).toLocaleString()} BDT
                </p>
              </div>

              {/* Estimate Breakdown */}
              <div className="space-y-2 text-xs text-zinc-300 bg-zinc-950 p-4 border border-zinc-800">
                <div className="flex justify-between">
                  <span className="text-zinc-500 uppercase">Base ({videoType}):</span>
                  <span>৳{basePrices[videoType].toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500 uppercase">Length ({footageLength}):</span>
                  <span>x{footageMultiplier[footageLength]}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500 uppercase">Turnaround ({turnaround}):</span>
                  <span>x{turnaroundMultiplier[turnaround]}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500 uppercase">Add-ons ({selectedAddons.length}):</span>
                  <span>+৳{addonsTotal.toLocaleString()}</span>
                </div>
              </div>

            </div>

            <div className="pt-6 space-y-3">
              <button
                onClick={handleBookWithEstimate}
                className="w-full py-4 bg-zinc-100 hover:bg-zinc-300 text-black font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg transition-all"
              >
                <Send className="w-4 h-4" />
                <span>Lock Estimate & Send</span>
              </button>
              <p className="text-[10px] text-zinc-500 text-center uppercase tracking-wider">
                Pre-fills contact inquiry automatically
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
