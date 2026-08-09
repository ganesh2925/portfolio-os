"use client";

import React, { useState, useEffect, useCallback } from "react";

type GalleryData = {
  tech_expo: string[];
  certificates: string[];
  convocation: string[];
};

const FOLDER_LABELS: Record<keyof GalleryData, { title: string; icon: string }> = {
  tech_expo: { title: "Tech Expo", icon: "🚀" },
  certificates: { title: "Certifications", icon: "🎓" },
  convocation: { title: "Convocation", icon: "🎉" },
};

export default function GalleryApp() {
  const [data, setData] = useState<GalleryData | null>(null);
  const [activeFolder, setActiveFolder] = useState<keyof GalleryData | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    fetch("/api/gallery")
      .then((res) => res.json())
      .then((json) => {
        setData(json);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load gallery:", err);
        setLoading(false);
      });
  }, []);

  // 🛡️ SECURITY: Anti-Inspect / F12 Block
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent F12, Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+U
      if (
        e.key === "F12" ||
        (e.ctrlKey && e.shiftKey && (e.key === "I" || e.key === "J" || e.key === "i" || e.key === "j")) ||
        (e.ctrlKey && (e.key === "U" || e.key === "u"))
      ) {
        e.preventDefault();
      }
    };
    
    // 🛡️ SECURITY: Anti-Right-Click
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("contextmenu", handleContextMenu);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("contextmenu", handleContextMenu);
    };
  }, []);

  const getActiveMedia = useCallback(() => {
    if (!data || !activeFolder) return [];
    const media = data[activeFolder] || [];
    // Sort videos first
    return [...media].sort((a, b) => {
      const isAVideo = a.endsWith(".mp4");
      const isBVideo = b.endsWith(".mp4");
      if (isAVideo && !isBVideo) return -1;
      if (!isAVideo && isBVideo) return 1;
      return 0;
    });
  }, [data, activeFolder]);

  // Handle keyboard navigation for Lightbox
  useEffect(() => {
    const activeMedia = getActiveMedia();
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) => (prev !== null && prev < activeMedia.length - 1 ? prev + 1 : prev));
      } else if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : prev));
      } else if (e.key === "Escape") {
        setSelectedIndex(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, getActiveMedia]);

  if (loading) {
    return <div className="flex h-full items-center justify-center bg-gray-900 text-white">Loading Gallery...</div>;
  }

  if (!data) {
    return <div className="flex h-full items-center justify-center bg-gray-900 text-white">Failed to load gallery data.</div>;
  }

  const activeMedia = getActiveMedia();

  return (
    <div className="flex h-full flex-col bg-gray-900 text-white selection:bg-none">
      {/* 🛡️ Header */}
      <div className="flex items-center border-b border-gray-700 bg-gray-800 p-4 shadow-md">
        {activeFolder ? (
          <button 
            onClick={() => setActiveFolder(null)}
            className="flex items-center text-sm font-medium text-gray-300 transition-colors hover:text-white"
          >
            <svg className="mr-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
            </svg>
            Back to Albums
          </button>
        ) : (
          <h2 className="text-xl font-bold">My Albums</h2>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-4 sm:p-6">
        {!activeFolder ? (
          // Folder View
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {(Object.keys(FOLDER_LABELS) as Array<keyof GalleryData>).map((key) => {
              const previewImage = data[key]?.find(url => !url.endsWith(".mp4")) || null;
              return (
                <div
                  key={key}
                  onClick={() => setActiveFolder(key)}
                  className="group cursor-pointer overflow-hidden rounded-2xl bg-gray-800 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:ring-2 hover:ring-blue-500"
                >
                  <div className="relative h-48 w-full bg-gray-700">
                    {previewImage ? (
                      <img src={previewImage} alt="Album preview" className="h-full w-full object-cover opacity-80 transition-opacity group-hover:opacity-100" />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-4xl">{FOLDER_LABELS[key].icon}</div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <h3 className="text-xl font-bold text-white">{FOLDER_LABELS[key].title}</h3>
                      <p className="text-sm text-gray-300">{data[key]?.length || 0} items</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          // 🛡️ Gallery Grid
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
            {activeMedia.map((url, idx) => {
              const isVideo = url.endsWith(".mp4");
              return (
                <div
                  key={idx}
                  className="group relative cursor-pointer overflow-hidden rounded-xl shadow-lg transition-transform duration-300 hover:scale-[1.03]"
                  onClick={() => setSelectedIndex(idx)}
                  onDragStart={(e) => e.preventDefault()}
                >
                  <div className="relative aspect-square w-full bg-gray-800">
                    {isVideo ? (
                      <video
                        src={url}
                        className="h-full w-full object-cover pointer-events-none"
                        preload="metadata"
                      />
                    ) : (
                      <img
                        src={url}
                        alt={`Gallery item ${idx}`}
                        className="h-full w-full object-cover pointer-events-none select-none"
                        draggable={false}
                      />
                    )}
                    
                    {/* 🛡️ Invisible Security Overlay */}
                    <div className="absolute inset-0 z-10 bg-transparent" />
                    
                    {/* Video Play Icon Overlay */}
                    {isVideo && (
                      <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/20 transition-opacity group-hover:bg-black/40">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
                          <svg className="ml-1 h-6 w-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M4 4l12 6-12 6z" />
                          </svg>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
            {activeMedia.length === 0 && (
              <div className="col-span-full py-10 text-center text-gray-400">
                No media found in this album.
              </div>
            )}
          </div>
        )}
      </div>

      {/* 🛡️ Lightbox Modal */}
      {selectedIndex !== null && activeMedia[selectedIndex] && (
        <div 
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/95 backdrop-blur-sm p-4"
          onClick={() => setSelectedIndex(null)}
          onDragStart={(e) => e.preventDefault()}
        >
          {/* Controls */}
          <button 
            className="absolute right-4 top-4 z-50 rounded-full bg-gray-800/80 p-2 text-white hover:bg-gray-700"
            onClick={() => setSelectedIndex(null)}
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Previous Button */}
          {selectedIndex > 0 && (
            <button 
              className="absolute left-4 top-1/2 z-50 -translate-y-1/2 rounded-full bg-gray-800/80 p-3 text-white hover:bg-gray-700 transition-colors"
              onClick={(e) => { e.stopPropagation(); setSelectedIndex(selectedIndex - 1); }}
            >
              <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}

          {/* Next Button */}
          {selectedIndex < activeMedia.length - 1 && (
            <button 
              className="absolute right-4 top-1/2 z-50 -translate-y-1/2 rounded-full bg-gray-800/80 p-3 text-white hover:bg-gray-700 transition-colors"
              onClick={(e) => { e.stopPropagation(); setSelectedIndex(selectedIndex + 1); }}
            >
              <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}
          
          {/* Wrapper to lift media above taskbar and increase width */}
          <div className="relative flex max-h-[80vh] w-[96vw] max-w-[1400px] mb-12 items-center justify-center" onClick={(e) => e.stopPropagation()}>
            {activeMedia[selectedIndex].endsWith(".mp4") ? (
              <video 
                src={activeMedia[selectedIndex]} 
                controls 
                autoPlay 
                className="max-h-[80vh] w-full rounded-lg shadow-2xl bg-black" 
                controlsList="nodownload nofullscreen noremoteplayback"
                disablePictureInPicture
              />
            ) : (
              <div className="relative flex h-full w-full justify-center">
                <img 
                  src={activeMedia[selectedIndex]} 
                  alt="Full screen" 
                  className="max-h-[80vh] w-full object-contain rounded-lg shadow-2xl pointer-events-none select-none" 
                  draggable={false}
                />
                {/* 🛡️ Invisible Security Overlay for Lightbox */}
                <div className="absolute inset-0 z-10 bg-transparent" />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
