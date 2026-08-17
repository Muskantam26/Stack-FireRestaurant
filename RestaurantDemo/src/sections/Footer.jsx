import React from 'react';
import { Flame, Globe, Share2, Send, ArrowRight } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#211A16] text-[#FFFDF8] pt-20 pb-12 px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto z-10 relative">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#FFFDF8]/15">
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-6">
            <a href="#" className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-[#C85C32] text-[#FFFDF8] flex items-center justify-center shadow-lg">
                <Flame className="w-6 h-6 fill-current" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-2xl tracking-widest text-[#FFFDF8]">
                  STACK & FIRE
                </span>
                <span className="text-[10px] tracking-[0.3em] text-[#D99A45] font-semibold uppercase">
                  BUILT LAYER BY LAYER
                </span>
              </div>
            </a>

            <p className="text-xs text-[#FFFDF8]/70 max-w-sm font-sans leading-relaxed">
              A modern artisanal burger restaurant dedicated to dry-aged flame-grilled beef, handcrafted sauces, and organic farm-harvested produce.
            </p>

            <div className="flex items-center gap-4 text-[#FFFDF8]/80">
              <a href="#" className="p-2.5 rounded-full bg-[#FFFDF8]/10 hover:bg-[#C85C32] hover:text-white transition-colors" aria-label="Website">
                <Globe className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 rounded-full bg-[#FFFDF8]/10 hover:bg-[#C85C32] hover:text-white transition-colors" aria-label="Share">
                <Share2 className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 rounded-full bg-[#FFFDF8]/10 hover:bg-[#C85C32] hover:text-white transition-colors" aria-label="Contact">
                <Send className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-serif text-lg font-bold text-[#D99A45]">
              EXPLORE
            </h4>
            <ul className="space-y-2.5 text-xs text-[#FFFDF8]/75">
              <li><a href="#hero" className="hover:text-[#C85C32] transition-colors">Hero Unstack 3D</a></li>
              <li><a href="#story" className="hover:text-[#C85C32] transition-colors">Cinematic Story</a></li>
              <li><a href="#the-stack" className="hover:text-[#C85C32] transition-colors">The Stack Explorer</a></li>
              <li><a href="#menu-book" className="hover:text-[#C85C32] transition-colors">3D Menu Book</a></li>
              <li><a href="#signature" className="hover:text-[#C85C32] transition-colors">Flagship Burger</a></li>
              <li><a href="#locations" className="hover:text-[#C85C32] transition-colors">Locations & Hours</a></li>
            </ul>
          </div>

          {/* Newsletter Signup */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-serif text-lg font-bold text-[#D99A45]">
              THE FLAME CLUB
            </h4>
            <p className="text-xs text-[#FFFDF8]/70 leading-relaxed">
              Subscribe to get exclusive chef special tasting invitations and secret menu releases.
            </p>
            <div className="relative">
              <input
                type="email"
                placeholder="Enter your email address"
                className="w-full px-4 py-3 rounded-full bg-[#FFFDF8]/10 border border-[#FFFDF8]/20 text-xs text-[#FFFDF8] focus:outline-none focus:border-[#C85C32]"
              />
              <button className="absolute right-1.5 top-1/2 -translate-y-1/2 p-2 rounded-full bg-[#C85C32] text-white hover:bg-[#b04f29] transition-colors">
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Rights */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#FFFDF8]/50 gap-4">
          <p>© 2026 STACK & FIRE RESTAURANTS INDIA. ALL RIGHTS RESERVED.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-[#FFFDF8]">Privacy Policy</a>
            <a href="#" className="hover:text-[#FFFDF8]">Terms of Service</a>
            <a href="#" className="hover:text-[#FFFDF8]">Allergen Info</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
