import React from 'react';
import { TESTIMONIALS } from '../data/initialVideos';
import { Star, Youtube, Quote, Eye, Award } from 'lucide-react';

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 bg-[#0A0A0A] border-b border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-zinc-500">
            <Award className="w-4 h-4 text-zinc-400" />
            <span>CLIENT TESTIMONIALS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-zinc-100 uppercase tracking-tight">
            Trusted by Top Creators
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base font-light">
            Feedback from YouTubers, streamers, and agency founders working with Rafiaad Ahmed Rohaan.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="bg-zinc-950 border border-zinc-900 p-6 sm:p-8 flex flex-col justify-between hover:border-zinc-800 transition-all duration-300 relative group"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-zinc-900 group-hover:text-zinc-800 transition-colors pointer-events-none" />

              <div>
                {/* Rating Stars */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-zinc-100 text-zinc-100" />
                  ))}
                </div>

                <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed mb-6 font-light italic">
                  &ldquo;{t.comment}&rdquo;
                </p>
              </div>

              {/* Creator Info */}
              <div className="pt-4 border-t border-zinc-900 space-y-3 font-mono">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-zinc-900 border border-zinc-800 text-zinc-300 font-bold flex items-center justify-center text-xs uppercase font-mono">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-zinc-100 text-xs uppercase">{t.name}</h4>
                    <p className="text-[10px] text-zinc-500 flex items-center gap-1 uppercase">
                      <Youtube className="w-3 h-3 text-zinc-400" />
                      <span>{t.channelName}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[10px] text-zinc-400 bg-zinc-900 p-2.5 border border-zinc-800 uppercase">
                  <span>{t.subscribers}</span>
                  <span className="font-bold text-zinc-200 flex items-center gap-1">
                    <Eye className="w-3 h-3 text-zinc-400" /> {t.totalViewsGenerated}
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
