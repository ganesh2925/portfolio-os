'use client';

import { useEffect, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useOSStore } from '@/store/useOSStore';
import Window from './Window';
import Taskbar from './Taskbar';
import TerminalApp from '../apps/TerminalApp';
import ProjectsApp from '../apps/ProjectsApp';
import ResumeApp from '../apps/ResumeApp';
import GalleryApp from '../apps/GalleryApp';
import AIAssistantApp from '../apps/AIAssistantApp';
import ContactApp from '../apps/ContactApp';
import { AnimatePresence } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import Starfield from '../3d/Starfield';

export default function Desktop() {
  const { windows, activeWindowId, openApp } = useOSStore();
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialized = useRef(false);

  // Sync URL -> OS State on mount
  useEffect(() => {
    if (!initialized.current) {
      const initialApp = searchParams.get('app');
      if (initialApp) {
        // Find the title for the app (capitalized)
        const title = initialApp.charAt(0).toUpperCase() + initialApp.slice(1);
        openApp(initialApp, title);
      }
      initialized.current = true;
    }
  }, [searchParams, openApp]);

  // Sync OS State -> URL when active window changes
  useEffect(() => {
    if (initialized.current) {
      const activeWindow = windows.find(w => w.id === activeWindowId);
      if (activeWindow && !activeWindow.isMinimized) {
        router.push(`/desktop?app=${activeWindow.appId}`, { scroll: false });
      }
    }
  }, [activeWindowId, windows, router]);

  const renderApp = (appId: string) => {
    switch (appId) {
      case 'terminal': return <TerminalApp />;
      case 'projects': return <ProjectsApp />;
      case 'resume': return <ResumeApp />;
      case 'gallery': return <GalleryApp />;
      case 'ai-assistant': return <AIAssistantApp />;
      case 'contact': return <ContactApp />;
      default: return <div className="p-4 text-white">Unknown App</div>;
    }
  };

  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden bg-black z-10 pointer-events-auto shadow-[inset_0_0_100px_rgba(0,0,0,0.8)] border-[8px] border-[#0a0a0a] rounded-xl box-border">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 500], fov: 60 }}>
          <color attach="background" args={['#000000']} />
          <Starfield count={3000} />
        </Canvas>
      </div>

      {/* Abstract Glows over 3D background */}
      <div className="absolute top-1/4 left-1/4 w-[800px] h-[800px] bg-gold/5 rounded-full blur-[160px] pointer-events-none z-0" />
      <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[140px] pointer-events-none z-0" />
      
      {/* Desktop Environment */}
      <AnimatePresence>
        {windows.map((window) => (
          <Window key={window.id} window={window}>
            {renderApp(window.appId)}
          </Window>
        ))}
      </AnimatePresence>

      <Taskbar />
    </div>
  );
}
