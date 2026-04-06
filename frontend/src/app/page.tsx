'use client';

import { motion } from 'framer-motion';
import { Search, ShieldCheck, HeartHandshake, Users } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative w-full h-[600px] bg-gradient-to-br from-crimson-800 to-crimson-900 overflow-hidden">
        {/* Background Overlay & styling */}
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-crimson-900/90 to-transparent"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center items-center text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold text-white mb-6 drop-shadow-md"
          >
            Find Your Perfect <span className="text-gold-500">Kayastha</span> Match
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-2xl text-crimson-100 max-w-2xl mb-10"
          >
            Exclusive matrimony for Srivastava, Mathur, Saxena, Asthana, and all Kayastha sub-castes worldwide.
          </motion.p>

          {/* Quick Search Widget */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="w-full max-w-4xl bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 shadow-2xl"
          >
             <form className="flex flex-col md:flex-row gap-4 items-end">
               <div className="flex-1 w-full relative">
                 <label className="block text-sm font-medium text-crimson-100 mb-1 text-left">I'm looking for a</label>
                 <select title="Gender Selection" className="w-full bg-white/90 border-0 rounded-lg px-4 py-3 text-slate-800 focus:ring-2 focus:ring-gold-500">
                   <option>Woman</option>
                   <option>Man</option>
                 </select>
               </div>
               <div className="flex-1 w-full relative">
                 <label className="block text-sm font-medium text-crimson-100 mb-1 text-left">Aged</label>
                 <div className="flex items-center gap-2">
                    <input title="Min Age" type="number" placeholder="22" className="w-full bg-white/90 border-0 rounded-lg px-4 py-3 text-slate-800 focus:ring-2 focus:ring-gold-500" />
                    <span className="text-white">to</span>
                    <input title="Max Age" type="number" placeholder="32" className="w-full bg-white/90 border-0 rounded-lg px-4 py-3 text-slate-800 focus:ring-2 focus:ring-gold-500" />
                 </div>
               </div>
               <div className="flex-1 w-full relative">
                 <label className="block text-sm font-medium text-crimson-100 mb-1 text-left">Sub-caste</label>
                 <select title="Sub-caste Selection" className="w-full bg-white/90 border-0 rounded-lg px-4 py-3 text-slate-800 focus:ring-2 focus:ring-gold-500 text-ellipsis">
                   <option>Doesn't Matter</option>
                   <option>Srivastava</option>
                   <option>Mathur</option>
                   <option>Saxena</option>
                   <option>Asthana</option>
                   <option>Bhatnagar</option>
                 </select>
               </div>
               <div className="w-full md:w-auto">
                 <Link href="/register">
                 <button type="button" className="w-full md:w-auto bg-gold-500 hover:bg-gold-600 text-slate-900 font-bold px-8 py-3 rounded-lg shadow-lg transition-all flex items-center justify-center gap-2">
                   <Search className="w-5 h-5" /> Let's Begin
                 </button>
                 </Link>
               </div>
             </form>
          </motion.div>
        </div>
      </section>

      {/* Trust & Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Why Kayastha Shaadi?</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">We combine traditional values with modern technology to help you find your life partner within the community in a safe and secure environment.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-slate-50 hover:shadow-xl transition-all border border-slate-100">
              <div className="w-16 h-16 bg-crimson-100 text-crimson-700 rounded-full flex items-center justify-center mb-6">
                 <Users className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">100% Kayastha Profiles</h3>
              <p className="text-slate-600">Exclusive database tailored for Srivastavas, Mathurs, Saxenas and other Kayastha families.</p>
            </div>
            
            <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-slate-50 hover:shadow-xl transition-all border border-slate-100">
              <div className="w-16 h-16 bg-gold-100 text-gold-600 rounded-full flex items-center justify-center mb-6">
                 <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Verified & Secure</h3>
              <p className="text-slate-600">Every profile undergoes a manual screening process to ensure authenticity and safety.</p>
            </div>

            <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-slate-50 hover:shadow-xl transition-all border border-slate-100">
              <div className="w-16 h-16 bg-crimson-100 text-crimson-700 rounded-full flex items-center justify-center mb-6">
                 <HeartHandshake className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Premium Support</h3>
              <p className="text-slate-600">Dedicated relationship managers available for Premium members to assist your search.</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="bg-slate-900 py-12 text-center text-slate-400">
        <p>© 2026 Kayastha Shaadi. All rights reserved.</p>
      </footer>
    </div>
  );
}
