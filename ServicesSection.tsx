import React from 'react';
import { SERVICES } from '../data/initialVideos';
import { Video, Smartphone, Layers, Sparkles, CheckCircle2, Clock, ArrowRight } from 'lucide-react';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Video': return <Video className="w-5 h-5 text-zinc-300" />;
      case 'Smartphone': return <Smartphone className="w-5 h-5 text-zinc-300" />;
      case 'Layers': return <Layers className="w-5 h-5 text-zinc-300" />;
      default: return <Sparkles className="w-5 h-5 text-zinc-300" />;
    }
  };

  return (
    <section id="services" className="py-20 bg-[#0A0A0A] border-b border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-zinc-500">
            <span>PRODUCTION PACKAGES</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-zinc-100 uppercase tracking-tight">
            Video Editing Services
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base font-light">
            Tailored solutions for independent YouTube creators, podcasts, esports, and digital media brands.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((serv) => (
            <div
              key={serv.id}
              className={`relative bg-zinc-950 border p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
                serv.popular
                  ? 'border-zinc-700 shadow-2xl'
                  : 'border-zinc-900 hover:border-zinc-800'
              }`}
            >
              {serv.popular && (
                <div className="absolute -top-3 right-6 px-3 py-1 bg-zinc-100 text-black text-[10px] font-mono font-bold uppercase tracking-widest shadow-md">
                  MOST POPULAR
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3 bg-zinc-900 border border-zinc-800">
                    {getIcon(serv.icon)}
                  </div>

                  <div className="text-right font-mono">
                    <span className="text-[10px] uppercase tracking-wider text-zinc-500 block">STARTING AT</span>
                    <span className="text-2xl font-black text-zinc-100">{serv.startingPrice}</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-zinc-100 uppercase tracking-wide mb-2 font-mono">{serv.title}</h3>
                <p className="text-zinc-400 text-xs sm:text-sm mb-6 leading-relaxed font-light">{serv.description}</p>

                {/* Deliverables List */}
                <div className="space-y-2.5 mb-8">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">INCLUDES:</div>
                  {serv.deliverables.map((item) => (
                    <div key={item} className="flex items-start gap-2.5 text-xs text-zinc-300 font-light">
                      <CheckCircle2 className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Footer */}
              <div className="pt-6 border-t border-zinc-900 flex items-center justify-between gap-4">
                <div className="flex items-center gap-1.5 text-xs font-mono text-zinc-400">
                  <Clock className="w-3.5 h-3.5 text-zinc-500" />
                  <span>TURNAROUND: <strong className="text-zinc-200">{serv.turnaround}</strong></span>
                </div>

                <button
                  onClick={() => {
                    onSelectService(serv.title);
                    document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-5 py-2.5 bg-zinc-100 hover:bg-zinc-300 text-black text-xs font-bold uppercase tracking-widest flex items-center gap-1.5 transition-colors"
                >
                  <span>Select & Estimate</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
