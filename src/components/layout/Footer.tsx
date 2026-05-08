import Link from "next/link"; // Trigger IDE sync
import { Utensils, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/10 pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-6">
              <Utensils className="h-8 w-8 text-[#d4af37]" />
              <span className="text-2xl font-bold tracking-wider text-white">
                ZAIKA<span className="text-[#dc2626]">.</span>
              </span>
            </Link>
            <p className="text-gray-400 mb-6">
              Experience authentic Mughlai flavors, biryani, kebabs, tandoori dishes, and luxury dining in the heart of Bareilly.
            </p>
            <div className="flex gap-4 text-sm font-bold tracking-widest text-gray-400">
              <a href="#" className="hover:text-[#d4af37] transition-all">FB</a>
              <span className="text-white/20">|</span>
              <a href="#" className="hover:text-[#d4af37] transition-all">IG</a>
              <span className="text-white/20">|</span>
              <a href="#" className="hover:text-[#d4af37] transition-all">TW</a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold text-white mb-6 tracking-wide">Quick Links</h3>
            <ul className="space-y-3">
              {["Home", "About Us", "Gallery", "Book a Table", "Contact Us"].map((item) => (
                <li key={item}>
                  <Link href={`/${item.toLowerCase().replace(/ /g, "-").replace("-us", "")}`} className="text-gray-400 hover:text-[#d4af37] transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Menu Links */}
          <div>
            <h3 className="text-xl font-bold text-white mb-6 tracking-wide">Our Menu</h3>
            <ul className="space-y-3">
              {["Mughlai Biryani", "Tandoori Kebabs", "Rich Curries", "Indian Breads", "Desserts & Beverages"].map((item) => (
                <li key={item}>
                  <Link href="/menu" className="text-gray-400 hover:text-[#d4af37] transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-xl font-bold text-white mb-6 tracking-wide">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-6 w-6 text-[#dc2626] shrink-0" />
                <span className="text-gray-400">123 Civil Lines, Near Station Road, Bareilly, UP 243001</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-[#dc2626] shrink-0" />
                <span className="text-gray-400">+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-[#dc2626] shrink-0" />
                <span className="text-gray-400">info@zaikarestaurant.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Zaika Restaurant. All rights reserved.
          </p>
          <div className="flex gap-4 mt-4 md:mt-0 text-sm text-gray-500">
            <a href="#" className="hover:text-[#d4af37] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#d4af37] transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
