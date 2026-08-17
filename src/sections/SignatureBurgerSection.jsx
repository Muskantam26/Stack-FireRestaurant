import React from 'react';
import { Flame, Plus } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/slices/cartSlice';
import { VideoPlayer } from '../components/VideoPlayer';

export function SignatureBurgerSection() {
  const dispatch = useDispatch();

  const callouts = [
    { name: 'BRIOCHE BUN', detail: 'Toasted sesame butter bun', pos: 'top-8 left-4 sm:left-12' },
    { name: 'SIGNATURE SAUCE', detail: '12-hr paprika garlic reduction', pos: 'top-28 right-4 sm:right-12' },
    { name: 'HOUSE PICKLES', detail: 'Artisanal dill slices', pos: 'top-52 left-4 sm:left-8' },
    { name: 'AGED CHEDDAR', detail: '18-month melted sharp cheese', pos: 'bottom-40 right-4 sm:right-8' },
    { name: 'SMASHED BEEF', detail: 'Dual 100% Angus flame patties', pos: 'bottom-16 left-4 sm:left-16' }
  ];

  const handleOrderClassicStack = () => {
    dispatch(
      addToCart({
        id: 'b1',
        name: 'The Classic Stack',
        price: 549,
        quantity: 1,
        image: '/burger_hero_realistic.png',
        tag: 'Bestseller'
      })
    );
  };

  return (
    <section id="signature" className="py-24 px-6 md:px-12 bg-[#FFFDF8] border-b border-[#211A16]/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C85C32]/10 border border-[#C85C32]/20 text-[#C85C32]">
            <Flame className="w-4 h-4" />
            <span className="text-[11px] font-bold tracking-[0.25em] uppercase">
              OUR FLAGSHIP DISH
            </span>
          </div>

          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-[#211A16]">
            THE BURGER THAT STARTED IT ALL.
          </h2>

          <p className="text-xs md:text-sm text-[#211A16]/75 max-w-lg mx-auto font-sans leading-relaxed">
            High-definition real kitchen film showcasing every artisanal layer of our flagship creation.
          </p>
        </div>

        {/* Realistic Video Showcase Container with Animated Callouts */}
        <div className="relative w-full max-w-5xl mx-auto h-[480px] sm:h-[580px] rounded-3xl bg-[#F7F3EA] border border-[#211A16]/10 shadow-xl overflow-hidden group">
          {/* Video Player */}
          <VideoPlayer
            className="w-full h-full"
            poster="/burger_hero_realistic.png"
            badgeText="FLAGSHIP BURGER FILM"
            title=""
            subtitle=""
            showControls={true}
          />

          {/* Interactive Callout Badges */}
          {callouts.map((item, idx) => (
            <div
              key={idx}
              className={`absolute z-20 ${item.pos} bg-[#FFFDF8]/95 backdrop-blur-md p-3.5 rounded-2xl border border-[#211A16]/10 shadow-lg max-w-[190px] hidden sm:block animate-pulse-glow`}
            >
              <div className="flex items-center gap-1.5 mb-0.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#C85C32]" />
                <h4 className="font-display font-bold text-xs text-[#211A16] tracking-wider">
                  {item.name}
                </h4>
              </div>
              <p className="text-[10px] text-[#211A16]/60 leading-tight">
                {item.detail}
              </p>
            </div>
          ))}

          {/* Bottom Action Footer */}
          <div className="absolute bottom-6 left-6 right-6 z-20 flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-[#FFFDF8]/95 backdrop-blur-md border border-[#211A16]/10 shadow-md">
            <div>
              <span className="text-[10px] font-bold tracking-widest text-[#C85C32] uppercase">
                THE CLASSIC STACK
              </span>
              <p className="font-serif text-xl font-bold text-[#211A16]">
                ₹549 <span className="text-xs text-[#211A16]/50 font-sans font-normal">/ Complete Meal</span>
              </p>
            </div>

            <button
              onClick={handleOrderClassicStack}
              className="px-6 py-3 rounded-full bg-[#C85C32] text-[#FFFDF8] text-xs font-bold uppercase tracking-widest hover:bg-[#b04f29] transition-all flex items-center gap-2 shadow-md"
            >
              <Plus className="w-4 h-4" />
              <span>ORDER THE CLASSIC STACK</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
