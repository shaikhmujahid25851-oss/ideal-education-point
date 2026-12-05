'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import Link from 'next/link';

export default function SpokenEnglishPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <section className="relative bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4">
          <img
            src="/images/spoken-english.jpg"
            alt="Students practicing English speaking skills"
            className="w-full h-48 object-cover rounded-xl mb-6 shadow-lg"
          />
          <h1 className="text-4xl font-bold mb-6 text-primary">Spoken English & Academic Foundation</h1>
          <p className="text-gray-600 mb-6">Enhance your communication skills with Spoken English, English Grammar, Basic Mathematics, Competitive Exam Foundation, and Study Skills assistance.</p>
          <Link href="/admission" className="bg-primary text-white font-bold px-6 py-3 rounded-lg inline-block">Enquire Now</Link>
        </div>
      </section>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
