'use client';

import { useState, useEffect } from 'react';
import { instituteConfig } from '@/app/config';

export default function LogoIntro({ onComplete }: { onComplete: () => void }) {
  const [skipped, setSkipped] = useState(false);

  useEffect(() => {
    // Check if intro was already shown in this session
    const hasSeenIntro = sessionStorage.getItem('iep_intro_shown');
    if (hasSeenIntro) {
      onComplete();
      return;
    }

    const timer = setTimeout(() => {
      sessionStorage.setItem('iep_intro_shown', 'true');
      setSkipped(true);
      onComplete();
    }, 3000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  if (skipped) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#001030] flex flex-col items-center justify-center text-white px-4 transition-opacity duration-700">
      <div className="absolute top-6 right-6">
        <button
          onClick={() => {
            sessionStorage.setItem('iep_intro_shown', 'true');
            setSkipped(true);
            onComplete();
          }}
          className="px-4 py-2 text-sm bg-white/10 hover:bg-white/20 text-white rounded-full transition border border-white/20"
        >
          Skip Intro
        </button>
      </div>

      <div className="flex flex-col items-center text-center animate-fade-in space-y-6">
        <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-primary-light to-primary flex items-center justify-center shadow-2xl border-2 border-gold animate-bounce">
          <svg className="w-12 h-12 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
          </svg>
        </div>

        <div>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-2">
            {instituteConfig.name}
          </h1>
          <p className="text-gold text-lg md:text-xl font-medium tracking-wide">
            {instituteConfig.tagline}
          </p>
        </div>

        <div className="w-48 h-1 bg-white/20 rounded-full overflow-hidden">
          <div className="w-full h-full bg-gold animate-pulse"></div>
        </div>
      </div>
    </div>
  );
}
