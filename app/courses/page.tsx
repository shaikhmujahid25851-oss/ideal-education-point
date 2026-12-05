'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { coursesData } from '@/app/config';
import Link from 'next/link';

export default function CoursesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-12 text-center text-primary">Our Courses</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {coursesData.map((course) => (
              <div key={course.id} className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 flex flex-col">
                <img src={course.image} alt={course.title} className="w-full h-40 object-cover rounded-lg mb-4" />
                <h3 className="font-bold text-xl mb-2">{course.title}</h3>
                <p className="text-gray-600 text-sm mb-4 flex-1">{course.description}</p>
                <Link href={course.link} className="bg-primary text-white text-center py-2 rounded-lg font-bold hover:bg-primary-dark">View Details</Link>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
