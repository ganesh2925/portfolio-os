'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';
import { RESUME_DATA } from '@/data/resume';
import { Monitor, Settings, Play, Pause, Volume2, VolumeX, Eye, EyeOff, Type } from 'lucide-react';

export default function IntroSequence({ onComplete }: { onComplete: () => void }) {
  const [line, setLine] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [showVideo, setShowVideo] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const [showText, setShowText] = useState(true);

  const lines = [
    "Welcome to my world.",
    `I'm ${RESUME_DATA.personal.name.split(' ')[1]}.`,
    RESUME_DATA.personal.role + ".",
    "I build beautiful digital experiences."
  ];

  useEffect(() => {
    if (line < lines.length) {
      const timer = setTimeout(() => {
        setLine(l => l + 1);
      }, 2500); // 2.5s per line
      return () => clearTimeout(timer);
    }
  }, [line, lines.length]);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <motion.div
      exit={{ opacity: 0, filter: 'blur(10px)' }}
      transition={{ duration: 2 }}
      className="absolute inset-0 flex items-center justify-center bg-black z-50 overflow-hidden"
    >
      {/* Background Video */}
      <AnimatePresence>
        {showVideo && (
          <motion.video
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            ref={videoRef}
            autoPlay
            loop
            muted={isMuted}
            playsInline
            className="absolute inset-0 w-full h-full object-cover object-top"
          >
            <source src="/bg_video.mp4" type="video/mp4" />
          </motion.video>
        )}
      </AnimatePresence>

      {/* Dark overlay to ensure text readability */}
      <div className="absolute inset-0 bg-black/30 z-0" />

      {/* Main Content */}
      <AnimatePresence>
        {showText && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="text-center font-serif text-3xl md:text-5xl text-white font-light tracking-wide space-y-8 z-10 relative px-4"
          >
            {lines.map((text, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
            animate={
              line >= i
                ? { opacity: line === i || line === lines.length ? 1 : 0.3, y: 0, filter: 'blur(0px)' }
                : { opacity: 0, y: 20, filter: 'blur(10px)' }
            }
            transition={{ duration: 1.5, ease: "easeOut" }}
            className={line >= i ? "block" : "hidden"}
          >
            {text}
          </motion.div>
        ))}

        {/* Initialize Button */}
        <motion.div
          initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
          animate={line >= lines.length ? { opacity: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, y: 20, filter: 'blur(10px)' }}
          transition={{ duration: 1.5, ease: "easeOut", delay: 1 }}
          className={line >= lines.length ? "flex justify-center pt-8" : "hidden"}
        >
          <button
            onClick={onComplete}
            className="group relative px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/20 hover:border-gold/50 rounded-full backdrop-blur-md transition-all duration-500 overflow-hidden cursor-pointer"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-gold/0 via-gold/10 to-gold/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
            <div className="flex items-center gap-3">
              <Monitor className="text-white group-hover:text-gold transition-colors" size={24} />
              <span className="font-mono text-sm tracking-[0.2em] text-white group-hover:text-gold uppercase">Initialize OS</span>
            </div>
          </button>
        </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Video Settings Popover */}
      <div className="absolute bottom-6 right-6 z-[100] flex flex-col items-end gap-2">
        <AnimatePresence>
          {showSettings && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.9 }}
              className="bg-black/60 backdrop-blur-md border border-white/20 p-2 rounded-xl flex flex-col gap-1 shadow-2xl"
            >
              <button 
                onClick={togglePlay} 
                className="flex items-center gap-3 px-3 py-2 hover:bg-white/10 rounded-lg text-white/80 hover:text-white transition-colors text-sm font-sans"
              >
                {isPlaying ? <Pause size={16} /> : <Play size={16} />}
                {isPlaying ? 'Pause Video' : 'Play Video'}
              </button>
              <button 
                onClick={toggleMute} 
                className="flex items-center gap-3 px-3 py-2 hover:bg-white/10 rounded-lg text-white/80 hover:text-white transition-colors text-sm font-sans"
              >
                {isMuted ? <Volume2 size={16} /> : <VolumeX size={16} />}
                {isMuted ? 'Unmute Audio' : 'Mute Audio'}
              </button>
              <button 
                onClick={() => setShowVideo(!showVideo)} 
                className="flex items-center gap-3 px-3 py-2 hover:bg-white/10 rounded-lg text-white/80 hover:text-white transition-colors text-sm font-sans"
              >
                {showVideo ? <EyeOff size={16} /> : <Eye size={16} />}
                {showVideo ? 'Hide Video' : 'Show Video'}
              </button>
              <button 
                onClick={() => setShowText(!showText)} 
                className="flex items-center gap-3 px-3 py-2 hover:bg-white/10 rounded-lg text-white/80 hover:text-white transition-colors text-sm font-sans"
              >
                <Type size={16} className={!showText ? "opacity-50" : ""} />
                {showText ? 'Hide Text' : 'Show Text'}
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          onClick={() => setShowSettings(!showSettings)}
          className="w-10 h-10 bg-black/40 hover:bg-black/60 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center text-white/70 hover:text-white transition-all shadow-lg"
          title="Video Settings"
        >
          <Settings size={20} className={`transition-transform duration-500 ${showSettings ? 'rotate-90' : ''}`} />
        </button>
      </div>
    </motion.div>
  );
}
