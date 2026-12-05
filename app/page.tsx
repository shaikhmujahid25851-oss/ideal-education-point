'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import LogoIntro from '@/components/LogoIntro';
import HomeClient from './HomeClient';

export default function Page() {
  const [introDone, setIntroDone] = useState(false);

  return (
    <>
      <LogoIntro onComplete={() => setIntroDone(true)} />
      <Navbar />
      <main className="flex-1">
        <HomeClient />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
