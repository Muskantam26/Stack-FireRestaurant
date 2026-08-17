import React from 'react';
import { Flame, Star, Sparkles, MapPin } from 'lucide-react';

export function RestaurantExperienceSection() {
  return (
    <section id="experience" className="py-24 px-6 md:px-12 bg-[#F7F3EA] border-b border-[#211A16]/10 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Intro */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-xs font-bold tracking-[0.25em] text-[#C85C32] uppercase mb-2 block">
              FROM OUR GRILL TO YOUR TABLE
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-[#211A16]">
              GOOD FOOD DESERVES <br />
              <span className="font-serif italic text-[#C85C32]">good company.</span>
            </h2>
          </div>
          <p className="text-xs md:text-sm text-[#211A16]/75 max-w-md leading-relaxed font-sans">
            Designed as an open culinary theater with warm ambient lighting, oak table surfaces, vinyl beats, and custom flame hearths.
          </p>
        </div>

        {/* Asymmetric Editorial Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Large Main Editorial Image */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden shadow-lg border border-[#211A16]/10 relative min-h-[380px] lg:min-h-[480px] group">
            <img
              src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&auto=format&fit=crop&q=80"
              alt="Restaurant Atmosphere"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#211A16]/80 via-transparent to-transparent" />

            <div className="absolute bottom-8 left-8 right-8 text-[#FFFDF8]">
              <span className="text-xs font-bold tracking-widest text-[#D99A45] uppercase mb-1 block">
                OPEN KITCHEN THEATER
              </span>
              <h3 className="font-serif text-2xl md:text-3xl font-bold">
                WARM AMBIANCE & HANDCRAFTED SOUNDTRACK
              </h3>
            </div>
          </div>

          {/* Right Column: Small Image + Text Card */}
          <div className="lg:col-span-5 flex flex-col gap-8 justify-between">
            {/* Top Text Block Card */}
            <div className="bg-[#FFFDF8] rounded-3xl p-8 border border-[#211A16]/10 shadow-md space-y-4">
              <div className="w-10 h-10 rounded-full bg-[#C85C32]/10 text-[#C85C32] flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>

              <h4 className="font-serif text-2xl font-bold text-[#211A16]">
                ARTISANAL HOSPITALITY
              </h4>

              <p className="text-xs text-[#211A16]/75 leading-relaxed font-sans">
                Every table at STACK & FIRE is served with freshly flame-grilled burgers on solid oak wood boards, accompanied by house sauces mixed daily by our saucier.
              </p>

              <div className="pt-2 flex items-center gap-1 text-[#D99A45]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
                <span className="text-xs font-bold text-[#211A16] ml-2 font-mono">4.9 / 5.0 (2,400+ reviews)</span>
              </div>
            </div>

            {/* Bottom Secondary Image */}
            <div className="rounded-3xl overflow-hidden shadow-md border border-[#211A16]/10 h-[220px] relative group">
              <img
                src="https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&auto=format&fit=crop&q=80"
                alt="Flame Grill Preparation"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute top-4 right-4 bg-[#FFFDF8]/90 backdrop-blur-xs px-3 py-1.5 rounded-full text-[10px] font-bold text-[#211A16] uppercase tracking-wider">
                FLAME SEAR 600°F
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
