import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { setIsFullMenuOpen } from '../store/slices/menuSlice';
import { Flame, ChevronRight, ArrowDown, Sparkles, Star, MapPin, Film, Building2, FlameKindling } from 'lucide-react';
import { VideoPlayer } from '../components/VideoPlayer';
import videoBurger from '../assets/Video1Burger.mp4';

export function HeroSection() {
  const dispatch = useDispatch();
  const [heroVisualMode, setHeroVisualMode] = useState('video'); // 'video' | 'ambiance' | 'flame'

  const marqueeItems = [
    '100% ANGUS BEEF',
    'HARDWOOD CHARCOAL SEAR',
    '18-MONTH AGED CHEDDAR',
    'HANDCRAFTED SAUCES',
    'OPEN KITCHEN THEATER',
    'MUMBAI · DELHI · BANGALORE',
    'BUILT LAYER BY LAYER'
  ];

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full pt-28 pb-6 px-6 md:px-12 flex flex-col justify-between overflow-hidden bg-[#F7F3EA]"
    >
      {/* Background Visual Layer */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <img
          src="/restaurant_hero_bg.png"
          alt="Aesthetic Restaurant Background"
          className="w-full h-full object-cover scale-105 filter brightness-95"
        />
        <video
          src={videoBurger}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-15 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#F7F3EA] via-[#F7F3EA]/90 to-[#F7F3EA]/75 backdrop-blur-xs" />
      </div>

      {/* Main Grid Container */}
      <div className="max-w-7xl mx-auto w-full flex-1 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center z-10 my-auto">
        {/* Left Column: Big Impact Editorial Headline */}
        <div className="lg:col-span-6 flex flex-col items-start justify-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFFDF8] border border-[#C85C32]/30 text-[#C85C32] shadow-sm">
            <Flame className="w-4 h-4" />
            <span className="text-[11px] font-bold tracking-[0.25em] uppercase">
              ARTISANAL FLAME-GRILLED HOUSE
            </span>
          </div>

          <h1 className="font-display font-extrabold text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight leading-[0.88] text-[#211A16] uppercase">
            BUILT <br />
            <span className="font-serif italic font-normal text-[#C85C32] lowercase">layer</span> <br />
            BY LAYER.
          </h1>

          <p className="text-sm md:text-base text-[#211A16]/80 max-w-lg font-sans leading-relaxed">
            Handcrafted flame-grilled burgers seared over open hardwood embers. Experience luxury culinary storytelling in an open-kitchen theater.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <button
              onClick={() => dispatch(setIsFullMenuOpen(true))}
              className="px-8 py-4 rounded-full bg-[#C85C32] text-[#FFFDF8] text-xs font-bold uppercase tracking-widest hover:bg-[#b04f29] transition-all shadow-lg hover:shadow-xl active:scale-95 flex items-center gap-2"
            >
              <span>ORDER NOW</span>
              <ChevronRight className="w-4 h-4" />
            </button>

            <a
              href="#story"
              className="px-8 py-4 rounded-full bg-[#FFFDF8] border border-[#211A16]/15 text-[#211A16] text-xs font-bold uppercase tracking-widest hover:border-[#C85C32] hover:text-[#C85C32] transition-all shadow-xs"
            >
              EXPLORE STORY
            </a>
          </div>

          {/* Floating Key Badges */}
          <div className="pt-6 border-t border-[#211A16]/15 flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-full bg-[#C85C32]/10 text-[#C85C32]">
                <Star className="w-4 h-4 fill-current" />
              </div>
              <div>
                <p className="font-bold text-xs text-[#211A16]">4.9 / 5.0 Rating</p>
                <p className="text-[10px] text-[#211A16]/60">2,400+ Diners</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="p-2 rounded-full bg-[#687653]/10 text-[#687653]">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <p className="font-bold text-xs text-[#211A16]">3 Flagship Hubs</p>
                <p className="text-[10px] text-[#211A16]/60">Mumbai · Delhi · BLR</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Visual Mode Switcher Showcase */}
        <div className="lg:col-span-6 flex flex-col gap-4 items-center">
          {/* Mode Switcher Buttons */}
          <div className="flex items-center gap-2 p-1.5 rounded-full bg-[#FFFDF8] border border-[#211A16]/10 shadow-md">
            <button
              onClick={() => setHeroVisualMode('video')}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
                heroVisualMode === 'video'
                  ? 'bg-[#C85C32] text-white shadow-sm'
                  : 'text-[#211A16]/70 hover:text-[#211A16]'
              }`}
            >
              <Film className="w-3.5 h-3.5" />
              <span>KITCHEN FILM</span>
            </button>

            <button
              onClick={() => setHeroVisualMode('ambiance')}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
                heroVisualMode === 'ambiance'
                  ? 'bg-[#C85C32] text-white shadow-sm'
                  : 'text-[#211A16]/70 hover:text-[#211A16]'
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>RESTAURANT</span>
            </button>

            <button
              onClick={() => setHeroVisualMode('flame')}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
                heroVisualMode === 'flame'
                  ? 'bg-[#C85C32] text-white shadow-sm'
                  : 'text-[#211A16]/70 hover:text-[#211A16]'
              }`}
            >
              <FlameKindling className="w-3.5 h-3.5" />
              <span>FLAME GRILL</span>
            </button>
          </div>

          {/* Interactive Visual Frame */}
          <div className="w-full h-[400px] sm:h-[460px] lg:h-[500px] relative rounded-3xl overflow-hidden shadow-2xl border-4 border-[#FFFDF8] bg-[#211A16]">
            {heroVisualMode === 'video' && (
              <VideoPlayer
                className="w-full h-full"
                poster="/burger_hero_realistic.png"
                badgeText="LIVE KITCHEN FILM"
                title="THE CLASSIC DOUBLE STACK"
                subtitle="HANDCRAFTED IN REAL TIME"
              />
            )}

            {heroVisualMode === 'ambiance' && (
              <div className="relative w-full h-full group">
                <img
                  src="/restaurant_ambiance_hd.png"
                  alt="Restaurant Ambiance"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#211A16]/80 via-transparent to-transparent" />
                <div className="absolute top-6 left-6 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFFDF8]/90 text-xs font-bold text-[#211A16] uppercase tracking-wider shadow-sm">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#687653] animate-ping" />
                  <span>OPEN DINING THEATER</span>
                </div>
                <div className="absolute bottom-6 left-6 right-6 text-[#FFFDF8]">
                  <span className="text-[10px] font-bold tracking-[0.2em] text-[#D99A45] uppercase block mb-1">
                    WARM OAK AMBIANCE
                  </span>
                  <h3 className="font-serif text-2xl font-bold">
                    HARDWOOD HEARTH DINING ROOM
                  </h3>
                </div>
              </div>
            )}

            {heroVisualMode === 'flame' && (
              <div className="relative w-full h-full group">
                <img
                  src="/chef_flame_grill_hd.png"
                  alt="Chef Flame Sear"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#211A16]/80 via-transparent to-transparent" />
                <div className="absolute top-6 left-6 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFFDF8]/90 text-xs font-bold text-[#211A16] uppercase tracking-wider shadow-sm">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#C85C32] animate-ping" />
                  <span>600°F CHARCOAL SEAR</span>
                </div>
                <div className="absolute bottom-6 left-6 right-6 text-[#FFFDF8]">
                  <span className="text-[10px] font-bold tracking-[0.2em] text-[#D99A45] uppercase block mb-1">
                    CHEF SPECIALTY
                  </span>
                  <h3 className="font-serif text-2xl font-bold">
                    SMASHED ANGUS FLAME SEAR
                  </h3>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Infinite Brand Marquee Ticker */}
      <div className="w-full max-w-7xl mx-auto mt-6 pt-4 border-t border-[#211A16]/15 overflow-hidden z-10">
        <div className="flex items-center gap-8 whitespace-nowrap animate-marquee">
          {marqueeItems.concat(marqueeItems).map((item, idx) => (
            <div key={idx} className="flex items-center gap-3 shrink-0 text-[11px] font-bold tracking-[0.2em] text-[#211A16]/70 uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C85C32]" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
