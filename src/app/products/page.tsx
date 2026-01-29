'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import CategoryFilter from '@/components/CategoryFilter';
import { products } from '@/data/products';
import { motion } from 'framer-motion';

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredProducts = activeCategory === 'all' 
    ? products 
    : products.filter(product => 
        product.category.toLowerCase().replace(' ', '-') === activeCategory
      );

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
              Our Premium <span className="text-amber-500">Collection</span>
            </h1>
            <p className="text-xl text-gray-300 mb-4">
              Handcrafted with the finest ingredients and time-honored traditions
            </p>
            <p className="text-lg text-amber-200">
              {filteredProducts.length} exquisite products available
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <div className="container mx-auto px-6">
        <CategoryFilter 
          activeCategory={activeCategory} 
          onCategoryChange={setActiveCategory} 
        />
      </div>

      {/* Products Grid */}
      <section className="pb-20">
        <div className="container mx-auto px-6">
          {filteredProducts.length > 0 ? (
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              layout
            >
              {filteredProducts.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div 
              className="text-center py-20"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="text-2xl font-serif font-bold text-white mb-4">
                No products found
              </h3>
              <p className="text-gray-400">
                Try selecting a different category
              </p>
            </motion.div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}