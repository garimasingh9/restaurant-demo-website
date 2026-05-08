"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/food-images/images (1).jpg')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-[#050505]"></div>
      </div>

      <div className="container relative z-10 mx-auto px-4 text-center mt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight tracking-tight">
            Best <span className="text-[#dc2626]">Non Veg</span> Restaurant in Bareilly
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl mx-auto font-light">
            Experience authentic Mughlai flavors, biryani, kebabs, tandoori dishes, and luxury dining.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link 
              href="/menu"
              className="bg-[#dc2626] hover:bg-[#b91c1c] text-white px-8 py-4 rounded-full font-semibold text-lg transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(220,38,38,0.4)] flex items-center gap-2"
            >
              Order Now
            </Link>
            <Link 
              href="/book-table"
              className="bg-transparent border-2 border-[#d4af37] text-[#d4af37] hover:bg-[#d4af37] hover:text-black px-8 py-4 rounded-full font-semibold text-lg transition-all transform hover:scale-105"
            >
              Book a Table
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Floating Elements */}
      <motion.div 
        animate={{ y: [0, -20, 0] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        className="absolute bottom-20 left-10 hidden md:block"
      >
        <div className="w-32 h-32 rounded-full border border-white/10 glass p-2 overflow-hidden shadow-2xl">
          <img src="/food-images/chicken-biryani-5-480x270.webp" alt="Biryani" className="w-full h-full object-cover rounded-full" />
        </div>
      </motion.div>
      
      <motion.div 
        animate={{ y: [0, 20, 0] }}
        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
        className="absolute top-40 right-20 hidden lg:block"
      >
        <div className="w-40 h-40 rounded-full border border-[#d4af37]/30 glass p-2 overflow-hidden shadow-2xl">
          <img src="/food-images/Chicken-Tangdi-Kebab-scaled.jpg" alt="Kebab" className="w-full h-full object-cover rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}
