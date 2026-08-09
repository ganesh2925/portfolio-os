'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import IntroSequence from './IntroSequence';
import Desktop from '../os/Desktop';

// We manage the high-level states here
// 0: Loading
// 1: Cinematic Intro Text
// 2: 3D Earth Zoom
// 3: 3D Desk
// 4: OS Desktop
// 5: Universe Mode

export default function Journey() {
  const [stage, setStage] = useState(1);

  return (
    <div className="w-full h-screen bg-black overflow-hidden relative">
      <AnimatePresence mode="wait">
        {stage === 1 && (
          <IntroSequence key="intro" onComplete={() => setStage(4)} />
        )}

        {/* For now, bypassing the complex 3D procedural scenes until next iteration, jumping straight to Desktop */}
        {stage === 4 && (
          <motion.div
            key="desktop"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
            className="w-full h-full"
          >
            <Desktop />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
