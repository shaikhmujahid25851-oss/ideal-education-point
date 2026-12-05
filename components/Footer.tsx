import Link from 'next/link';
import { instituteConfig } from '@/app/config';
import { GraduationCap, Phone, MessageSquare, MapPin, Mail, Clock, ShieldCheck, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary-dark text-white border-t border-white/10 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Col 1 */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gold flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-primary-dark" />
              </div>
              <span className="text-lg font-extrabold tracking-tight">
                {instituteConfig.name}
              </span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              {instituteConfig.tagline} Professional tuition classes, school education, NIOS open schooling, and computer courses designed for academic excellence.
            </p>
            <div className="pt-2">
              <a
                href={instituteConfig.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow transition"
              >
                <MessageSquare className="w-4 h-4" /> WhatsApp: {instituteConfig.whatsappNumber}
              </a>
            </div>
          </div>

          {/* Col 2 */}
          <div>
            <h3 className="text-gold font-bold text-base mb-4 tracking-wider uppercase">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/" className="text-gray-300 hover:text-gold transition">Home</Link></li>
              <li><Link href="/about" className="text-gray-300 hover:text-gold transition">About Us</Link></li>
              <li><Link href="/courses" className="text-gray-300 hover:text-gold transition">All Courses</Link></li>
              <li><Link href="/admission" className="text-gray-300 hover:text-gold transition">Admission Enquiry</Link></li>
              <li><Link href="/faqs" className="text-gray-300 hover:text-gold transition">Frequently Asked Questions</Link></li>
              <li><Link href="/contact" className="text-gray-300 hover:text-gold transition">Contact & Location</Link></li>
              <li><Link href="/privacy-policy" className="text-gray-300 hover:text-gold transition">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h3 className="text-gold font-bold text-base mb-4 tracking-wider uppercase">Our Courses</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/courses/cbse-tuition" className="text-gray-300 hover:text-gold transition">CBSE School Tuition (Class 1-12)</Link></li>
              <li><Link href="/courses/nios-education" className="text-gray-300 hover:text-gold transition">NIOS Open Schooling (10th & 12th)</Link></li>
              <li><Link href="/courses/computer-courses" className="text-gray-300 hover:text-gold transition">Computer Courses & MS Office</Link></li>
              <li><Link href="/courses/spoken-english" className="text-gray-300 hover:text-gold transition">Spoken English & Grammar</Link></li>
              <li><Link href="/admission" className="text-gray-300 hover:text-gold transition font-medium text-gold">→ Apply For Admission</Link></li>
            </ul>
          </div>

          {/* Col 4 */}
          <div>
            <h3 className="text-gold font-bold text-base mb-4 tracking-wider uppercase">Contact & Info</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <span>{instituteConfig.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-5 h-5 text-gold shrink-0" />
                <span>{instituteConfig.whatsappNumber}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-5 h-5 text-gold shrink-0" />
                <span>{instituteConfig.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <span>{instituteConfig.workingHours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-400 gap-4">
          <p>© {new Date().getFullYear()} {instituteConfig.name}. All rights reserved.</p>
          <div className="flex space-x-6">
            <Link href="/privacy-policy" className="hover:text-gold transition">Privacy Policy</Link>
            <Link href="/contact" className="hover:text-gold transition">Support</Link>
            <Link href="/admission" className="hover:text-gold transition">Admission</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
