'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Product } from '@/data/products';

interface ProductCardProps {
  product: Product;
  featured?: boolean;
}

export default function ProductCard({ product, featured = false }: ProductCardProps) {
  return (
    <motion.div
      className={`glass rounded-2xl overflow-hidden shadow-glass hover:shadow-glass-lg transition-all duration-500 ${
        featured ? 'md:col-span-2' : ''
      }`}
      whileHover={{ y: -10, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300 }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      {/* Product Image */}
      <div className="relative h-64 overflow-hidden">
        <Image
          src={product.image || '/images/placeholder.jpg'}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-700 hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
        
        {/* Featured Badge */}
        {product.isFeatured && (
          <motion.div 
            className="absolute top-4 left-4 bg-black text-white px-3 py-1 rounded-full text-sm font-medium"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: "spring" }}
          >
            Featured
          </motion.div>
        )}
        
        {/* Weight Badge */}
        <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm">
          {product.weight}
        </div>
      </div>

      {/* Product Content */}
      <div className="p-6">
        <motion.h3 
          className="text-xl font-serif font-bold text-black mb-2"
          whileHover={{ color: '#333333' }}
          transition={{ duration: 0.2 }}
        >
          {product.name}
        </motion.h3>
        
        <p className="text-gray-700 text-sm mb-4 leading-relaxed">
          {product.description}
        </p>

        {/* Ingredients Preview */}
        <div className="mb-4">
          <p className="text-gray-600 text-xs font-medium mb-2">Key Ingredients:</p>
          <div className="flex flex-wrap gap-2">
            {product.ingredients.slice(0, 3).map((ingredient, index) => (
              <span 
                key={index} 
                className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded-full"
              >
                {ingredient}
              </span>
            ))}
            {product.ingredients.length > 3 && (
              <span className="text-gray-500 text-xs">+{product.ingredients.length - 3} more</span>
            )}
          </div>
        </div>

        {/* Price and Action */}
        <div className="flex justify-between items-center">
          <motion.div 
            className="text-2xl font-bold text-black"
            whileHover={{ scale: 1.05 }}
          >
            ₹{product.price}
          </motion.div>
          
          <motion.button
            className="bg-black hover:bg-gray-900 text-white px-6 py-2 rounded-full font-medium transition-all duration-300 shadow-md hover:shadow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Add to Cart
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}