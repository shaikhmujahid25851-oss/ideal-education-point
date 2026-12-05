'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { instituteConfig } from '@/app/config';
import { MapPin, Phone, Mail, Clock, MessageSquare } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-8 text-center text-primary">Contact Us</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <MapPin className="text-primary w-6 h-6" />
                <p>{instituteConfig.address}</p>
              </div>
              <div className="flex items-center gap-4">
                <Phone className="text-primary w-6 h-6" />
                <p>{instituteConfig.whatsappNumber}</p>
              </div>
              <div className="flex items-center gap-4">
                <Mail className="text-primary w-6 h-6" />
                <p>{instituteConfig.email}</p>
              </div>
              <div className="flex items-center gap-4">
                <Clock className="text-primary w-6 h-6" />
                <p>{instituteConfig.workingHours}</p>
              </div>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 flex flex-col justify-center items-center text-center space-y-4">
              <MessageSquare className="text-green-600 w-12 h-12" />
              <h3 className="font-bold text-xl">Need Immediate Assistance?</h3>
              <p>Click below to chat with us on WhatsApp</p>
              <a href={instituteConfig.whatsappLink} target="_blank" rel="noopener noreferrer" className="bg-green-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-green-500">Chat Now</a>
            </div>
          </div>
        </div>
      </section>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
