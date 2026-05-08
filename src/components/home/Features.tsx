"use client";

import { motion } from "framer-motion";
import { Leaf, Clock, ShieldCheck, Users } from "lucide-react";

const features = [
  {
    icon: <Leaf className="h-10 w-10 text-[#d4af37]" />,
    title: "Fresh Ingredients",
    description: "We use only the freshest, locally sourced ingredients for our dishes."
  },
  {
    icon: <Clock className="h-10 w-10 text-[#d4af37]" />,
    title: "Fast Delivery",
    description: "Hot and delicious food delivered to your doorstep in 30 minutes."
  },
  {
    icon: <ShieldCheck className="h-10 w-10 text-[#d4af37]" />,
    title: "Hygienic Kitchen",
    description: "Our kitchens maintain the highest standards of cleanliness and hygiene."
  },
  {
    icon: <Users className="h-10 w-10 text-[#d4af37]" />,
    title: "Family Dining",
    description: "A premium, comfortable atmosphere perfect for family gatherings."
  }
];

export default function Features() {
  return (
    <section className="py-24 bg-[#050505]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="glass p-8 rounded-2xl border border-white/5 hover:border-[#d4af37]/50 transition-all duration-300 group hover:-translate-y-2 cursor-default"
            >
              <div className="bg-black/50 w-20 h-20 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-[0_0_15px_rgba(212,175,55,0.1)]">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
