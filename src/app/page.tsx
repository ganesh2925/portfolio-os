'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import IntroSequence from '@/components/cinematic/IntroSequence';

export default function Home() {
  const router = useRouter();
  
  return (
    <div className="w-full h-screen bg-black overflow-hidden relative">
      <IntroSequence onComplete={() => router.push('/desktop')} />
    </div>
  );
}
