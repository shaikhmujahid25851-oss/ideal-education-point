'use client';

import { useState } from 'react';
import { instituteConfig } from '@/app/config';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';

export default function AdmissionPage() {
  const [formData, setFormData] = useState({
    studentName: '',
    guardianName: '',
    mobile: '',
    class: '',
    board: 'CBSE',
    subjects: '',
    batch: '',
    mode: 'Offline',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const message = `Hello IDEAL EDUCATION POINT,

I want to enquire about admission.

Student Name: ${formData.studentName}
Guardian Name: ${formData.guardianName}
Mobile Number: ${formData.mobile}
Class/Course: ${formData.class}
Board: ${formData.board}
Subjects: ${formData.subjects}
Preferred Batch: ${formData.batch}
Mode of Learning: ${formData.mode}
Additional Message: ${formData.message}

Please share the admission details.`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `${instituteConfig.whatsappLink}?text=${encodedMessage}`;

    // Explain that we are opening WhatsApp
    alert("You are being redirected to WhatsApp to send your enquiry. Please press Send in the WhatsApp app/web to complete your enquiry.");
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <section className="py-16 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="text-3xl font-bold text-center mb-8 text-primary">Admission Enquiry</h1>
          <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 space-y-4">
            <input type="text" name="studentName" placeholder="Student Full Name" required onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg" />
            <input type="text" name="guardianName" placeholder="Father's / Guardian's Name" required onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg" />
            <input type="tel" name="mobile" placeholder="Student Mobile Number" required onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg" />
            <input type="text" name="class" placeholder="Class / Course Selection" required onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg" />
            <select name="board" onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg">
              <option value="CBSE">CBSE</option>
              <option value="NIOS">NIOS</option>
              <option value="Other">Other</option>
            </select>
            <input type="text" name="subjects" placeholder="Subjects (e.g. Math, Science)" onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg" />
            <input type="text" name="batch" placeholder="Preferred Batch" onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg" />
            <select name="mode" onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg">
              <option value="Offline">Offline</option>
              <option value="Online">Online</option>
            </select>
            <textarea name="message" placeholder="Message or Additional Information" onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg"></textarea>
            <button type="submit" className="w-full bg-primary text-white p-4 rounded-lg font-bold hover:bg-primary-dark transition">Submit Admission Enquiry</button>
          </form>
        </div>
      </section>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
