'use client';

import { useOSStore } from '@/store/useOSStore';
import { Terminal, FolderGit2, FileText, Sparkles, Image as ImageIcon, Mail, Cpu, AlertTriangle, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

export const APPS = [
  { id: 'projects', title: 'Projects', icon: FolderGit2, color: 'text-blue-400' },
  { id: 'terminal', title: 'Terminal', icon: Terminal, color: 'text-green-400' },
  { id: 'resume', title: 'Resume', icon: FileText, color: 'text-red-400' },
  { id: 'gallery', title: 'Gallery', icon: ImageIcon, color: 'text-purple-400' },
  { id: 'ai-assistant', title: 'AI Assistant', icon: Sparkles, color: 'text-gold' },
  { id: 'contact', title: 'Contact', icon: Mail, color: 'text-white' },
];

export default function Taskbar() {
  const { windows, openApp, focusApp, activeWindowId } = useOSStore();

  const [cpuJitter, setCpuJitter] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCpuJitter(Math.floor(Math.random() * 5));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const openAppsCount = new Set(windows.map(w => w.appId)).size;
  const baseCpu = openAppsCount === 0 ? 5 : Math.min(99, 5 + openAppsCount * 15);
  const cpuUsage = Math.min(99, baseCpu + cpuJitter);

  const isCritical = openAppsCount === APPS.length;
  const isWarning = openAppsCount === APPS.length - 1;

  const [warningDismissed, setWarningDismissed] = useState(false);

  // Auto-dismiss warning after 3 seconds
  useEffect(() => {
    if (isWarning && !warningDismissed) {
      const timer = setTimeout(() => {
        setWarningDismissed(true);
      }, 10000);
      return () => clearTimeout(timer);
    }
  }, [isWarning, warningDismissed]);

  // Reset warning when apps drop below 5
  useEffect(() => {
    if (openAppsCount < 5) {
      setWarningDismissed(false);
    }
  }, [openAppsCount]);

  let cpuColor = 'text-white/70';
  if (isCritical) cpuColor = 'text-red-500';
  else if (isWarning) cpuColor = 'text-orange-400';

  return (
    <div className="absolute bottom-1 left-1/2 -translate-x-1/2 z-[100]">
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', damping: 20, stiffness: 100, delay: 0.5 }}
        className="bg-black/60 backdrop-blur-xl border border-white/10 shadow-2xl px-4 h-16 rounded-2xl flex items-center gap-4"
      >
        {APPS.map((app) => {
          const isOpen = windows.some(w => w.appId === app.id);
          const isActive = activeWindowId && windows.find(w => w.id === activeWindowId)?.appId === app.id;
          const Icon = app.icon;

          return (
            <button
              key={app.id}
              onClick={() => isOpen ? focusApp(windows.find(w => w.appId === app.id)!.id) : openApp(app.id, app.title)}
              className="relative group w-12 h-12 flex items-center justify-center rounded-xl transition-all duration-300 hover:bg-white/10 outline-none"
              title={app.title}
            >
              <motion.div
                whileHover={{ y: -5, scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="relative z-10"
              >
                <Icon size={24} className={`${app.color} drop-shadow-md`} />
              </motion.div>

              {/* Open Indicator dot */}
              {isOpen && (
                <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-white/50" />
              )}
              {/* Active Indicator glow */}
              {isActive && (
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-[2px] bg-white/40 rounded-full blur-[1px]" />
              )}
            </button>
          );
        })}

        <div className="w-[1px] h-10 bg-white/10 mx-2" />

        {/* Apple/Linear style setting/clock area */}
        <div className="relative flex items-center gap-3 px-2 font-sans text-sm transition-colors">
          <Cpu size={18} className={cpuColor} />
          <span className={`${cpuColor} font-bold`}>{cpuUsage}%</span>

          <AnimatePresence>
            {isCritical && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute bottom-full mb-6 right-0 w-72 bg-red-950/90 backdrop-blur-xl border-2 border-red-500 p-4 rounded-xl shadow-2xl flex items-start gap-3 z-50"
              >
                <AlertTriangle size={24} className="text-red-500 shrink-0 mt-0.5" />
                <div className="text-red-100 flex flex-col gap-1">
                  <span className="font-bold text-red-500">Critical CPU Usage</span>
                  <span className="text-xs opacity-90 leading-relaxed">System resources are fully utilized. You MUST close at least one application.</span>
                </div>
              </motion.div>
            )}

            {isWarning && !warningDismissed && !isCritical && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute bottom-full mb-6 right-0 w-72 bg-orange-950/90 backdrop-blur-xl border border-orange-500 p-4 rounded-xl shadow-2xl flex items-start gap-3 z-50"
              >
                <AlertTriangle size={24} className="text-orange-500 shrink-0 mt-0.5" />
                <div className="text-orange-100 flex flex-col gap-1 w-full relative">
                  <span className="font-bold text-orange-400 pr-6">High CPU Warning</span>
                  <span className="text-xs opacity-90 leading-relaxed pr-2">You have 5 applications open. Consider closing some to improve performance.</span>
                  <button
                    onClick={() => setWarningDismissed(true)}
                    className="absolute top-0 right-0 text-orange-500 hover:text-white transition-colors"
                  >
                    <X size={16} />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
