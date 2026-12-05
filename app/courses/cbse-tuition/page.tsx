'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { instituteConfig } from '@/app/config';
import Link from 'next/link';

export default function CBSETuitionPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <section className="relative bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4">
          <img
            src="/images/cbse-tuition.jpg"
            alt="Students studying in CBSE coaching class"
            className="w-full h-48 object-cover rounded-xl mb-6 shadow-lg"
          />
          <h1 className="text-4xl font-bold mb-6 text-primary">CBSE School Tuition</h1>
          <p className="text-gray-600 mb-6">Comprehensive tuition for Classes 1 to 12. We cover Mathematics, Science, English, Hindi, Social Science, Physics, Chemistry, Biology, Accountancy, Business Studies, Economics and more.</p>
          <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 mb-8">
            <h3 className="font-bold text-xl mb-4">Classes Offered:</h3>
            <ul className="list-disc pl-5 space-y-2">
              <li>Classes 1 to 5</li>
              <li>Classes 6 to 8</li>
              <li>Classes 9 to 10</li>
              <li>Classes 11 to 12</li>
            </ul>
          </div>
          <Link href="/admission" className="bg-primary text-white font-bold px-6 py-3 rounded-lg inline-block">Apply for Admission</Link>
        </div>
      </section>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
