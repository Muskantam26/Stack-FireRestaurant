import React from 'react';
import { Flame } from 'lucide-react';
import { VideoPlayer } from '../components/VideoPlayer';

export function VideoCinematicSection() {
  return (
    <section id="cinematic-video" className="py-24 px-6 md:px-12 bg-[#211A16] text-[#FFFDF8] relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-[#C85C32]/20 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto z-10 relative">
        {/* Section Intro Typography */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C85C32]/20 border border-[#C85C32]/40 text-[#D99A45]">
            <Flame className="w-4 h-4" />
            <span className="text-[11px] font-bold tracking-[0.25em] uppercase">
              FLAME · FRESH · HANDCRAFTED
            </span>
          </div>

          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-[#FFFDF8] tracking-tight leading-tight">
            AND THIS IS WHERE IT ALL <br />
            <span className="font-serif italic font-normal text-[#D99A45]">comes together.</span>
          </h2>

          <p className="text-sm md:text-base text-[#FFFDF8]/70 max-w-xl mx-auto font-sans leading-relaxed">
            Watch our master chefs build the ultimate flame-grilled stack layer by layer in real time.
          </p>
        </div>

        {/* Video Player Container */}
        <div className="w-full max-w-5xl mx-auto h-[400px] sm:h-[500px] md:h-[600px]">
          <VideoPlayer
            className="w-full h-full"
            poster="/burger_hero_realistic.png"
            badgeText="KITCHEN LIVE SHOT"
            title="SMOKED HARDWOOD FLAME & ARTISANAL DOUGH"
            subtitle="WATCH IT COME TOGETHER"
          />
        </div>
      </div>
    </section>
  );
}
