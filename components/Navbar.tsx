'use client';

import { useState } from 'react';
import Link from 'next/link';
import { instituteConfig } from '@/app/config';
import { Menu, X, Phone, MessageSquare, BookOpen, GraduationCap, Laptop, Award, ChevronDown } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-primary text-white shadow-md">
      {/* Top bar */}
      <div className="bg-primary-dark py-1.5 px-4 text-xs md:text-sm border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center space-x-4">
            <span className="flex items-center gap-1 text-gold">
              <Phone className="w-3.5 h-3.5" /> WhatsApp Enquiries: {instituteConfig.whatsappNumber}
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <span>{instituteConfig.category}</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-gold to-yellow-600 flex items-center justify-center shadow-lg group-hover:scale-105 transition">
              <GraduationCap className="w-6 h-6 text-primary-dark" />
            </div>
            <div>
              <span className="text-lg md:text-xl font-extrabold tracking-tight block text-white leading-tight">
                {instituteConfig.name}
              </span>
              <span className="text-xs text-gold font-medium tracking-wider block">
                LEARN TODAY. LEAD TOMORROW.
              </span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-8">
            <Link href="/" className="hover:text-gold transition font-medium">Home</Link>
            <Link href="/about" className="hover:text-gold transition font-medium">About Us</Link>

            {/* Courses Dropdown */}
            <div className="relative group">
              <button
                className="flex items-center gap-1 hover:text-gold transition font-medium py-2"
                onMouseEnter={() => setDropdownOpen(true)}
                onClick={() => setDropdownOpen(!dropdownOpen)}
              >
                Courses <ChevronDown className="w-4 h-4" />
              </button>

              <div
                className={`absolute top-full left-0 w-64 bg-white text-gray-900 shadow-xl rounded-xl py-3 border border-gray-100 transition-all duration-200 ${dropdownOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'}`}
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <Link href="/courses" className="block px-4 py-2 hover:bg-primary/5 hover:text-primary font-medium">All Courses</Link>
                <Link href="/courses/cbse-tuition" className="block px-4 py-2 hover:bg-primary/5 hover:text-primary">CBSE School Tuition (1-12)</Link>
                <Link href="/courses/nios-education" className="block px-4 py-2 hover:bg-primary/5 hover:text-primary">NIOS Open Schooling</Link>
                <Link href="/courses/computer-courses" className="block px-4 py-2 hover:bg-primary/5 hover:text-primary">Computer Courses & MS Office</Link>
                <Link href="/courses/spoken-english" className="block px-4 py-2 hover:bg-primary/5 hover:text-primary">Spoken English & Foundation</Link>
              </div>
            </div>

            <Link href="/admission" className="hover:text-gold transition font-medium">Admission</Link>
            <Link href="/faqs" className="hover:text-gold transition font-medium">FAQs</Link>
            <Link href="/contact" className="hover:text-gold transition font-medium">Contact Us</Link>
          </div>

          {/* Action Button */}
          <div className="hidden lg:flex items-center space-x-3">
            <Link
              href="/admission"
              className="bg-gold hover:bg-yellow-500 text-primary-dark font-bold px-5 py-2.5 rounded-xl shadow-lg hover:shadow-xl transition flex items-center gap-2"
            >
              Apply Now
            </Link>
            <a
              href={instituteConfig.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 hover:bg-green-500 text-white p-2.5 rounded-xl shadow-lg transition flex items-center justify-center"
              title="Chat on WhatsApp"
            >
              <MessageSquare className="w-5 h-5" />
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center space-x-2">
            <a
              href={instituteConfig.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 text-white p-2 rounded-lg"
            >
              <MessageSquare className="w-5 h-5" />
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-gold focus:outline-none p-2"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-primary-dark border-t border-white/10 px-4 pt-4 pb-6 space-y-3">
          <Link href="/" onClick={() => setIsOpen(false)} className="block py-2 hover:text-gold font-medium">Home</Link>
          <Link href="/about" onClick={() => setIsOpen(false)} className="block py-2 hover:text-gold font-medium">About Us</Link>
          <Link href="/courses" onClick={() => setIsOpen(false)} className="block py-2 hover:text-gold font-medium">All Courses</Link>
          <Link href="/courses/cbse-tuition" onClick={() => setIsOpen(false)} className="block py-2 pl-4 text-sm text-gray-300 hover:text-gold">↳ CBSE School Tuition</Link>
          <Link href="/courses/nios-education" onClick={() => setIsOpen(false)} className="block py-2 pl-4 text-sm text-gray-300 hover:text-gold">↳ NIOS Education</Link>
          <Link href="/courses/computer-courses" onClick={() => setIsOpen(false)} className="block py-2 pl-4 text-sm text-gray-300 hover:text-gold">↳ Computer Courses</Link>
          <Link href="/courses/spoken-english" onClick={() => setIsOpen(false)} className="block py-2 pl-4 text-sm text-gray-300 hover:text-gold">↳ Spoken English</Link>
          <Link href="/admission" onClick={() => setIsOpen(false)} className="block py-2 hover:text-gold font-medium">Admission Enquiry</Link>
          <Link href="/faqs" onClick={() => setIsOpen(false)} className="block py-2 hover:text-gold font-medium">FAQs</Link>
          <Link href="/contact" onClick={() => setIsOpen(false)} className="block py-2 hover:text-gold font-medium">Contact Us</Link>
          <div className="pt-2">
            <Link
              href="/admission"
              onClick={() => setIsOpen(false)}
              className="w-full text-center block bg-gold text-primary-dark font-bold py-3 rounded-xl shadow"
            >
              Apply for Admission
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
