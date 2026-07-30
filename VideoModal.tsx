import React, { useEffect } from 'react';
import { X, Youtube, Eye, Sparkles, ExternalLink, Check, Share2, Layers } from 'lucide-react';
import { VideoItem } from '../types';
import { getYouTubeEmbedUrl } from '../utils/youtube';

interface VideoModalProps {
  video: VideoItem | null;
  onClose: () => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({ video, onClose }) => {
  const [copied, setCopied] = React.useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!video) return null;

  const embedUrl = getYouTubeEmbedUrl(video.youtubeId, true);
  const youtubeWatchUrl = `https://www.youtube.com/watch?v=${video.youtubeId}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(youtubeWatchUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-black/90 backdrop-blur-md animate-in fade-in duration-200">
      
      {/* Click outside backdrop */}
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative w-full max-w-5xl bg-zinc-950 border border-zinc-800 shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col font-mono">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-900 bg-[#0A0A0A]">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest bg-zinc-900 text-zinc-100 border border-zinc-800">
              {video.category}
            </span>
            {video.retentionBoost && (
              <span className="hidden sm:inline-flex px-3 py-1 text-[10px] font-bold uppercase tracking-widest bg-zinc-900 text-zinc-300 border border-zinc-800 items-center gap-1">
                <Sparkles className="w-3 h-3 text-zinc-400" />
                {video.retentionBoost}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyLink}
              className="p-2 text-zinc-400 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 transition-colors text-xs flex items-center gap-1.5 uppercase"
              title="Copy YouTube Link"
            >
              {copied ? <Check className="w-4 h-4 text-zinc-100" /> : <Share2 className="w-4 h-4" />}
              <span className="hidden sm:inline">{copied ? 'Copied' : 'Share'}</span>
            </button>

            <a
              href={youtubeWatchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-zinc-400 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 transition-colors text-xs flex items-center gap-1.5 uppercase"
              title="Open in YouTube"
            >
              <ExternalLink className="w-4 h-4" />
              <span className="hidden sm:inline">YouTube</span>
            </a>

            <button
              onClick={onClose}
              className="p-2 text-zinc-400 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body / Scrollable Content */}
        <div className="overflow-y-auto p-6 space-y-6">
          
          {/* YouTube Responsive iFrame Container */}
          <div className="relative aspect-video w-full overflow-hidden bg-black border border-zinc-900">
            <iframe
              src={embedUrl}
              title={video.title}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>

          {/* Details Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            <div className="lg:col-span-2 space-y-4">
              <h2 className="text-xl sm:text-2xl font-black text-zinc-100 uppercase tracking-tight font-sans">
                {video.title}
              </h2>

              <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed font-sans font-light">
                {video.description}
              </p>

              {video.clientName && (
                <div className="p-4 bg-zinc-900/60 border border-zinc-800 flex items-center justify-between font-mono">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-zinc-900 text-zinc-100 border border-zinc-800 flex items-center justify-center font-bold">
                      <Youtube className="w-4 h-4 text-zinc-400" />
                    </div>
                    <div>
                      <div className="text-[10px] text-zinc-500 uppercase">PAGE / BRAND</div>
                      <div className="text-xs font-bold text-zinc-100 uppercase">{video.clientName}</div>
                    </div>
                  </div>

                  {video.views && video.category !== 'personal' && video.category !== 'gaming' && (
                    <div className="text-right">
                      <div className="text-[10px] text-zinc-500 uppercase">AUDIENCE REACH</div>
                      <div className="text-xs font-bold text-zinc-200">{video.views}</div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Sidebar Details: Tools & Techniques */}
            <div className="bg-zinc-900/40 p-5 border border-zinc-800 space-y-5 font-mono">
              
              {/* Software Stack */}
              <div>
                <h4 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2.5 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-zinc-400" />
                  SOFTWARE STACK
                </h4>
                <div className="flex flex-wrap gap-2">
                  {video.editingSoftware.map((soft) => (
                    <span
                      key={soft}
                      className="px-2 py-1 text-[10px] font-bold uppercase bg-zinc-900 text-zinc-300 border border-zinc-800"
                    >
                      {soft}
                    </span>
                  ))}
                </div>
              </div>

              {/* Editing Highlights */}
              {video.features && video.features.length > 0 && (
                <div>
                  <h4 className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2.5 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-zinc-400" />
                    TECHNIQUES USED
                  </h4>
                  <ul className="space-y-2">
                    {video.features.map((feat) => (
                      <li key={feat} className="text-[11px] text-zinc-400 flex items-center gap-2">
                        <span className="w-1 h-1 bg-zinc-400" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Hire CTA */}
              <div className="pt-3 border-t border-zinc-800">
                <a
                  href="#contact"
                  onClick={() => {
                    onClose();
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full py-3 bg-zinc-100 hover:bg-zinc-300 text-black font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-colors"
                >
                  Request Similar Edit
                </a>
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
