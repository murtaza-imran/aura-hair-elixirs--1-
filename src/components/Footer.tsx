/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp, PageName } from '../context/AppContext';
import { Mail, Droplet, ArrowRight, Instagram, Facebook, ShieldCheck } from 'lucide-react';

export default function Footer() {
  const { navigateTo, addToast } = useApp();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      addToast('Please input a valid email address.', 'error');
      return;
    }
    addToast('Grand entrance secured. Welcome to Chamak Dubai Walay! Updates on our organic hair oil releases will be sent shortly.', 'success');
    setEmail('');
  };

  return (
    <footer id="footer-main" className="bg-stone-950 border-t border-amber-950/20 text-stone-400 text-xs py-16 px-4 md:px-8 mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
        
        {/* Brand Information Column */}
        <div id="footer-col-brand" className="space-y-4">
          <div className="flex items-center space-x-2">
            <Droplet className="w-5 h-5 text-amber-500" />
            <span className="font-serif text-lg tracking-widest text-stone-100 font-semibold uppercase">chamak Dubai walay</span>
          </div>
          <p className="text-stone-500 font-sans leading-relaxed text-[11px]">
            Harnessing surgical botanical science and historical alchemy to deliver luxury organ-specific elixirs designed for magnificent hair density, restoration and eternal shine.
          </p>
          <div className="flex space-x-3 pt-2">
            <button className="p-2 border border-amber-950/40 rounded-full hover:border-amber-500 hover:text-amber-500 transition-colors cursor-pointer" aria-label="Instagram">
              <Instagram className="w-4 h-4" />
            </button>
            <button className="p-2 border border-amber-950/40 rounded-full hover:border-amber-500 hover:text-amber-500 transition-colors cursor-pointer" aria-label="Facebook">
              <Facebook className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Categories Link Columns */}
        <div id="footer-col-collections" className="space-y-4">
          <h4 className="font-sans font-semibold tracking-widest text-[11px] uppercase text-stone-100 border-b border-amber-950/20 pb-2">Collections</h4>
          <ul className="space-y-2 text-[11px]">
            <li>
              <button onClick={() => navigateTo('shop')} className="hover:text-amber-400 transition-colors cursor-pointer">
                Density & Active Growth
              </button>
            </li>
            <li>
              <button onClick={() => navigateTo('shop')} className="hover:text-amber-400 transition-colors cursor-pointer">
                Deep Cortex Rejuvenation
              </button>
            </li>
            <li>
              <button onClick={() => navigateTo('shop')} className="hover:text-amber-400 transition-colors cursor-pointer">
                Sebum & Scalp Purifying
              </button>
            </li>
            <li>
              <button onClick={() => navigateTo('shop')} className="hover:text-amber-400 transition-colors cursor-pointer">
                Vitamins Rich Nourishment
              </button>
            </li>
          </ul>
        </div>

        {/* Corporate / Support Column */}
        <div id="footer-col-brand-experience" className="space-y-4">
          <h4 className="font-sans font-semibold tracking-widest text-[11px] uppercase text-stone-100 border-b border-amber-950/20 pb-2">Chamak Experience</h4>
          <ul className="space-y-2 text-[11px]">
            <li>
              <button onClick={() => navigateTo('home')} className="hover:text-amber-400 transition-colors cursor-pointer">
                Our Alchemical Heritage
              </button>
            </li>
            <li>
              <a href="#testimonials" className="hover:text-amber-400 transition-colors cursor-pointer">
                Global Testimonials
              </a>
            </li>
            <li>
              <button onClick={() => navigateTo('shop')} className="hover:text-amber-400 transition-colors cursor-pointer">
                Bespoke Diagnostic Quiz
              </button>
            </li>
            <li className="flex items-center text-amber-500/80 font-mono text-[9px] uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5 mr-1" />
              <span>Certified Bio-Organic</span>
            </li>
          </ul>
        </div>

        {/* Curated Luxury Private Circle Newsletter */}
        <div id="footer-col-newsletter" className="space-y-4 rounded-lg bg-stone-900/30 border border-amber-950/10 p-5 hover:border-amber-500/10 transition-colors duration-300">
          <div className="space-y-1.5">
            <span className="font-mono text-[8px] uppercase tracking-[0.3em] text-amber-500 font-bold block">Exclusive Access</span>
            <h4 className="font-serif text-sm tracking-widest uppercase text-stone-100">CHAMAK PRIVATE CIRCLE</h4>
          </div>
          <p className="text-[11px] text-stone-500 font-sans leading-relaxed">
            Gain premier priority access to limited-edition harvests, private formulation diaries, and exclusive updates on new organic hair oil releases.
          </p>
          <form onSubmit={handleSubscribe} className="relative mt-3">
            <input
              type="email"
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-stone-950/70 border border-amber-950/30 rounded duration-300 transition-all font-mono pl-3.5 pr-12 py-3 text-stone-200 placeholder-stone-700 focus:outline-none focus:border-amber-500 text-[11px] selection:bg-amber-800 focus:ring-1 focus:ring-amber-500/20"
            />
            <button
              type="submit"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-amber-550 hover:text-amber-400 transition-transform active:scale-90 p-1 cursor-pointer"
              title="Secure Entry"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
          <p className="text-[9px] text-stone-600 font-mono tracking-wide">
            * Strictly selective. Join over 12,000 alchemists. Zero spam.
          </p>
        </div>

      </div>

      <div className="max-w-7xl mx-auto border-t border-amber-950/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between text-stone-600 text-[10px] space-y-4 md:space-y-0">
        <div>
          <p>© {new Date().getFullYear()} Chamak Dubai Walay. All Rights Reserved. Crafted for Absolute Splendor.</p>
        </div>
        <div className="flex space-x-6">
          <span className="hover:text-amber-500/60 transition-colors cursor-pointer">Privacy Charter</span>
          <span className="hover:text-amber-500/60 transition-colors cursor-pointer">Ethical Sourcing</span>
          <span className="hover:text-amber-500/60 transition-colors cursor-pointer">Terms of Splendor</span>
        </div>
      </div>
    </footer>
  );
}
