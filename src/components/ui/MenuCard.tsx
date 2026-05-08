"use client";

import { motion } from "framer-motion";
import { Star, ShoppingCart, Flame } from "lucide-react";

interface MenuItem {
  id: number;
  name: string;
  category: string;
  price: number;
  rating: number;
  spicy: boolean;
  bestseller: boolean;
  image: string;
  description: string;
  ingredients: string[];
}

export default function MenuCard({ item, index = 0 }: { item: MenuItem; index?: number }) {
  console.log(item.image);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="glass rounded-2xl overflow-hidden border border-white/5 hover:border-[#dc2626]/50 transition-all duration-300 group flex flex-col h-full"
    >
      <div className="relative h-80 overflow-hidden">
        <img 
          src={item.image} 
          alt={item.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          onError={(e) => {
            e.currentTarget.src = "/food-images/placeholder.jpg";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {item.bestseller && (
            <span className="bg-[#d4af37] text-black text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-lg">
              Bestseller
            </span>
          )}
          {item.spicy && (
            <span className="bg-[#dc2626] text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
              <Flame size={12} /> Spicy
            </span>
          )}
        </div>
        
        {/* Price */}
        <div className="absolute bottom-4 right-4 bg-black/80 backdrop-blur-sm border border-white/10 px-4 py-2 rounded-xl">
          <span className="text-[#d4af37] font-bold text-xl">₹{item.price}</span>
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-2xl font-bold text-white group-hover:text-[#dc2626] transition-colors">
            {item.name}
          </h3>
          <div className="flex items-center gap-1 bg-white/5 px-2 py-1 rounded-md">
            <Star className="w-4 h-4 text-[#d4af37] fill-[#d4af37]" />
            <span className="text-white text-sm font-medium">{item.rating}</span>
          </div>
        </div>
        
        <p className="text-gray-400 text-sm mb-4 line-clamp-2 leading-relaxed">
          {item.description}
        </p>

        <div className="mb-6 flex-grow">
          <p className="text-xs text-gray-500 uppercase tracking-widest mb-2 font-semibold">Ingredients</p>
          <div className="flex flex-wrap gap-2">
            {item.ingredients.slice(0, 3).map((ing, i) => (
              <span key={i} className="text-xs text-gray-300 bg-white/5 px-2 py-1 rounded-md border border-white/5">
                {ing}
              </span>
            ))}
            {item.ingredients.length > 3 && (
              <span className="text-xs text-gray-500 bg-white/5 px-2 py-1 rounded-md border border-white/5">
                +{item.ingredients.length - 3} more
              </span>
            )}
          </div>
        </div>

        <button className="w-full bg-white/5 hover:bg-[#dc2626] text-white border border-white/10 hover:border-[#dc2626] py-3 rounded-xl font-medium transition-all duration-300 flex items-center justify-center gap-2 group/btn">
          <ShoppingCart className="w-5 h-5 group-hover/btn:scale-110 transition-transform" />
          Add to Cart
        </button>
      </div>
    </motion.div>
  );
}
