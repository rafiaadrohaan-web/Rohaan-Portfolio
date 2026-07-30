import React, { useState } from 'react';
import { X, Youtube, PlusCircle, Sparkles, CheckCircle2, AlertCircle, Eye } from 'lucide-react';
import { VideoItem, VideoCategory } from '../types';
import { extractYouTubeId, getYouTubeThumbnail } from '../utils/youtube';

interface AddVideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddVideo: (newVideo: VideoItem) => void;
}

export const AddVideoModal: React.FC<AddVideoModalProps> = ({ isOpen, onClose, onAddVideo }) => {
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<VideoCategory>('sales-ads');
  const [clientName, setClientName] = useState('');
  const [views, setViews] = useState('');
  const [duration, setDuration] = useState('');
  const [retentionBoost, setRetentionBoost] = useState('+35% View Duration');
  const [softwareInput, setSoftwareInput] = useState('DaVinci Resolve, After Effects');
  const [featuresInput, setFeaturesInput] = useState('Fast Pacing, Sound Design, Color Grade');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const detectedYouTubeId = extractYouTubeId(youtubeUrl);
  const previewThumbnail = detectedYouTubeId ? getYouTubeThumbnail(detectedYouTubeId) : null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!youtubeUrl.trim()) {
      setError('Please paste a YouTube URL or Video ID');
      return;
    }

    if (!detectedYouTubeId) {
      setError('Invalid YouTube link. Please paste a valid link like https://www.youtube.com/watch?v=... or shorts URL');
      return;
    }

    if (!title.trim()) {
      setError('Please enter a video title');
      return;
    }

    const newVideo: VideoItem = {
      id: `custom-vid-${Date.now()}`,
      youtubeId: detectedYouTubeId,
      title: title.trim(),
      description: description.trim() || 'Custom video project edited with high-retention cuts and sound design.',
      category,
      views: views.trim() || 'Featured Edit',
      clientName: clientName.trim() || 'YouTube Creator',
      editingSoftware: softwareInput.split(',').map((s) => s.trim()).filter(Boolean),
      features: featuresInput.split(',').map((f) => f.trim()).filter(Boolean),
      duration: duration.trim() || '10:00',
      featured: true,
      retentionBoost: retentionBoost.trim() || undefined,
      createdAt: new Date().toISOString()
    };

    onAddVideo(newVideo);
    
    // Reset form
    setYoutubeUrl('');
    setTitle('');
    setDescription('');
    setError('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-md animate-in fade-in duration-200">
      
      {/* Click backdrop */}
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative w-full max-w-2xl bg-zinc-950 border border-zinc-800 shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col font-mono">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-900 bg-[#0A0A0A]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-zinc-900 text-zinc-100 border border-zinc-800">
              <Youtube className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-zinc-100 uppercase tracking-wider">Add YouTube Video to Portfolio</h3>
              <p className="text-[10px] text-zinc-500 uppercase">Paste any YouTube or Shorts URL</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-zinc-400 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Form */}
        <form onSubmit={handleSubmit} className="overflow-y-auto p-6 space-y-5">
          
          {error && (
            <div className="p-3 bg-zinc-900 border border-zinc-700 text-zinc-200 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-zinc-400" />
              <span>{error}</span>
            </div>
          )}

          {/* YouTube Link Field */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold uppercase tracking-widest text-zinc-500 flex items-center justify-between">
              <span>YOUTUBE VIDEO URL / SHORTS *</span>
              <span className="text-[9px] text-zinc-600 font-normal">watch, shorts, or share link</span>
            </label>
            <input
              type="text"
              value={youtubeUrl}
              onChange={(e) => {
                setYoutubeUrl(e.target.value);
                if (error) setError('');
              }}
              placeholder="https://www.youtube.com/watch?v=..."
              className="w-full bg-zinc-900 border border-zinc-800 px-4 py-3 text-xs text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-zinc-500"
            />
          </div>

          {/* Thumbnail Live Preview */}
          {previewThumbnail && (
            <div className="p-3 bg-zinc-900 border border-zinc-800 flex items-center gap-4">
              <div className="relative aspect-video w-32 border border-zinc-800 overflow-hidden bg-black shrink-0">
                <img
                  src={previewThumbnail}
                  alt="Live Preview"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <div className="text-xs font-bold text-zinc-200 flex items-center gap-1 uppercase">
                  <CheckCircle2 className="w-3.5 h-3.5 text-zinc-400" />
                  Link Detected
                </div>
                <div className="text-[10px] text-zinc-500 font-mono mt-1">ID: {detectedYouTubeId}</div>
              </div>
            </div>
          )}

          {/* Title & Category */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold uppercase tracking-widest text-zinc-500">
                VIDEO TITLE *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Cinematic Travel Edit"
                className="w-full bg-zinc-900 border border-zinc-800 px-4 py-2.5 text-xs text-zinc-100 focus:outline-none focus:border-zinc-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-bold uppercase tracking-widest text-zinc-500">
                CATEGORY *
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as VideoCategory)}
                className="w-full bg-zinc-900 border border-zinc-800 px-4 py-2.5 text-xs text-zinc-100 focus:outline-none focus:border-zinc-500"
              >
                <option value="sales-ads">FB Direct Response VSLs</option>
                <option value="fb-reels">FB Reels & Vertical Ads</option>
                <option value="ugc">UGC & Unboxing Ads</option>
                <option value="personal">Personal Category</option>
                <option value="gaming">Gaming & Gameplay Edits</option>
              </select>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold uppercase tracking-widest text-zinc-500">
              EDITING OVERVIEW
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={2}
              placeholder="Key editing highlights..."
              className="w-full bg-zinc-900 border border-zinc-800 px-4 py-2.5 text-xs text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-zinc-500"
            />
          </div>

          {/* Client & Views */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold uppercase tracking-widest text-zinc-500">
                PAGE / BRAND NAME
              </label>
              <input
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="Bonobhumi Diabetes Tea"
                className="w-full bg-zinc-900 border border-zinc-800 px-4 py-2.5 text-xs text-zinc-100 focus:outline-none focus:border-zinc-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-bold uppercase tracking-widest text-zinc-500">
                VIEWS COUNT
              </label>
              <input
                type="text"
                value={views}
                onChange={(e) => setViews(e.target.value)}
                placeholder="1.2M views"
                className="w-full bg-zinc-900 border border-zinc-800 px-4 py-2.5 text-xs text-zinc-100 focus:outline-none focus:border-zinc-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-bold uppercase tracking-widest text-zinc-500">
                DURATION
              </label>
              <input
                type="text"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder="12:45"
                className="w-full bg-zinc-900 border border-zinc-800 px-4 py-2.5 text-xs text-zinc-100 focus:outline-none focus:border-zinc-500"
              />
            </div>
          </div>

          {/* Software & Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold uppercase tracking-widest text-zinc-500">
                SOFTWARE STACK
              </label>
              <input
                type="text"
                value={softwareInput}
                onChange={(e) => setSoftwareInput(e.target.value)}
                placeholder="Premiere Pro, After Effects"
                className="w-full bg-zinc-900 border border-zinc-800 px-4 py-2.5 text-xs text-zinc-100 focus:outline-none focus:border-zinc-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-bold uppercase tracking-widest text-zinc-500">
                HIGHLIGHTS
              </label>
              <input
                type="text"
                value={featuresInput}
                onChange={(e) => setFeaturesInput(e.target.value)}
                placeholder="Fast Pacing, Sound FX"
                className="w-full bg-zinc-900 border border-zinc-800 px-4 py-2.5 text-xs text-zinc-100 focus:outline-none focus:border-zinc-500"
              />
            </div>
          </div>

          {/* Submit CTA */}
          <div className="pt-4 border-t border-zinc-900 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white text-xs font-bold uppercase tracking-widest"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-zinc-100 hover:bg-zinc-300 text-black font-bold text-xs uppercase tracking-widest flex items-center gap-2"
            >
              <PlusCircle className="w-4 h-4" />
              Add To Portfolio
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
