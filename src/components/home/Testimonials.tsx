"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Rajesh Kumar",
    review: "Best biryani in Bareilly. Amazing taste and premium atmosphere.",
    rating: 5,
    image: "https://i.pravatar.cc/150?u=rajesh"
  },
  {
    name: "Priya Sharma",
    review: "Authentic Mughlai flavor with fast delivery. The Butter Chicken is a must-try!",
    rating: 5,
    image: "https://i.pravatar.cc/150?u=priya"
  },
  {
    name: "Amit Patel",
    review: "Perfect family dining experience. The staff was courteous and the kebabs were perfectly grilled.",
    rating: 4,
    image: "https://i.pravatar.cc/150?u=amit"
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-[#050505] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#dc2626]/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#d4af37]/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-[#d4af37] text-sm font-bold tracking-widest uppercase mb-2">Customer Reviews</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white">What Our Guests Say</h3>
          <div className="w-24 h-1 bg-[#dc2626] mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="glass p-8 rounded-2xl border border-white/5 relative group hover:-translate-y-2 transition-all duration-300"
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-white/5 group-hover:text-[#dc2626]/10 transition-colors duration-300" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-5 h-5 ${i < testimonial.rating ? "text-[#d4af37] fill-[#d4af37]" : "text-gray-600"}`} 
                  />
                ))}
              </div>

              <p className="text-gray-300 italic mb-8 relative z-10 text-lg">
                "{testimonial.review}"
              </p>

              <div className="flex items-center gap-4 mt-auto">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name} 
                  className="w-14 h-14 rounded-full border-2 border-[#d4af37] object-cover"
                />
                <div>
                  <h4 className="text-white font-bold">{testimonial.name}</h4>
                  <p className="text-gray-500 text-sm">Verified Guest</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
