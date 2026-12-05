'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';

export default function PrivacyPolicyPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-6 text-primary">Privacy Policy</h1>
          <p className="text-gray-600 mb-4">At Ideal Education Point, we value your privacy. We do not store or collect personal data on server databases without your explicit consent.</p>
          <p className="text-gray-600">When you submit our admission enquiry form, information is formatted into a WhatsApp message and transferred directly to WhatsApp on your device. We do not save or harvest your information in third-party tracking databases.</p>
        </div>
      </section>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
