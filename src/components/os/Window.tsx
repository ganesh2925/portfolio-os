'use client';

import { useOSStore, type OSWindow } from '@/store/useOSStore';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Square } from 'lucide-react';
import React, { useRef } from 'react';

interface WindowProps {
  window: OSWindow;
  children: React.ReactNode;
}

export default function Window({ window: osWindow, children }: WindowProps) {
  const { focusApp, closeApp, minimizeApp, maximizeApp, activeWindowId } = useOSStore();
  const windowRef = useRef<HTMLDivElement>(null);

  const isActive = activeWindowId === osWindow.id;
  const [offset] = React.useState(() => (osWindow.zIndex - 10) * 25);

  if (osWindow.isMinimized) return null;

  return (
    <motion.div
      ref={windowRef}
      drag={!osWindow.isMaximized}
      dragConstraints={{ left: -400, right: window.innerWidth - 400, top: -300, bottom: window.innerHeight - 300 }}
      dragElastic={0.1}
      dragMomentum={false}
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{
        opacity: 1,
        scale: 1,
        y: 0,
        x: 0,
        ...(osWindow.isMaximized ? {
          width: '100%',
          height: '100%',
          top: 0,
          left: 0,
          borderRadius: '0 0 24px 24px',
        } : {
          width: 800,
          height: 600,
          top: `calc(50% - 300px + ${offset}px)`,
          left: `calc(50% - 400px + ${offset}px)`,
          borderRadius: 16,
        })
      }}
      exit={{ opacity: 0, scale: 0.9, y: 20 }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      onMouseDown={() => focusApp(osWindow.id)}
      style={{
        zIndex: osWindow.zIndex,
      }}
      className={`absolute glass-panel overflow-hidden flex flex-col shadow-2xl border border-white/10 ${isActive ? 'ring-1 ring-gold/30' : ''}`}
    >
      {/* Title Bar - Draggable Handle */}
      <div
        className="h-10 border-b border-black/10 flex items-center justify-between px-4 cursor-grab active:cursor-grabbing bg-white/90 backdrop-blur-md hover:bg-white transition-colors"
        onDoubleClick={() => maximizeApp(osWindow.id)}
      >
        {/* MacOS style window controls */}
        <div className="flex gap-2 items-center">
          <button
            onClick={(e) => { e.stopPropagation(); closeApp(osWindow.id); }}
            className="w-3 h-3 rounded-full bg-red-500/80 hover:bg-red-500 flex items-center justify-center group"
          >
            <X size={8} className="opacity-0 group-hover:opacity-100 text-black" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); minimizeApp(osWindow.id); }}
            className="w-3 h-3 rounded-full bg-yellow-500/80 hover:bg-yellow-500 flex items-center justify-center group"
          >
            <Minus size={8} className="opacity-0 group-hover:opacity-100 text-black" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); maximizeApp(osWindow.id); }}
            className="w-3 h-3 rounded-full bg-green-500/80 hover:bg-green-500 flex items-center justify-center group"
          >
            <Square size={8} className="opacity-0 group-hover:opacity-100 text-black" />
          </button>
        </div>

        <div className="font-sans text-xs font-semibold text-black/70 select-none">
          {osWindow.title}
        </div>

        <div className="w-[52px]" /> {/* Spacer to balance flex layout */}
      </div>

      {/* Window Content */}
      <div className="flex-1 overflow-auto bg-white text-black relative">
        {children}
      </div>
    </motion.div>
  );
}
