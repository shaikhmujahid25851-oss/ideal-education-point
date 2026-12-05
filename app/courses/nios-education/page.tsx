'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import Link from 'next/link';

export default function NIOSEducationPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <section className="relative bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4">
          <img
            src="/images/nios-education.jpg"
            alt="Students studying for NIOS open schooling"
            className="w-full h-48 object-cover rounded-xl mb-6 shadow-lg"
          />
          <h1 className="text-4xl font-bold mb-6 text-primary">NIOS Open Schooling Guidance</h1>
          <p className="text-gray-600 mb-6">Expert guidance for NIOS Secondary Course (Class 10) and Senior Secondary Course (Class 12). Subject-wise coaching, assignment (TMA) assistance, practical exam prep, and examination guidance.</p>
          <div className="p-4 bg-yellow-50 border border-yellow-200 text-yellow-800 rounded-lg mb-8 text-sm">
            Note: NIOS admission, subject availability and examination rules are governed by NIOS. We provide coaching and guidance support.
          </div>
          <Link href="/admission" className="bg-primary text-white font-bold px-6 py-3 rounded-lg inline-block">Enquire for NIOS Guidance</Link>
        </div>
      </section>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
