'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { products } from '@/data/products';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function ProductDetailPage() {
  const params = useParams();
  const productId = params.id as string;
  
  const product = products.find(p => p.id === productId);
  
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#2D0A0A] via-[#1A0606] to-[#0D1B0A]">
        <Navbar />
        <div className="container mx-auto px-6 pt-40 text-center">
          <h1 className="text-3xl font-serif font-bold text-white">Product Not Found</h1>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#2D0A0A] via-[#1A0606] to-[#0D1B0A]">
      <Navbar />
      
      <div className="container mx-auto px-6 pt-32 pb-20">
        <motion.div 
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Product Images */}
          <div className="space-y-6">
            <motion.div 
              className="relative rounded-3xl overflow-hidden shadow-2xl"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <Image
                src={product.image || '/images/placeholder.jpg'}
                alt={product.name}
                width={600}
                height={500}
                className="w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A0606]/30 to-transparent"></div>
            </motion.div>
            
            <div className="flex gap-4">
              {[1, 2, 3].map((index) => (
                <div key={index} className="relative w-24 h-24 rounded-xl overflow-hidden cursor-pointer border-2 border-amber-900/30 hover:border-amber-600 transition-colors">
                  <Image
                    src={product.image || '/images/placeholder.jpg'}
                    alt={`${product.name} ${index}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                  {product.category}
                </span>
                <span className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-sm font-medium">
                  {product.weight}
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">
                {product.name}
              </h1>
              
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                {product.description}
              </p>

              {/* Price */}
              <div className="flex items-baseline gap-4 mb-8">
                <span className="text-4xl font-bold text-blue-600">₹{product.price}</span>
                <span className="text-gray-500">per pack</span>
              </div>

              {/* Ingredients */}
              <div className="mb-8">
                <h3 className="text-xl font-serif font-bold text-white mb-4">Ingredients</h3>
                <div className="flex flex-wrap gap-3">
                  {product.ingredients.map((ingredient, index) => (
                    <motion.span
                      key={index}
                      className="bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.1 * index }}
                    >
                      {ingredient}
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* Quantity Selector */}
              <div className="flex items-center gap-6 mb-8">
                <span className="text-white font-medium">Quantity:</span>
                <div className="flex items-center border border-blue-200 rounded-full">
                  <button 
                    className="w-10 h-10 flex items-center justify-center text-blue-600 hover:bg-blue-100 rounded-l-full transition-colors"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  >
                    -
                  </button>
                  <span className="w-12 text-center text-gray-900 font-medium">{quantity}</span>
                  <button 
                    className="w-10 h-10 flex items-center justify-center text-blue-600 hover:bg-blue-100 rounded-r-full transition-colors"
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    +
                  </button>
                </div>
                <span className="text-blue-600">
                  ₹{(product.price * quantity).toLocaleString()}
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <motion.button
                  className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-4 rounded-full font-medium text-lg shadow-lg hover:shadow-xl transition-all duration-300 flex-1"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Add to Cart
                </motion.button>
                
                <motion.button
                  className="bg-transparent border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-4 rounded-full font-medium text-lg transition-all duration-300 flex-1"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Buy Now
                </motion.button>
              </div>

              {/* Features */}
              <div className="mt-10 pt-8 border-t border-gray-200">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    <span className="text-gray-600">Authentic Recipe</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    <span className="text-gray-600">Premium Ingredients</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    <span className="text-gray-600">Handcrafted</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    <span className="text-gray-600">Freshly Made</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
}