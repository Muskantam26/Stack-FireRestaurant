import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setSelectedStackIngredient } from '../store/slices/uiSlice';
import { ChevronRight, Sparkles, Flame } from 'lucide-react';

export function TheStackSection() {
  const dispatch = useDispatch();
  const selectedIndex = useSelector((state) => state.ui.selectedStackIngredient);

  const ingredients = [
    {
      id: '01',
      name: 'SMASHED BEEF PATTY',
      origin: '100% Angus Flame Sear',
      description:
        'Smashed hot on 600°F cast iron to lock in natural beef juices and create a caramelized crunchy lace crust.',
      image: '/patty_realistic.png',
      accent: '#3A2216',
      tag: 'DOUBLE Angus Smash'
    },
    {
      id: '02',
      name: 'AGED CHEDDAR MELT',
      origin: 'Wisconsin Vintage Sharp',
      description:
        'Aged 18 months for intense sharp nutty notes, melted directly over the searing beef patty on the grill.',
      image: '/cheddar_realistic.png',
      accent: '#F5A823',
      tag: '18-Month Aged Melt'
    },
    {
      id: '03',
      name: 'CRISP BUTTER LETTUCE',
      origin: 'Hydroponic Farm Harvest',
      description:
        'Selected for maximum crisp snap and fresh green crunch to contrast the rich savory seared beef.',
      image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&auto=format&fit=crop&q=80',
      accent: '#587A38',
      tag: 'Organic Fresh Snap'
    },
    {
      id: '04',
      name: 'FIRE-ROASTED TOMATO',
      origin: 'Heirloom Vine Slices',
      description:
        'Lightly charred over grill embers to bring out natural sweetness, juicy acidity, and rich aroma.',
      image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=800&auto=format&fit=crop&q=80',
      accent: '#D64127',
      tag: 'Flame Charred'
    },
    {
      id: '05',
      name: 'HOUSE PAPRIKA SAUCE',
      origin: 'Smoked Paprika Mayo',
      description:
        'Our secret emulsion of roasted garlic, smoked Spanish paprika, and tangy house dill pickles.',
      image: 'https://images.unsplash.com/photo-1472476443507-c7a5948772fc?w=800&auto=format&fit=crop&q=80',
      accent: '#C85C32',
      tag: '12-Hr Emulsion'
    }
  ];

  const current = ingredients[selectedIndex];

  return (
    <section id="the-stack" className="py-24 px-6 md:px-12 bg-[#F7F3EA] relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-xs font-bold tracking-[0.25em] text-[#C85C32] uppercase mb-2 block">
              REALISTIC INGREDIENT EXPLORER
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#211A16]">
              THE STACK SHOWCASE
            </h2>
          </div>
          <p className="text-xs md:text-sm text-[#211A16]/70 max-w-md font-sans leading-relaxed">
            Click or hover any layer to inspect our authentic artisanal food photography, farm origins, and preparation methods.
          </p>
        </div>

        {/* Ingredients Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Ingredient Selection Cards */}
          <div className="lg:col-span-5 space-y-3">
            {ingredients.map((item, idx) => {
              const isSelected = selectedIndex === idx;
              return (
                <div
                  key={item.id}
                  onClick={() => dispatch(setSelectedStackIngredient(idx))}
                  onMouseEnter={() => dispatch(setSelectedStackIngredient(idx))}
                  className={`p-5 rounded-2xl cursor-pointer transition-all duration-300 border flex items-center justify-between group ${
                    isSelected
                      ? 'bg-[#FFFDF8] border-[#C85C32] shadow-md translate-x-2'
                      : 'bg-[#FFFDF8]/50 border-[#211A16]/8 hover:bg-[#FFFDF8] hover:border-[#211A16]/20'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`font-mono text-sm font-bold ${
                        isSelected ? 'text-[#C85C32]' : 'text-[#211A16]/40'
                      }`}
                    >
                      {item.id}
                    </span>
                    <div>
                      <h3
                        className={`font-serif text-xl font-bold transition-colors ${
                          isSelected ? 'text-[#211A16]' : 'text-[#211A16]/70'
                        }`}
                      >
                        {item.name}
                      </h3>
                      <p className="text-[11px] text-[#211A16]/50 font-medium">{item.origin}</p>
                    </div>
                  </div>

                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                      isSelected
                        ? 'bg-[#C85C32] text-white'
                        : 'bg-[#211A16]/5 text-[#211A16]/40 group-hover:bg-[#211A16]/10'
                    }`}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Realistic High-Res Food Photography Display */}
          <div className="lg:col-span-7 bg-[#FFFDF8] rounded-3xl p-8 border border-[#211A16]/10 shadow-lg relative min-h-[440px] flex flex-col justify-between overflow-hidden">
            {/* Background Soft Color Glow */}
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full blur-3xl opacity-20 transition-all duration-700 pointer-events-none"
              style={{ backgroundColor: current.accent }}
            />

            {/* High-Res Realistic Photo Container */}
            <div className="relative w-full h-[280px] sm:h-[320px] rounded-2xl overflow-hidden border border-[#211A16]/10 shadow-sm z-10 group">
              <img
                src={current.image}
                alt={current.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#211A16]/70 via-transparent to-transparent" />
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#FFFDF8]/90 text-[10px] font-bold text-[#211A16] uppercase tracking-wider shadow-xs">
                {current.tag}
              </div>
            </div>

            {/* Ingredient Details Footer */}
            <div className="relative z-10 pt-4 border-t border-[#211A16]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Flame className="w-4 h-4 text-[#C85C32]" />
                  <span className="text-[10px] font-bold tracking-widest text-[#C85C32] uppercase">
                    ARTISANAL SELECTION
                  </span>
                </div>
                <h4 className="font-serif text-2xl font-bold text-[#211A16]">
                  {current.name}
                </h4>
                <p className="text-xs text-[#211A16]/75 max-w-lg mt-1 leading-relaxed">
                  {current.description}
                </p>
              </div>

              <div className="shrink-0 px-4 py-2 rounded-xl bg-[#F7F3EA] border border-[#211A16]/10 text-center">
                <span className="text-[10px] text-[#211A16]/50 block font-bold">QUALITY GRADE</span>
                <span className="text-xs font-bold text-[#211A16]">PREMIUM A+</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
