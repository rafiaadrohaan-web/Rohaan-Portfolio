import React, { useState, useMemo, useEffect } from 'react';
import { VideoItem, VideoCategory } from '../types';
import { VideoCard } from './VideoCard';
import { Search, PlusCircle, Filter, Sparkles, Youtube, Film, SlidersHorizontal, ChevronLeft, ChevronRight } from 'lucide-react';

interface VideoGridProps {
  videos: VideoItem[];
  onSelectVideo: (video: VideoItem) => void;
  onOpenAddVideo: () => void;
  onDeleteCustomVideo: (id: string) => void;
  customVideoIds: string[];
}

const CATEGORIES: { id: VideoCategory; label: string; icon: string }[] = [
  { id: 'all', label: 'All Videos', icon: '🎬' },
  { id: 'sales-ads', label: 'FB Direct Response VSLs', icon: '⚡' },
  { id: 'fb-reels', label: 'FB Reels & Vertical Ads', icon: '📱' },
  { id: 'ugc', label: 'UGC & Unboxing Ads', icon: '🛍️' },
  { id: 'personal', label: 'Personal Category', icon: '👤' },
  { id: 'gaming', label: 'Gaming & Gameplay Edits', icon: '🎮' }
];

const ITEMS_PER_PAGE = 6; // 2 rows of 3 cards on desktop

export const VideoGrid: React.FC<VideoGridProps> = ({
  videos,
  onSelectVideo,
  onOpenAddVideo,
  onDeleteCustomVideo,
  customVideoIds
}) => {
  const [selectedCategory, setSelectedCategory] = useState<VideoCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState<number>(9); // Default to 3 rows of 3 cards (9 items)

  const filteredVideos = useMemo(() => {
    return videos.filter((vid) => {
      const matchesCategory = selectedCategory === 'all' || vid.category === selectedCategory;
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch = 
        !query ||
        vid.title.toLowerCase().includes(query) ||
        vid.description.toLowerCase().includes(query) ||
        vid.clientName?.toLowerCase().includes(query) ||
        vid.editingSoftware.some(s => s.toLowerCase().includes(query)) ||
        vid.features.some(f => f.toLowerCase().includes(query));

      return matchesCategory && matchesSearch;
    });
  }, [videos, selectedCategory, searchQuery]);

  // Reset to page 1 whenever search query, category or items per page changes
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, searchQuery, itemsPerPage]);

  const totalPages = Math.max(1, Math.ceil(filteredVideos.length / itemsPerPage));

  // Ensure currentPage is within bounds if videos array changes
  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [totalPages, currentPage]);

  const paginatedVideos = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredVideos.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredVideos, currentPage, itemsPerPage]);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
      const gridElem = document.getElementById('portfolio');
      if (gridElem) {
        gridElem.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section id="portfolio" className="py-20 bg-[#0A0A0A] border-b border-zinc-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-zinc-400 mb-2">
              <Film className="w-4 h-4 text-zinc-400" />
              <span>VIDEO SHOWCASE & CREATIVE PORTFOLIO</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-zinc-100 uppercase tracking-tight">
              Featured Video Projects
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-2xl font-light">
              Filter by category, search by software stack, or click any video card to preview in high definition.
            </p>
          </div>

          <button
            onClick={onOpenAddVideo}
            className="self-start md:self-auto px-6 py-3 bg-zinc-100 hover:bg-zinc-300 text-black font-bold text-xs uppercase tracking-widest flex items-center gap-2.5 transition-all shadow-lg"
          >
            <PlusCircle className="w-4 h-4 text-black" />
            <span>Add YouTube Link</span>
          </button>
        </div>

        {/* Filter Tabs & Search Bar Container */}
        <div className="space-y-4 mb-10">
          
          {/* Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none font-mono text-xs uppercase tracking-wider">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2.5 whitespace-nowrap transition-all duration-200 flex items-center gap-2 border ${
                    active
                      ? 'bg-zinc-100 text-black border-zinc-100 font-bold'
                      : 'bg-zinc-900/80 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100 border-zinc-800'
                  }`}
                >
                  <span>{cat.icon}</span>
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* Search Bar & Grid Layout Rows Control */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 font-mono">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by title, creator, software (e.g. After Effects), or technique..."
                className="w-full bg-zinc-900/90 border border-zinc-800 pl-11 pr-4 py-3 text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-zinc-500 transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-zinc-500 hover:text-zinc-300 uppercase tracking-widest"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Row Layout Toggle */}
            <div className="flex items-center gap-1 bg-zinc-900 border border-zinc-800 p-1 self-end sm:self-auto text-xs uppercase tracking-wider">
              <span className="px-2 text-zinc-500 text-[10px] hidden sm:inline">Rows:</span>
              <button
                onClick={() => setItemsPerPage(6)}
                className={`px-3 py-1.5 transition-colors ${
                  itemsPerPage === 6
                    ? 'bg-zinc-100 text-black font-bold'
                    : 'text-zinc-400 hover:text-zinc-100'
                }`}
                title="Show 2 Rows (6 videos per page)"
              >
                2 Rows (6)
              </button>
              <button
                onClick={() => setItemsPerPage(9)}
                className={`px-3 py-1.5 transition-colors ${
                  itemsPerPage === 9
                    ? 'bg-zinc-100 text-black font-bold'
                    : 'text-zinc-400 hover:text-zinc-100'
                }`}
                title="Show 3 Rows (9 videos per page)"
              >
                3 Rows (9)
              </button>
            </div>
          </div>

        </div>

        {/* Video Grid */}
        {filteredVideos.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {paginatedVideos.map((video) => (
                <VideoCard
                  key={video.id}
                  video={video}
                  onSelect={onSelectVideo}
                  onDelete={onDeleteCustomVideo}
                  isCustom={customVideoIds.includes(video.id)}
                />
              ))}
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="mt-12 pt-8 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs">
                <div className="text-zinc-400 uppercase tracking-wider">
                  Showing <span className="text-zinc-100 font-bold">{(currentPage - 1) * itemsPerPage + 1}</span> - <span className="text-zinc-100 font-bold">{Math.min(currentPage * itemsPerPage, filteredVideos.length)}</span> of <span className="text-zinc-100 font-bold">{filteredVideos.length}</span> videos
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="p-2.5 bg-zinc-900 border border-zinc-800 text-zinc-300 hover:bg-zinc-800 hover:text-white disabled:opacity-30 disabled:hover:bg-zinc-900 disabled:cursor-not-allowed transition-colors"
                    title="Previous Page"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                    <button
                      key={pageNum}
                      onClick={() => handlePageChange(pageNum)}
                      className={`min-w-[36px] h-[36px] flex items-center justify-center font-bold tracking-wider transition-colors border ${
                        currentPage === pageNum
                          ? 'bg-zinc-100 text-black border-zinc-100'
                          : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:bg-zinc-800 hover:text-zinc-100'
                      }`}
                    >
                      {pageNum}
                    </button>
                  ))}

                  <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="p-2.5 bg-zinc-900 border border-zinc-800 text-zinc-300 hover:bg-zinc-800 hover:text-white disabled:opacity-30 disabled:hover:bg-zinc-900 disabled:cursor-not-allowed transition-colors"
                    title="Next Page"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-16 bg-zinc-900/30 border border-zinc-900 space-y-4">
            <Film className="w-12 h-12 text-zinc-600 mx-auto" />
            <h3 className="text-lg font-bold text-zinc-200 uppercase tracking-wider font-mono">No edits match this filter</h3>
            <p className="text-xs text-zinc-500 max-w-md mx-auto">
              Try adjusting your search query or switching categories. You can also paste a new YouTube link to showcase!
            </p>
            <button
              onClick={onOpenAddVideo}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold bg-zinc-100 text-black uppercase tracking-widest hover:bg-zinc-300 transition-colors"
            >
              <PlusCircle className="w-4 h-4" />
              Add YouTube Video
            </button>
          </div>
        )}

      </div>
    </section>
  );
};

