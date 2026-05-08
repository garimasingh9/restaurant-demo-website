"use client";

import { motion } from "framer-motion";
import { Calendar, Clock, Users, MessageSquare } from "lucide-react";

export default function BookTablePage() {
  return (
    <div className="pt-32 pb-24 bg-black min-h-screen relative overflow-hidden">
      <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-[#dc2626]/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#d4af37]/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-6xl font-bold text-white mb-6"
            >
              Book a <span className="text-[#d4af37]">Table</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-gray-400 text-lg"
            >
              Reserve your spot for an unforgettable luxury dining experience.
            </motion.p>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass p-8 md:p-12 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#dc2626] to-[#d4af37]"></div>
            
            <form className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-gray-300 font-medium ml-1">Your Name</label>
                  <div className="relative">
                    <input 
                      type="text" 
                      className="w-full bg-black/50 border border-white/10 rounded-xl pl-4 pr-10 py-4 text-white focus:outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] transition-all"
                      placeholder="John Doe"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-gray-300 font-medium ml-1">Phone Number</label>
                  <div className="relative">
                    <input 
                      type="tel" 
                      className="w-full bg-black/50 border border-white/10 rounded-xl pl-4 pr-10 py-4 text-white focus:outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] transition-all"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-gray-300 font-medium ml-1">Number of Guests</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Users className="h-5 w-5 text-gray-500" />
                    </div>
                    <select className="w-full bg-black/50 border border-white/10 rounded-xl pl-12 pr-4 py-4 text-white focus:outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] transition-all appearance-none">
                      <option value="1">1 Person</option>
                      <option value="2">2 People</option>
                      <option value="3">3 People</option>
                      <option value="4">4 People</option>
                      <option value="5">5 People</option>
                      <option value="6+">6+ People</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-gray-300 font-medium ml-1">Date</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Calendar className="h-5 w-5 text-gray-500" />
                    </div>
                    <input 
                      type="date" 
                      className="w-full bg-black/50 border border-white/10 rounded-xl pl-12 pr-4 py-4 text-white focus:outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] transition-all [color-scheme:dark]"
                    />
                  </div>
                </div>

                <div className="space-y-2 md:col-span-2">
                  <label className="text-gray-300 font-medium ml-1">Time</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Clock className="h-5 w-5 text-gray-500" />
                    </div>
                    <input 
                      type="time" 
                      className="w-full bg-black/50 border border-white/10 rounded-xl pl-12 pr-4 py-4 text-white focus:outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] transition-all [color-scheme:dark]"
                    />
                  </div>
                </div>

                <div className="space-y-2 md:col-span-2">
                  <label className="text-gray-300 font-medium ml-1">Special Requests</label>
                  <div className="relative">
                    <div className="absolute top-4 left-4 pointer-events-none">
                      <MessageSquare className="h-5 w-5 text-gray-500" />
                    </div>
                    <textarea 
                      rows={4}
                      className="w-full bg-black/50 border border-white/10 rounded-xl pl-12 pr-4 py-4 text-white focus:outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] transition-all resize-none"
                      placeholder="Any dietary restrictions or special occasions?"
                    ></textarea>
                  </div>
                </div>
              </div>

              <button className="w-full bg-gradient-to-r from-[#dc2626] to-[#d4af37] hover:from-[#b91c1c] hover:to-[#c5a030] text-white text-lg font-bold py-5 rounded-xl transition-all hover:scale-[1.02] shadow-[0_10px_30px_rgba(212,175,55,0.2)]">
                Confirm Reservation
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
