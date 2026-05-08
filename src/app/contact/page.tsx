"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="pt-32 pb-24 bg-black min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold text-white mb-6"
          >
            Contact <span className="text-[#dc2626]">Us</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 max-w-2xl mx-auto text-lg"
          >
            We'd love to hear from you. Reach out for reservations, feedback, or any queries.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="glass p-10 rounded-3xl border border-white/10"
          >
            <h3 className="text-3xl font-bold text-white mb-8">Send a Message</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-400 mb-2 font-medium">Your Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#dc2626] transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-gray-400 mb-2 font-medium">Phone Number</label>
                  <input 
                    type="tel" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#dc2626] transition-colors"
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>
              <div>
                <label className="block text-gray-400 mb-2 font-medium">Email Address</label>
                <input 
                  type="email" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#dc2626] transition-colors"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label className="block text-gray-400 mb-2 font-medium">Your Message</label>
                <textarea 
                  rows={5}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#dc2626] transition-colors resize-none"
                  placeholder="How can we help you?"
                ></textarea>
              </div>
              <button className="w-full bg-[#dc2626] hover:bg-[#b91c1c] text-white font-bold py-4 rounded-xl transition-all hover:-translate-y-1 shadow-[0_10px_20px_rgba(220,38,38,0.2)]">
                Send Message
              </button>
            </form>
          </motion.div>

          {/* Contact Info & Map */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-10"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center shrink-0">
                  <MapPin className="text-[#d4af37]" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-2">Location</h4>
                  <p className="text-gray-400">123 Civil Lines, Near Station Road, Bareilly, UP 243001</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center shrink-0">
                  <Phone className="text-[#d4af37]" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-2">Phone</h4>
                  <p className="text-gray-400">+91 98765 43210</p>
                  <p className="text-gray-400">+91 91234 56789</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center shrink-0">
                  <Mail className="text-[#d4af37]" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-2">Email</h4>
                  <p className="text-gray-400">info@zaikarestaurant.com</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center shrink-0">
                  <Clock className="text-[#d4af37]" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-2">Hours</h4>
                  <p className="text-gray-400">Mon-Sun: 11:00 AM - 11:30 PM</p>
                </div>
              </div>
            </div>

            {/* Google Maps Placeholder */}
            <div className="w-full h-64 rounded-3xl overflow-hidden glass border border-white/10 relative group">
              <div className="absolute inset-0 bg-[#dc2626]/20 flex items-center justify-center group-hover:bg-[#dc2626]/10 transition-colors">
                <MapPin className="w-12 h-12 text-[#dc2626] animate-bounce" />
              </div>
              <img src="/food-images/images.jpg" alt="Map Placeholder" className="w-full h-full object-cover opacity-50 grayscale" />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
