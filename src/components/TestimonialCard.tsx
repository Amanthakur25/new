'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  avatar: string;
}

interface TestimonialCardProps {
  testimonial: Testimonial;
  index: number;
}

export default function TestimonialCard({ testimonial, index }: TestimonialCardProps) {
  return (
    <motion.div
      className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
    >
      {/* Quote Icon */}
      <div className="text-blue-500 text-5xl mb-4">❝</div>
      
      {/* Testimonial Content */}
      <p className="text-gray-600 text-lg mb-6 leading-relaxed italic">
        {testimonial.content}
      </p>
      
      {/* Author Info */}
      <div className="flex items-center space-x-4">
        <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-blue-600">
          <Image
            src={testimonial.avatar || '/images/avatar-placeholder.jpg'}
            alt={testimonial.name}
            fill
            className="object-cover"
            unoptimized
          />
        </div>
        <div>
          <h4 className="text-gray-900 font-serif font-bold text-lg">{testimonial.name}</h4>
          <p className="text-blue-600 text-sm">{testimonial.role}</p>
        </div>
      </div>
      
      {/* Rating Stars */}
      <div className="flex mt-4">
        {[...Array(5)].map((_, i) => (
          <svg
            key={i}
            className="w-5 h-5 text-blue-500 fill-current"
            viewBox="0 0 24 24"
          >
            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
          </svg>
        ))}
      </div>
    </motion.div>
  );
}