"use client";

import { menuItems } from "@/data/menu";
import MenuCard from "@/components/ui/MenuCard";

export default function BestSellers() {
  const bestSellers = menuItems.filter(item => item.bestseller).slice(0, 4);

  return (
    <section className="py-24 bg-black relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-[#d4af37] text-sm font-bold tracking-widest uppercase mb-2">Most Loved</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white">Our Best Sellers</h3>
          <div className="w-24 h-1 bg-[#dc2626] mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {bestSellers.map((item, index) => (
            <MenuCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
