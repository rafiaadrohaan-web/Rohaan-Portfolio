import React from 'react';
import { Play, Eye, Sparkles, Youtube, ExternalLink, Clock, Trash2 } from 'lucide-react';
import { VideoItem } from '../types';
import { getYouTubeThumbnail } from '../utils/youtube';

interface VideoCardProps {
  video: VideoItem;
  onSelect: (video: VideoItem) => void;
  onDelete?: (id: string) => void;
  isCustom?: boolean;
}

export const VideoCard: React.FC<VideoCardProps> = ({ video, onSelect, onDelete, isCustom }) => {
  const thumbnailUrl = video.thumbnailUrl || getYouTubeThumbnail(video.youtubeId);

  return (
    <div className="group relative bg-[#0A0A0A] border border-zinc-900 hover:border-zinc-800 transition-all duration-300 flex flex-col justify-between">
      
      {/* Thumbnail Container */}
      <div 
        className="relative aspect-video w-full overflow-hidden bg-zinc-950 cursor-pointer"
        onClick={() => onSelect(video)}
      >
        <img
          src={thumbnailUrl}
          alt={video.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          onError={(e) => {
            (e.target as HTMLImageElement).src = `https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`;
          }}
        />

        {/* Dark Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-85 group-hover:opacity-70 transition-opacity duration-300" />

        {/* Play Button Overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-90 group-hover:opacity-100 transition-opacity duration-300">
          <div className="w-12 h-12 bg-zinc-100 text-black flex items-center justify-center shadow-xl group-hover:scale-110 group-hover:bg-white transition-all duration-300">
            <Play className="w-5 h-5 fill-black ml-0.5" />
          </div>
        </div>

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider">
          <span className="px-2.5 py-1 font-bold bg-black/90 text-zinc-200 border border-zinc-800">
            {video.category}
          </span>

          {video.views && video.category !== 'personal' && video.category !== 'gaming' && (
            <span className="px-2.5 py-1 font-semibold bg-black/90 text-zinc-300 border border-zinc-800 flex items-center gap-1">
              <Eye className="w-3 h-3 text-zinc-400" />
              {video.views}
            </span>
          )}
        </div>

        {/* Bottom Duration & Retention Badge */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono text-[10px] text-zinc-300">
          {video.duration && (
            <span className="px-2 py-0.5 bg-black/90 text-zinc-400 border border-zinc-800 flex items-center gap-1">
              <Clock className="w-3 h-3 text-zinc-500" />
              {video.duration}
            </span>
          )}

          {video.retentionBoost && (
            <span className="px-2 py-0.5 bg-zinc-900/90 text-emerald-400 border border-zinc-800 font-medium flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-emerald-400" />
              {video.retentionBoost}
            </span>
          )}
        </div>

        {/* Custom video delete button */}
        {isCustom && onDelete && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(video.id);
            }}
            className="absolute top-3 right-3 p-1.5 bg-black/90 text-zinc-400 hover:text-rose-400 border border-zinc-800 transition-colors z-20"
            title="Remove from local portfolio"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Content Info */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <h3 
            onClick={() => onSelect(video)}
            className="text-base font-bold text-zinc-100 group-hover:text-zinc-300 transition-colors line-clamp-2 cursor-pointer leading-snug uppercase tracking-wide"
          >
            {video.title}
          </h3>

          <p className="text-xs text-zinc-400 mt-2 line-clamp-2 leading-relaxed font-light">
            {video.description}
          </p>

          {video.clientName && (
            <p className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 mt-3 flex items-center gap-1.5">
              <Youtube className="w-3.5 h-3.5 text-zinc-400" />
              <span>PAGE / BRAND: <span className="text-zinc-300 font-semibold">{video.clientName}</span></span>
            </p>
          )}
        </div>

        {/* Software & Feature Tags */}
        <div className="pt-3 border-t border-zinc-900 space-y-2">
          
          {/* Software used */}
          <div className="flex flex-wrap gap-1.5 font-mono text-[10px] uppercase">
            {video.editingSoftware.map((soft) => (
              <span 
                key={soft}
                className="px-2 py-0.5 text-zinc-300 bg-zinc-900/90 border border-zinc-800"
              >
                {soft}
              </span>
            ))}
          </div>

          {/* Highlights */}
          {video.features && video.features.length > 0 && (
            <div className="flex flex-wrap gap-1 font-mono text-[10px] uppercase">
              {video.features.map((feat) => (
                <span 
                  key={feat}
                  className="px-2 py-0.5 text-zinc-400 bg-zinc-950 border border-zinc-900"
                >
                  {feat}
                </span>
              ))}
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
