'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import Link from 'next/link';

export default function ComputerCoursesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <section className="relative bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4">
          <img
            src="/images/computer-courses.jpg"
            alt="Students using computers in computer lab"
            className="w-full h-48 object-cover rounded-xl mb-6 shadow-lg"
          />
          <h1 className="text-4xl font-bold mb-6 text-primary">Computer Courses & Digital Skills</h1>
          <p className="text-gray-600 mb-6">Gain practical digital skills. Basic Computer Course, MS Word, MS Excel, MS PowerPoint, Internet & Email, Typing Practice, Programming Fundamentals, HTML & CSS, and Web Development Basics.</p>
          <Link href="/admission" className="bg-primary text-white font-bold px-6 py-3 rounded-lg inline-block">Join Computer Course</Link>
        </div>
      </section>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
