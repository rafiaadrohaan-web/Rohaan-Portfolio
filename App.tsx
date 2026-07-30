import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { VideoGrid } from './components/VideoGrid';
import { VideoModal } from './components/VideoModal';
import { AddVideoModal } from './components/AddVideoModal';
import { BeforeAfterSlider } from './components/BeforeAfterSlider';
import { ServicesSection } from './components/ServicesSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectCalculator } from './components/ProjectCalculator';
import { Testimonials } from './components/Testimonials';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { DavinciTimelineBar } from './components/DavinciTimelineBar';
import { AdminLoginModal } from './components/AdminLoginModal';
import { INITIAL_VIDEOS } from './data/initialVideos';
import { VideoItem } from './types';

const LOCAL_STORAGE_KEY = 'rohaan_portfolio_custom_videos_v1';

export default function App() {
  const [videos, setVideos] = useState<VideoItem[]>(INITIAL_VIDEOS);
  const [customVideoIds, setCustomVideoIds] = useState<string[]>([]);
  const [selectedVideoModal, setSelectedVideoModal] = useState<VideoItem | null>(null);
  const [isAddVideoModalOpen, setIsAddVideoModalOpen] = useState(false);
  const [preFilledContactText, setPreFilledContactText] = useState('');

  // Admin state
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(
    () => localStorage.getItem('rohaan_admin_logged_in') === 'true'
  );
  const [isAdminLoginOpen, setIsAdminLoginOpen] = useState(false);
  const [isInquiriesHubOpen, setIsInquiriesHubOpen] = useState(false);

  const handleAdminLogout = () => {
    localStorage.removeItem('rohaan_admin_logged_in');
    setIsAdminLoggedIn(false);
    setIsInquiriesHubOpen(false);
  };

  // Initialize Lenis smooth scroll for butter-smooth inertia scrolling
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  // Load custom added videos from LocalStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        const parsed: VideoItem[] = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setCustomVideoIds(parsed.map(v => v.id));
          setVideos([...parsed, ...INITIAL_VIDEOS]);
        }
      }
    } catch (e) {
      console.error('Failed to parse saved portfolio videos:', e);
    }
  }, []);

  // Save new custom video
  const handleAddVideo = (newVid: VideoItem) => {
    const updatedVideos = [newVid, ...videos];
    const updatedCustomIds = [newVid.id, ...customVideoIds];
    
    setVideos(updatedVideos);
    setCustomVideoIds(updatedCustomIds);

    // Save custom items to localStorage
    try {
      const customOnly = updatedVideos.filter(v => updatedCustomIds.includes(v.id));
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(customOnly));
    } catch (e) {
      console.error('Failed to save to localStorage:', e);
    }
  };

  // Delete custom video
  const handleDeleteCustomVideo = (id: string) => {
    const updatedVideos = videos.filter(v => v.id !== id);
    const updatedCustomIds = customVideoIds.filter(cId => cId !== id);

    setVideos(updatedVideos);
    setCustomVideoIds(updatedCustomIds);

    try {
      const customOnly = updatedVideos.filter(v => updatedCustomIds.includes(v.id));
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(customOnly));
    } catch (e) {
      console.error('Failed to update localStorage:', e);
    }
  };

  const handleScrollToPortfolio = () => {
    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-red-600 selection:text-white pb-16 sm:pb-20">
      {/* Navbar Header */}
      <Navbar
        onOpenAddVideo={() => setIsAddVideoModalOpen(true)}
        onOpenCalculator={() => {
          document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' });
        }}
        isAdminLoggedIn={isAdminLoggedIn}
        onOpenAdminLogin={() => setIsAdminLoginOpen(true)}
        onOpenInquiriesHub={() => setIsInquiriesHubOpen(true)}
        onAdminLogout={handleAdminLogout}
      />

      {/* Hero Section */}
      <Hero
        onPlayShowreel={() => setSelectedVideoModal(videos[0])}
        onOpenAddVideo={() => setIsAddVideoModalOpen(true)}
        onScrollToPortfolio={handleScrollToPortfolio}
      />

      {/* YouTube Portfolio Video Grid */}
      <VideoGrid
        videos={videos}
        onSelectVideo={(video) => setSelectedVideoModal(video)}
        onOpenAddVideo={() => setIsAddVideoModalOpen(true)}
        onDeleteCustomVideo={handleDeleteCustomVideo}
        customVideoIds={customVideoIds}
      />

      {/* Raw vs Edited Before/After Visualizer */}
      <BeforeAfterSlider />

      {/* Software & Skills Breakdown Chart */}
      <SkillsSection />

      {/* Editing Services */}
      <ServicesSection
        onSelectService={(serviceTitle) => {
          setPreFilledContactText(`Hi Rafiaad! I would like to inquire about your service: ${serviceTitle}`);
        }}
      />

      {/* Project Estimate Calculator */}
      <ProjectCalculator
        onPreFillContact={(summary) => {
          setPreFilledContactText(summary);
        }}
      />

      {/* Testimonials */}
      <Testimonials />

      {/* Contact & Booking Form */}
      <ContactSection
        preFilledText={preFilledContactText}
        isAdminLoggedIn={isAdminLoggedIn}
        onOpenAdminLogin={() => setIsAdminLoginOpen(true)}
        isHubOpen={isInquiriesHubOpen}
        onOpenHub={() => setIsInquiriesHubOpen(true)}
        onCloseHub={() => setIsInquiriesHubOpen(false)}
      />

      {/* Footer */}
      <Footer />

      {/* Admin Login Modal */}
      <AdminLoginModal
        isOpen={isAdminLoginOpen}
        onClose={() => setIsAdminLoginOpen(false)}
        onLoginSuccess={() => {
          setIsAdminLoggedIn(true);
          setIsInquiriesHubOpen(true);
        }}
      />

      {/* Lightbox YouTube Player Modal */}
      <VideoModal
        video={selectedVideoModal}
        onClose={() => setSelectedVideoModal(null)}
      />

      {/* Add YouTube Video Modal */}
      <AddVideoModal
        isOpen={isAddVideoModalOpen}
        onClose={() => setIsAddVideoModalOpen(false)}
        onAddVideo={handleAddVideo}
      />

      {/* DaVinci Resolve Bottom Scrubbing Timeline Bar */}
      <DavinciTimelineBar />

    </div>
  );
}
