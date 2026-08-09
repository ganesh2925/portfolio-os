import Desktop from '@/components/os/Desktop';
import { Suspense } from 'react';

export default function DesktopPage() {
  return (
    <Suspense fallback={<div className="w-full h-screen bg-black" />}>
      <Desktop />
    </Suspense>
  );
}
