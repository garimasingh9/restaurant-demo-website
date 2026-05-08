"use client";

import { motion } from "framer-motion";

export default function AboutPage() {
  return (
    <div className="pt-32 pb-24 bg-black min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 relative"
          >
            <div className="relative rounded-3xl overflow-hidden glass p-4 border border-white/10">
              <img 
                src="/food-images/images (2).jpg" 
                alt="Restaurant Interior" 
                className="w-full h-auto rounded-2xl object-cover"
              />
              <div className="absolute -bottom-6 -right-6 w-48 h-48 rounded-full border-8 border-black overflow-hidden">
                <img 
                  src="/food-images/Best-Mutton-Biryani-Recipe-500x500.jpg" 
                  alt="Biryani" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2"
          >
            <h2 className="text-[#d4af37] text-sm font-bold tracking-widest uppercase mb-4">Our Story</h2>
            <h1 className="text-5xl font-bold text-white mb-8">
              A Legacy of <span className="text-[#dc2626]">Mughlai</span> Flavors in Bareilly
            </h1>
            
            <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
              <p>
                Founded with a passion for authentic culinary traditions, Zaika Restaurant brings the royal heritage of Mughlai cuisine straight to your table. For over a decade, we have been the premier destination for food lovers seeking genuine flavors, premium ambiance, and unforgettable dining experiences.
              </p>
              <p>
                Our master chefs use secret recipes passed down through generations, combining the finest spices, slow-cooking techniques, and locally sourced fresh ingredients to create masterpieces like our signature Mutton Biryani and meltingly soft Galouti Kebabs.
              </p>
              <p>
                Beyond the food, Zaika is about creating memories. Whether it's a family gathering, a romantic dinner, or a celebration with friends, our luxury setting and impeccable service ensure every moment spent here is special.
              </p>
            </div>

            <div className="mt-10 flex gap-10">
              <div>
                <h4 className="text-4xl font-bold text-[#d4af37] mb-2">15+</h4>
                <p className="text-gray-500 uppercase tracking-wider text-sm font-semibold">Years Experience</p>
              </div>
              <div>
                <h4 className="text-4xl font-bold text-[#d4af37] mb-2">50+</h4>
                <p className="text-gray-500 uppercase tracking-wider text-sm font-semibold">Master Chefs</p>
              </div>
              <div>
                <h4 className="text-4xl font-bold text-[#d4af37] mb-2">10k+</h4>
                <p className="text-gray-500 uppercase tracking-wider text-sm font-semibold">Happy Guests</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
