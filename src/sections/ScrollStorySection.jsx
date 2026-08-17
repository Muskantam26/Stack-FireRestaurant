import React from 'react';
import { Flame, Sparkles, Leaf, Layers } from 'lucide-react';

export function ScrollStorySection() {
  const storySteps = [
    {
      step: '01',
      icon: Layers,
      title: 'EVERY LAYER MATTERS.',
      subtitle: 'DISASSEMBLY',
      description:
        'From our custom-baked sesame brioche down to the house pickles, every layer is selected for texture, moisture, and smoke profile.',
      tag: 'CRAFTED WITH PRECISION'
    },
    {
      step: '02',
      icon: Flame,
      title: 'FIRE FIRST.',
      subtitle: 'FLAME-GRILLED PATTY',
      description:
        '100% Angus smash patties seared over open hardwood flames at 600°F to lock in natural juices and build a crunchy, caramelized crust.',
      tag: '600°F CHARCOAL SEAR'
    },
    {
      step: '03',
      icon: Leaf,
      title: 'FRESH ALWAYS.',
      subtitle: 'ORGANIC HARVEST',
      description:
        'Vine-ripened heirloom tomatoes, farm-crisp butter lettuce, and sharp vintage cheddar melted right on the burning grill surface.',
      tag: 'DAILY FARM SUPPLIES'
    },
    {
      step: '04',
      icon: Sparkles,
      title: 'THEN WE STACK.',
      subtitle: 'PERFECT BALANCE',
      description:
        'Layered precisely in sequence so every bite gives you equal parts crunch, smoke, rich cheese, and house sauce harmony.',
      tag: 'THE COMPLETED MASTERPIECE'
    }
  ];

  return (
    <section id="story" className="py-24 px-6 md:px-12 bg-[#FFFDF8] border-y border-[#211A16]/10 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-[0.25em] text-[#C85C32] uppercase mb-2 block">
            CINEMATIC STORYTELLING
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#211A16]">
            THE ANATOMY OF FLAVOR
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {storySteps.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="bg-[#F7F3EA]/70 rounded-3xl p-8 border border-[#211A16]/8 hover:border-[#C85C32]/40 transition-all duration-300 shadow-sm hover:shadow-md flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-serif text-3xl font-bold text-[#C85C32]">
                      {item.step}
                    </span>
                    <div className="w-10 h-10 rounded-full bg-[#FFFDF8] text-[#211A16] flex items-center justify-center border border-[#211A16]/10 group-hover:bg-[#C85C32] group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <span className="text-[10px] font-bold tracking-widest text-[#211A16]/50 uppercase mb-1 block">
                    {item.subtitle}
                  </span>

                  <h3 className="font-serif text-2xl font-bold text-[#211A16] mb-3 leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-xs text-[#211A16]/70 leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#211A16]/10">
                  <span className="text-[10px] font-bold text-[#687653] tracking-widest uppercase">
                    • {item.tag}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
