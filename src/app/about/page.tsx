'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#2D0A0A] via-[#1A0606] to-[#0D1B0A]">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20">
        <div className="container mx-auto px-6">
          <motion.div 
            className="text-center max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6">
              Our <span className="text-amber-500">Legacy</span>
            </h1>
            <p className="text-xl text-gray-300">
              Three generations of culinary excellence preserving Gujarat&apos;s rich farsan heritage
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-serif font-bold text-white mb-6">
                The Panchal Family Legacy
              </h2>
              <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                Founded in 1952 by Shri Kalyanji Panchal, our journey began in a small kitchen 
                in Vadodara with a vision to preserve the authentic flavors of Gujarati cuisine. 
                What started as a humble endeavor has now blossomed into a legacy spanning 
                three generations.
              </p>
              <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                Today, we continue to honor our grandfather&apos;s commitment to quality and 
                tradition while embracing modern techniques to ensure consistency and freshness. 
                Every recipe tells a story, every ingredient carries a memory, and every bite 
                connects you to our rich heritage.
              </p>
              <div className="flex items-center gap-4 mt-8">
                <div className="w-12 h-12 rounded-full bg-amber-600 flex items-center justify-center">
                  <span className="text-white font-serif font-bold text-xl">70+</span>
                </div>
                <p className="text-gray-300">Years of combined family expertise</p>
              </div>
            </motion.div>

            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/about-family.jpg"
                  alt="Panchal Family"
                  width={600}
                  height={500}
                  className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A0606]/70 to-transparent"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gradient-to-r from-[#1A0606] to-[#0D1B0A]">
        <div className="container mx-auto px-6">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-serif font-bold text-white mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Principles that guide every aspect of our craft
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Authenticity",
                description: "We preserve traditional recipes passed down through generations, ensuring every bite carries the genuine taste of Gujarat.",
                icon: "🏛️"
              },
              {
                title: "Quality",
                description: "Only the finest ingredients sourced directly from trusted local farmers make their way into our kitchens.",
                icon: "⭐"
              },
              {
                title: "Craftsmanship",
                description: "Each product is handcrafted with meticulous attention to detail, honoring time-tested techniques and modern precision.",
                icon: "🔨"
              }
            ].map((value, index) => (
              <motion.div
                key={index}
                className="bg-gradient-to-br from-[#2D0A0A] to-[#1A0606] rounded-2xl p-8 border border-amber-900/30"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <div className="text-5xl mb-6">{value.icon}</div>
                <h3 className="text-2xl font-serif font-bold text-white mb-4">{value.title}</h3>
                <p className="text-gray-300 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Craft Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              className="relative order-2 lg:order-1"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/about-craft.jpg"
                  alt="Traditional Craft"
                  width={600}
                  height={500}
                  className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A0606]/70 to-transparent"></div>
              </div>
            </motion.div>

            <motion.div
              className="order-1 lg:order-2"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h2 className="text-4xl font-serif font-bold text-white mb-6">
                Traditional Craft, Modern Excellence
              </h2>
              <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                We bridge the gap between cherished traditions and contemporary standards. 
                Our master craftsmen combine ancestral wisdom with state-of-the-art facilities 
                to deliver products that exceed expectations.
              </p>
              <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                From sourcing premium ingredients to perfecting cooking techniques, every step 
                follows rigorous quality protocols while maintaining the soul of traditional 
                Gujarati cuisine.
              </p>
              
              <div className="space-y-4">
                {[
                  "Small batch production for consistent quality",
                  "Temperature-controlled storage and packaging",
                  "Regular quality checks at every stage",
                  "Eco-friendly and sustainable practices"
                ].map((feature, index) => (
                  <motion.div 
                    key={index}
                    className="flex items-center gap-3"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                    <span className="text-gray-300">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-20 bg-gradient-to-r from-[#0D1B0A] to-[#1A0606]">
        <div className="container mx-auto px-6">
          <motion.div 
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-serif font-bold text-white mb-8">
              Our Philosophy
            </h2>
            <blockquote className="text-2xl text-gray-300 italic leading-relaxed mb-8">
              &quot;Food is not just sustenance; it is culture, memory, and love. 
              We believe in preserving the stories behind every recipe and sharing 
              them with families across the world.&quot;
            </blockquote>
            <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-amber-700 mx-auto rounded-full"></div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}