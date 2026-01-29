'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#2D0A0A] via-[#1A0606] to-[#0D1B0A]">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16">
        <div className="container mx-auto px-6">
          <motion.div 
            className="text-center max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6">
              Get In <span className="text-amber-500">Touch</span>
            </h1>
            <p className="text-xl text-gray-300">
              We&apos;d love to hear from you. Reach out for orders, inquiries, or to learn more about our heritage.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="py-10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: MapPin,
                title: "Visit Us",
                content: "123 Heritage Street, Vadodara, Gujarat 390001",
                delay: 0
              },
              {
                icon: Phone,
                title: "Call Us",
                content: "+91 98765 43210",
                delay: 0.1
              },
              {
                icon: Mail,
                title: "Email Us",
                content: "info@panchalsfarsan.com",
                delay: 0.2
              },
              {
                icon: Clock,
                title: "Working Hours",
                content: "Mon-Sat: 9AM - 8PM, Sun: 10AM - 6PM",
                delay: 0.3
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                className="bg-gradient-to-br from-[#2D0A0A] to-[#1A0606] rounded-2xl p-8 text-center border border-amber-900/30"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: item.delay }}
                whileHover={{ y: -10 }}
              >
                <div className="w-16 h-16 bg-amber-900/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <item.icon className="text-amber-500" size={28} />
                </div>
                <h3 className="text-xl font-serif font-bold text-white mb-3">{item.title}</h3>
                <p className="text-gray-300">{item.content}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl font-serif font-bold text-white mb-8">
                Send us a Message
              </h2>
              
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-300 mb-2 font-medium">First Name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-lg bg-[#1A0606] border border-amber-900/30 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-300 mb-2 font-medium">Last Name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-lg bg-[#1A0606] border border-amber-900/30 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-300 mb-2 font-medium">Email Address</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 rounded-lg bg-[#1A0606] border border-amber-900/30 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 mb-2 font-medium">Subject</label>
                  <select className="w-full px-4 py-3 rounded-lg bg-[#1A0606] border border-amber-900/30 text-white focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all">
                    <option value="" className="bg-[#1A0606]">Select a subject</option>
                    <option value="order" className="bg-[#1A0606]">Order Inquiry</option>
                    <option value="wholesale" className="bg-[#1A0606]">Wholesale Partnership</option>
                    <option value="feedback" className="bg-[#1A0606]">Feedback</option>
                    <option value="other" className="bg-[#1A0606]">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-300 mb-2 font-medium">Message</label>
                  <textarea
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg bg-[#1A0606] border border-amber-900/30 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all resize-none"
                    placeholder="Tell us how we can help you..."
                  ></textarea>
                </div>

                <motion.button
                  type="submit"
                  className="w-full bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white px-8 py-4 rounded-lg font-medium text-lg shadow-lg hover:shadow-xl transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Send Message
                </motion.button>
              </form>
            </motion.div>

            {/* Map & Info */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h2 className="text-3xl font-serif font-bold text-white mb-8">
                Our Location
              </h2>
              
              <div className="bg-gradient-to-br from-[#2D0A0A] to-[#1A0606] rounded-2xl p-8 mb-8 border border-amber-900/30">
                <div className="aspect-video bg-amber-900/20 rounded-xl flex items-center justify-center mb-6">
                  <MapPin className="text-amber-500" size={48} />
                </div>
                <h3 className="text-xl font-serif font-bold text-white mb-4">Factory & Flagship Store</h3>
                <p className="text-gray-300 mb-4">
                  123 Heritage Street<br />
                  Industrial Area, Vadodara<br />
                  Gujarat 390001, India
                </p>
                <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                  <span>Parking Available</span>
                  <span>•</span>
                  <span>Wheelchair Accessible</span>
                  <span>•</span>
                  <span>Free Wi-Fi</span>
                </div>
              </div>

              <div className="bg-gradient-to-br from-[#2D0A0A] to-[#1A0606] rounded-2xl p-8 border border-amber-900/30">
                <h3 className="text-xl font-serif font-bold text-white mb-4">Connect With Us</h3>
                <p className="text-gray-300 mb-6">
                  Follow us on social media for latest updates, recipes, and special offers.
                </p>
                <div className="flex space-x-4">
                  {['Facebook', 'Instagram', 'Twitter'].map((platform) => (
                    <motion.a
                      key={platform}
                      href="#"
                      className="w-12 h-12 rounded-full bg-amber-900/30 flex items-center justify-center text-amber-300 hover:bg-amber-700 hover:text-white transition-all duration-300"
                      whileHover={{ scale: 1.1, y: -3 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      {platform.charAt(0)}
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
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
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Everything you need to know about our products and services
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                question: "How long do your products stay fresh?",
                answer: "Our farsan stays fresh for 2-3 months when stored in a cool, dry place. We use premium packaging to maintain freshness."
              },
              {
                question: "Do you offer international shipping?",
                answer: "Currently we ship within India. We're working on international delivery options and will update soon."
              },
              {
                question: "Are your products vegetarian?",
                answer: "Yes, all our products are 100% vegetarian and made with plant-based ingredients only."
              },
              {
                question: "Can I customize gift packaging?",
                answer: "Absolutely! We offer premium gift packaging options for special occasions and corporate gifting."
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                className="bg-gradient-to-br from-[#2D0A0A] to-[#1A0606] rounded-xl p-6 border border-amber-900/30"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <h3 className="text-lg font-serif font-bold text-white mb-3">{faq.question}</h3>
                <p className="text-gray-300">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}