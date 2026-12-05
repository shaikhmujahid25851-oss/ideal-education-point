'use client';

import { useState } from 'react';
import { instituteConfig, coursesData, faqsData } from '@/app/config';
import Link from 'next/link';
import { GraduationCap, BookOpen, Laptop, Award, CheckCircle2, MessageSquare, ArrowRight, Star, Users, Target, Clock, ShieldCheck } from 'lucide-react';

export default function HomeClient() {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-dark via-primary to-primary-light text-white py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-gold text-sm font-semibold border border-white/20">
                <Star className="w-4 h-4 fill-current" /> {instituteConfig.category}
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
                Build Your Future With <span className="text-gold">Quality Education</span>
              </h1>
              <p className="text-lg sm:text-xl text-gray-200 max-w-2xl leading-relaxed">
                Empowering students with expert CBSE tuition, NIOS open schooling guidance, professional computer courses, and spoken English at <span className="text-white font-bold">{instituteConfig.name}</span>.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
                <Link
                  href="/admission"
                  className="w-full sm:w-auto bg-gold hover:bg-yellow-500 text-primary-dark font-extrabold px-8 py-4 rounded-xl shadow-xl hover:shadow-2xl transition flex items-center justify-center gap-2 text-base"
                >
                  Apply for Admission <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/courses"
                  className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white font-bold px-8 py-4 rounded-xl backdrop-blur transition border border-white/20 text-center text-base"
                >
                  Explore Courses
                </Link>
                <a
                  href={`${instituteConfig.whatsappLink}?text=${encodeURIComponent("Hello Ideal Education Point, I want to enquire about courses and admissions.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-500 text-white font-bold px-8 py-4 rounded-xl shadow-xl transition flex items-center justify-center gap-2 text-base"
                >
                  <MessageSquare className="w-5 h-5" /> WhatsApp Enquiry
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto w-full max-w-md lg:max-w-none rounded-3xl overflow-hidden shadow-2xl border-4 border-gold/40">
                <img
                  src="/images/hero-students.jpg"
                  alt="Students studying in classroom at Ideal Education Point"
                  className="w-full h-[400px] sm:h-[450px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/80 via-transparent to-transparent flex items-end p-6">
                  <div className="text-white">
                    <p className="text-gold font-bold text-sm">EXCELLENCE IN TEACHING</p>
                    <p className="text-xl font-extrabold">{instituteConfig.tagline}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights / Features Banner */}
      <section className="bg-white py-12 border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="flex items-start space-x-4 p-4 rounded-2xl bg-gray-50 border border-gray-100">
              <div className="w-12 h-12 rounded-xl bg-primary text-gold flex items-center justify-center shrink-0">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">CBSE School Tuition</h3>
                <p className="text-sm text-gray-600">Classes 1 to 12 across all major academic streams.</p>
              </div>
            </div>

            <div className="flex items-start space-x-4 p-4 rounded-2xl bg-gray-50 border border-gray-100">
              <div className="w-12 h-12 rounded-xl bg-primary text-gold flex items-center justify-center shrink-0">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">NIOS Open Schooling</h3>
                <p className="text-sm text-gray-600">Secondary & Senior Secondary expert guidance.</p>
              </div>
            </div>

            <div className="flex items-start space-x-4 p-4 rounded-2xl bg-gray-50 border border-gray-100">
              <div className="w-12 h-12 rounded-xl bg-primary text-gold flex items-center justify-center shrink-0">
                <Laptop className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">Computer Courses</h3>
                <p className="text-sm text-gray-600">Basic computers, MS Office & digital skills.</p>
              </div>
            </div>

            <div className="flex items-start space-x-4 p-4 rounded-2xl bg-gray-50 border border-gray-100">
              <div className="w-12 h-12 rounded-xl bg-primary text-gold flex items-center justify-center shrink-0">
                <MessageSquare className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">Instant WhatsApp</h3>
                <p className="text-sm text-gray-600">Direct admission enquiries on +91 8287442290.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Course Categories Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-primary font-bold tracking-wider uppercase text-sm bg-primary/10 px-4 py-1.5 rounded-full">
              Our Educational Offerings
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900">
              Comprehensive Courses For Every Student
            </h2>
            <p className="text-gray-600 text-base sm:text-lg">
              Explore our structured coaching programs designed to foster academic excellence, skill development, and career readiness.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {coursesData.map((course) => (
              <div key={course.id} className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 flex flex-col border border-gray-100 group">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <span className="absolute top-4 left-4 bg-primary text-gold text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    {course.category}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary transition">
                      {course.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {course.description}
                    </p>
                    <ul className="space-y-1.5 pt-2">
                      {course.features.slice(0, 3).map((feat, idx) => (
                        <li key={idx} className="text-xs text-gray-700 flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-3">
                    <Link
                      href={course.link}
                      className="text-primary hover:text-primary-dark font-bold text-sm flex items-center gap-1"
                    >
                      View Details <ArrowRight className="w-4 h-4" />
                    </Link>
                    <a
                      href={`${instituteConfig.whatsappLink}?text=${encodeURIComponent(`Hello Ideal Education Point, I want to enquire about ${course.title}. Please share details.`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-green-600 hover:bg-green-500 text-white p-2 rounded-xl transition"
                      title="Enquire on WhatsApp"
                    >
                      <MessageSquare className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-8 py-4 rounded-xl shadow-lg transition"
            >
              View All Courses & Subjects <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <span className="text-primary font-bold tracking-wider uppercase text-sm bg-primary/10 px-4 py-1.5 rounded-full">
                Why Ideal Education Point
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-gray-900 leading-tight">
                Dedicated To Quality Learning & Student Success
              </h2>
              <p className="text-gray-600 leading-relaxed">
                At <span className="font-bold text-gray-900">{instituteConfig.name}</span>, we provide structured academic guidance, individual attention, and a supportive learning environment that empowers students to achieve their highest potential.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0 font-bold">
                    ✓
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">Experienced Faculty & Guidance</h3>
                    <p className="text-sm text-gray-600">Professional educators focused on conceptual clarity and exam success.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0 font-bold">
                    ✓
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">Flexible Batches & Learning Modes</h3>
                    <p className="text-sm text-gray-600">Choose between offline classroom coaching and online support.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0 font-bold">
                    ✓
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">Direct WhatsApp Admission Support</h3>
                    <p className="text-sm text-gray-600">Quick and transparent communication directly with institute management.</p>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <Link
                  href="/admission"
                  className="bg-primary hover:bg-primary-dark text-white font-bold px-8 py-4 rounded-xl shadow-lg transition inline-flex items-center gap-2"
                >
                  Enquire Now on WhatsApp <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-3xl overflow-hidden shadow-xl h-64">
                  <img
                    src="/images/teacher-explaining.jpg"
                    alt="Teacher explaining lesson to students in coaching class"
                    className="w-full h-full object-cover hover:scale-105 transition duration-500"
                  />
                </div>
                <div className="rounded-3xl overflow-hidden shadow-xl h-48 bg-primary text-white p-6 flex flex-col justify-center">
                  <span className="text-gold font-bold text-3xl mb-1">CBSE & NIOS</span>
                  <p className="text-sm text-gray-200">Complete curriculum coverage for school students & open schoolers.</p>
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="rounded-3xl overflow-hidden shadow-xl h-48 bg-gold text-primary-dark p-6 flex flex-col justify-center">
                  <span className="font-extrabold text-3xl mb-1">Computer Lab</span>
                  <p className="text-sm font-medium">Hands-on practical training with modern computer skills.</p>
                </div>
                <div className="rounded-3xl overflow-hidden shadow-xl h-64">
                  <img
                    src="/images/computer-lab.jpg"
                    alt="Students practicing computer skills in computer lab"
                    className="w-full h-full object-cover hover:scale-105 transition duration-500"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Admission Process Section */}
      <section className="py-20 bg-gray-50 border-t border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-primary font-bold tracking-wider uppercase text-sm bg-primary/10 px-4 py-1.5 rounded-full">
              Simple Steps
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900">
              How Admission Enquiry Works
            </h2>
            <p className="text-gray-600 text-base sm:text-lg">
              Getting started at {instituteConfig.name} is quick and straightforward.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 text-center space-y-4 relative">
              <div className="w-16 h-16 rounded-2xl bg-primary text-gold text-2xl font-black flex items-center justify-center mx-auto shadow-md">
                1
              </div>
              <h3 className="text-xl font-bold text-gray-900">Fill Enquiry Form</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Provide student details, class, preferred board (CBSE/NIOS), and courses of interest in our online admission form.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 text-center space-y-4 relative">
              <div className="w-16 h-16 rounded-2xl bg-primary text-gold text-2xl font-black flex items-center justify-center mx-auto shadow-md">
                2
              </div>
              <h3 className="text-xl font-bold text-gray-900">Connect on WhatsApp</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Clicking submit instantly opens WhatsApp with all your admission details pre-filled, addressed directly to +91 8287442290.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 text-center space-y-4 relative">
              <div className="w-16 h-16 rounded-2xl bg-primary text-gold text-2xl font-black flex items-center justify-center mx-auto shadow-md">
                3
              </div>
              <h3 className="text-xl font-bold text-gray-900">Counseling & Batch Allocation</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Our team reviews your inquiry, discusses batch timings and fee details on WhatsApp or in person, and finalizes admission.
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/admission"
              className="bg-gold hover:bg-yellow-500 text-primary-dark font-extrabold px-8 py-4 rounded-xl shadow-xl transition inline-flex items-center gap-2"
            >
              Fill Admission Enquiry Form Now <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <span className="text-primary font-bold tracking-wider uppercase text-sm bg-primary/10 px-4 py-1.5 rounded-full">
              Got Questions?
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-600">
              Find answers to common queries regarding admissions, courses, and schedules.
            </p>
          </div>

          <div className="space-y-4">
            {faqsData.map((faq, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-2xl border border-gray-200 overflow-hidden transition"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-4 text-left font-bold text-gray-900 flex justify-between items-center gap-4 focus:outline-none"
                >
                  <span className="text-base sm:text-lg">{faq.question}</span>
                  <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 font-bold text-xl">
                    {activeFaq === index ? '−' : '+'}
                  </span>
                </button>
                {activeFaq === index && (
                  <div className="px-6 pb-6 text-gray-600 text-sm sm:text-base leading-relaxed border-t border-gray-200 pt-4">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-600 mb-4">Have more questions? Reach out to us directly.</p>
            <a
              href={instituteConfig.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white font-bold px-6 py-3 rounded-xl shadow transition"
            >
              <MessageSquare className="w-5 h-5" /> Ask on WhatsApp: {instituteConfig.whatsappNumber}
            </a>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-gradient-to-r from-primary-dark via-primary to-primary-light py-16 text-white text-center px-4 relative overflow-hidden">
        <div className="max-w-4xl mx-auto space-y-6 relative z-10">
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
            Ready to Excel in Your Studies?
          </h2>
          <p className="text-gray-200 text-lg max-w-2xl mx-auto leading-relaxed">
            Join <span className="text-gold font-bold">{instituteConfig.name}</span> today and take the first step towards a bright academic future.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <Link
              href="/admission"
              className="bg-gold hover:bg-yellow-500 text-primary-dark font-extrabold px-8 py-4 rounded-xl shadow-xl transition"
            >
              Apply for Admission
            </Link>
            <a
              href={instituteConfig.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 hover:bg-green-500 text-white font-extrabold px-8 py-4 rounded-xl shadow-xl transition flex items-center gap-2"
            >
              <MessageSquare className="w-5 h-5" /> WhatsApp Enquiry
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
