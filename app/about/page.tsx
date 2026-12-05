'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { instituteConfig } from '@/app/config';
import Link from 'next/link';
import { GraduationCap, ShieldCheck, Target, Users, BookOpen, MessageSquare, CheckCircle2, ArrowRight } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      {/* Hero Header */}
      <section className="bg-gradient-to-br from-primary-dark via-primary to-primary-light text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-gold font-bold tracking-wider uppercase text-sm bg-white/10 px-4 py-1.5 rounded-full border border-white/20">
            About Our Institute
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight">
            Welcome To <span className="text-gold">{instituteConfig.name}</span>
          </h1>
          <p className="text-gray-200 text-lg max-w-2xl mx-auto leading-relaxed">
            {instituteConfig.category}. Dedicated to delivering quality education, structured coaching, and holistic academic growth.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-primary font-bold tracking-wider uppercase text-sm bg-primary/10 px-4 py-1.5 rounded-full">
                Who We Are
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-gray-900 leading-tight">
                Empowering Students Through Excellence in Teaching
              </h2>
              <p className="text-gray-600 leading-relaxed text-base sm:text-lg">
                <span className="font-bold text-gray-900">{instituteConfig.name}</span> is a premier professional education institute offering comprehensive tuition classes, school education support, NIOS open schooling guidance, and career-enhancing computer courses.
              </p>
              <p className="text-gray-600 leading-relaxed text-base">
                Our educational philosophy is rooted in building deep conceptual understanding rather than rote memorization. We provide individualized attention, regular progress assessments, and a supportive environment where students feel confident to ask questions and explore their potential.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                  <h3 className="font-bold text-primary text-xl mb-1">CBSE & NIOS</h3>
                  <p className="text-xs text-gray-600">Complete curriculum & exam guidance for school & open school students.</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                  <h3 className="font-bold text-primary text-xl mb-1">Computer Skills</h3>
                  <p className="text-xs text-gray-600">Practical computer training from basics to programming & web development.</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-gold/40">
                <img
                  src="/images/about-classroom.jpg"
                  alt="Teacher in classroom at Ideal Education Point"
                  className="w-full h-[450px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/80 via-transparent to-transparent flex items-end p-8">
                  <div className="text-white">
                    <p className="text-gold font-bold text-sm">LEARN TODAY. LEAD TOMORROW.</p>
                    <p className="text-2xl font-black">{instituteConfig.name}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50 border-t border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white p-10 rounded-3xl shadow-xl border border-gray-100 space-y-6">
              <div className="w-14 h-14 rounded-2xl bg-primary text-gold flex items-center justify-center font-black text-2xl shadow-md">
                🎯
              </div>
              <h3 className="text-2xl font-black text-gray-900">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To provide accessible, high-quality education and structured coaching that equips students with essential academic knowledge, critical thinking skills, and technical proficiency to excel in school examinations and future careers.
              </p>
              <ul className="space-y-2 pt-2">
                <li className="text-sm text-gray-700 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary" /> Focus on fundamental conceptual clarity
                </li>
                <li className="text-sm text-gray-700 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary" /> Individual mentorship and doubt resolution
                </li>
                <li className="text-sm text-gray-700 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary" /> Transparent communication with parents
                </li>
              </ul>
            </div>

            <div className="bg-white p-10 rounded-3xl shadow-xl border border-gray-100 space-y-6">
              <div className="w-14 h-14 rounded-2xl bg-primary text-gold flex items-center justify-center font-black text-2xl shadow-md">
                🚀
              </div>
              <h3 className="text-2xl font-black text-gray-900">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To be a trusted and leading educational institute known for academic excellence, professional integrity, and dedicated student support, preparing confident learners ready to lead tomorrow.
              </p>
              <ul className="space-y-2 pt-2">
                <li className="text-sm text-gray-700 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary" /> Comprehensive coaching across diverse streams
                </li>
                <li className="text-sm text-gray-700 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary" /> Integration of digital skills and modern learning
                </li>
                <li className="text-sm text-gray-700 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary" /> Fostering discipline, confidence, and ethics
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Why Enquire With Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          <div className="max-w-3xl mx-auto space-y-4">
            <span className="text-primary font-bold tracking-wider uppercase text-sm bg-primary/10 px-4 py-1.5 rounded-full">
              Trust & Transparency
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900">
              Why Students Can Enquire With Us
            </h2>
            <p className="text-gray-600">
              We maintain complete transparency in our fee structures, batch sizes, and coaching methodologies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-primary text-gold flex items-center justify-center font-bold">
                ✓
              </div>
              <h3 className="text-xl font-bold text-gray-900">Transparent Guidance</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Clear and honest counseling on course selection, syllabus requirements, and examination guidelines for both CBSE and NIOS.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-primary text-gold flex items-center justify-center font-bold">
                ✓
              </div>
              <h3 className="text-xl font-bold text-gray-900">Direct WhatsApp Access</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Connect instantly with institute management via WhatsApp at +91 8287442290 for quick responses to all your admission queries.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-primary text-gold flex items-center justify-center font-bold">
                ✓
              </div>
              <h3 className="text-xl font-bold text-gray-900">Individual Attention</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Optimized batch sizes ensure every student receives personal guidance, regular doubt clearance, and tailored feedback.
              </p>
            </div>
          </div>

          <div className="pt-8">
            <Link
              href="/admission"
              className="bg-gold hover:bg-yellow-500 text-primary-dark font-extrabold px-8 py-4 rounded-xl shadow-xl transition inline-flex items-center gap-2"
            >
              Apply for Admission Now <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
