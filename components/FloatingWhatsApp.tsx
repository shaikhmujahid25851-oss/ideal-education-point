import Link from 'next/link';
import { instituteConfig } from '@/app/config';
import { MessageSquare } from 'lucide-react';

export default function FloatingWhatsApp() {
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <a
        href={`${instituteConfig.whatsappLink}?text=${encodeURIComponent("Hello Ideal Education Point, I would like to enquire about admissions and courses.")}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white font-bold p-3.5 sm:px-5 sm:py-3.5 rounded-full shadow-2xl transition transform hover:scale-105 border-2 border-white"
        title="Chat on WhatsApp"
      >
        <MessageSquare className="w-6 h-6 fill-current" />
        <span className="hidden sm:inline text-sm tracking-wide">WhatsApp Enquiry</span>
      </a>
    </div>
  );
}
