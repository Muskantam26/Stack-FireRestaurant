import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setIsFullMenuOpen } from '../store/slices/menuSlice';
import { toggleMenuBook, setMenuBookPage } from '../store/slices/uiSlice';
import { BookOpen, ChevronLeft, ChevronRight, Plus, Sparkles, Flame } from 'lucide-react';
import { addToCart } from '../store/slices/cartSlice';

export function MenuBookSection() {
  const dispatch = useDispatch();
  const { isMenuBookOpen, menuBookPage } = useSelector((state) => state.ui);

  const pages = [
    {
      pageNumber: '01 & 02',
      leftCategory: 'STARTERS',
      leftItems: [
        { id: 's1', name: 'Crispy Chicken Bites', price: 349, desc: 'Double-dredged buttermilk fried chicken bites tossed in hot honey glaze.', image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=600&auto=format&fit=crop&q=80' },
        { id: 's2', name: 'Smoked Corn Ribs', price: 299, desc: 'Char-grilled sweet corn ribs with smoked paprika & cotija cheese.', image: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=600&auto=format&fit=crop&q=80' },
        { id: 's3', name: 'Loaded Stack Fries', price: 399, desc: 'Hand-cut fries topped with aged cheddar & smoked bacon bits.', image: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?w=600&auto=format&fit=crop&q=80' }
      ],
      rightCategory: 'SIGNATURE BURGERS',
      rightItems: [
        { id: 'b1', name: 'The Classic Stack', price: 549, desc: 'Double Angus patties, double cheddar, pickles & house sauce.', image: '/burger_hero_realistic.png' },
        { id: 'b2', name: 'Firehouse Smash', price: 599, desc: 'Flame-grilled patty, ghost pepper jack, jalapeños & habanero mayo.', image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=600&auto=format&fit=crop&q=80' },
        { id: 'b3', name: 'Truffle & Mushroom Melt', price: 649, desc: 'Dry-aged beef, black truffle garlic cream & Swiss gruyère.', image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=600&auto=format&fit=crop&q=80' },
        { id: 'b4', name: 'BBQ Bacon Stack', price: 579, desc: 'Flame-grilled beef, thick smoked bacon, onion rings & BBQ sauce.', image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=600&auto=format&fit=crop&q=80' }
      ]
    },
    {
      pageNumber: '03 & 04',
      leftCategory: 'SIDES',
      leftItems: [
        { id: 'side1', name: 'Artisanal House Fries', price: 199, desc: 'Triple-cooked russets with smoked rosemary sea salt.', image: 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=600&auto=format&fit=crop&q=80' },
        { id: 'side2', name: 'Truffle Parmesan Fries', price: 279, desc: 'Hand-cut fries tossed with white truffle oil & Parmigiano.', image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&auto=format&fit=crop&q=80' },
        { id: 'side3', name: 'Beer-Battered Onion Rings', price: 249, desc: 'Craft IPA batter sweet onion rings with spicy ranch.', image: 'https://images.unsplash.com/photo-1639024471283-03518883512d?w=600&auto=format&fit=crop&q=80' }
      ],
      rightCategory: 'DESSERTS & DRINKS',
      rightItems: [
        { id: 'd1', name: 'Skillet Brownie Sundae', price: 329, desc: 'Warm dark chocolate brownie with vanilla bean gelato.', image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&auto=format&fit=crop&q=80' },
        { id: 'd2', name: 'Salted Caramel Shake', price: 279, desc: 'Hand-spun vanilla custard blended with sea salt caramel.', image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&auto=format&fit=crop&q=80' },
        { id: 'dr1', name: 'Classic Craft Cola', price: 149, desc: 'Handcrafted small-batch cola made with real cane sugar.', image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=600&auto=format&fit=crop&q=80' },
        { id: 'dr2', name: 'Smoked Jalapeño Lemonade', price: 189, desc: 'Fresh lemon juice infused with charred jalapeño & agave.', image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&auto=format&fit=crop&q=80' }
      ]
    }
  ];

  const currentPage = pages[menuBookPage] || pages[0];

  return (
    <section id="menu-book" className="py-24 px-4 sm:px-6 md:px-12 bg-[#F7F3EA] border-b border-[#211A16]/10 relative">
      <div className="max-w-6xl mx-auto text-center">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C85C32]/10 border border-[#C85C32]/20 text-[#C85C32]">
            <BookOpen className="w-4 h-4" />
            <span className="text-[11px] font-bold tracking-[0.25em] uppercase">
              PHYSICAL 3D MENU EXPERIENCE
            </span>
          </div>

          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#211A16]">
            TAKE A LOOK INSIDE.
          </h2>

          <p className="text-xs md:text-sm text-[#211A16]/75">
            Turn the pages of our physical leather-bound menu book featuring realistic food photography.
          </p>
        </div>

        {/* 3D Menu Book Container */}
        <div className="perspective-1500 my-8">
          {!isMenuBookOpen ? (
            /* CLOSED BOOK STATE */
            <div
              onClick={() => dispatch(toggleMenuBook())}
              className="group cursor-pointer max-w-sm sm:max-w-md mx-auto aspect-[3/4] bg-[#211A16] rounded-2xl p-8 shadow-[0_30px_60px_-12px_rgba(33,26,22,0.4)] border-l-[14px] border-l-[#15100E] border-t border-b border-r border-[#FFFDF8]/15 transform transition-all duration-700 hover:rotate-y-6 hover:scale-105 flex flex-col justify-between items-center text-[#FFFDF8] relative overflow-hidden"
            >
              <div className="absolute inset-4 border border-[#D99A45]/40 rounded-xl pointer-events-none" />

              <div className="flex flex-col items-center pt-8">
                <div className="w-14 h-14 rounded-full bg-[#C85C32] flex items-center justify-center mb-4 shadow-lg">
                  <Flame className="w-8 h-8 text-[#FFFDF8]" />
                </div>
                <span className="text-xs tracking-[0.3em] text-[#D99A45] font-bold uppercase">
                  EST. 2026
                </span>
              </div>

              <div className="text-center space-y-2">
                <h3 className="font-display font-extrabold text-3xl tracking-widest text-[#FFFDF8]">
                  STACK & FIRE
                </h3>
                <p className="font-serif italic text-lg text-[#D99A45]">
                  Menu & Culinary Guide
                </p>
              </div>

              <div className="pb-6">
                <button className="px-6 py-3 rounded-full bg-[#D99A45] text-[#211A16] text-xs font-bold uppercase tracking-widest group-hover:bg-[#C85C32] group-hover:text-white transition-colors shadow-md flex items-center gap-2">
                  <BookOpen className="w-4 h-4" />
                  <span>OPEN MENU</span>
                </button>
              </div>
            </div>
          ) : (
            /* OPENED PHYSICAL BOOK STATE */
            <div className="relative max-w-4xl mx-auto bg-[#FFFDF8] rounded-3xl shadow-[0_25px_70px_-15px_rgba(33,26,22,0.3)] border-4 border-[#211A16] overflow-hidden transform-style-3d transition-all duration-700">
              <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-8 bg-gradient-to-r from-black/10 via-black/5 to-black/10 z-20 pointer-events-none hidden md:block" />

              <div className="grid grid-cols-1 md:grid-cols-2 min-h-[550px] paper-texture">
                {/* LEFT PAGE */}
                <div className="p-8 md:p-10 border-b md:border-b-0 md:border-r border-[#211A16]/15 flex flex-col justify-between text-left">
                  <div>
                    <div className="flex items-center justify-between border-b-2 border-[#C85C32] pb-3 mb-6">
                      <span className="font-serif text-2xl font-bold text-[#211A16]">
                        {currentPage.leftCategory}
                      </span>
                      <span className="text-[10px] font-bold text-[#C85C32] tracking-widest uppercase">
                        PAGE {currentPage.pageNumber.split('&')[0]}
                      </span>
                    </div>

                    <div className="space-y-6">
                      {currentPage.leftItems.map((item) => (
                        <div key={item.id} className="group flex gap-4 items-start">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-14 h-14 rounded-xl object-cover shrink-0 border border-[#211A16]/10"
                          />
                          <div className="flex-1">
                            <div className="flex items-baseline justify-between gap-2 mb-1">
                              <h4 className="font-serif text-lg font-bold text-[#211A16] group-hover:text-[#C85C32] transition-colors">
                                {item.name}
                              </h4>
                              <span className="font-serif font-bold text-base text-[#C85C32]">
                                ₹{item.price}
                              </span>
                            </div>
                            <p className="text-xs text-[#211A16]/70 leading-relaxed mb-2">
                              {item.desc}
                            </p>
                            <button
                              onClick={() => dispatch(addToCart(item))}
                              className="text-[10px] font-bold text-[#211A16]/60 hover:text-[#C85C32] uppercase tracking-wider flex items-center gap-1"
                            >
                              <Plus className="w-3 h-3" /> ADD TO BAG
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-[#211A16]/10 text-center">
                    <span className="font-serif italic text-xs text-[#211A16]/50">
                      Handcrafted fresh upon order
                    </span>
                  </div>
                </div>

                {/* RIGHT PAGE */}
                <div className="p-8 md:p-10 flex flex-col justify-between text-left">
                  <div>
                    <div className="flex items-center justify-between border-b-2 border-[#C85C32] pb-3 mb-6">
                      <span className="font-serif text-2xl font-bold text-[#211A16]">
                        {currentPage.rightCategory}
                      </span>
                      <span className="text-[10px] font-bold text-[#C85C32] tracking-widest uppercase">
                        PAGE {currentPage.pageNumber.split('&')[1]}
                      </span>
                    </div>

                    <div className="space-y-6">
                      {currentPage.rightItems.map((item) => (
                        <div key={item.id} className="group flex gap-4 items-start">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-14 h-14 rounded-xl object-cover shrink-0 border border-[#211A16]/10"
                          />
                          <div className="flex-1">
                            <div className="flex items-baseline justify-between gap-2 mb-1">
                              <h4 className="font-serif text-lg font-bold text-[#211A16] group-hover:text-[#C85C32] transition-colors">
                                {item.name}
                              </h4>
                              <span className="font-serif font-bold text-base text-[#C85C32]">
                                ₹{item.price}
                              </span>
                            </div>
                            <p className="text-xs text-[#211A16]/70 leading-relaxed mb-2">
                              {item.desc}
                            </p>
                            <button
                              onClick={() => dispatch(addToCart(item))}
                              className="text-[10px] font-bold text-[#211A16]/60 hover:text-[#C85C32] uppercase tracking-wider flex items-center gap-1"
                            >
                              <Plus className="w-3 h-3" /> ADD TO BAG
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Page Pagination Controls */}
                  <div className="pt-6 border-t border-[#211A16]/10 flex items-center justify-between">
                    <button
                      disabled={menuBookPage === 0}
                      onClick={() => dispatch(setMenuBookPage(Math.max(0, menuBookPage - 1)))}
                      className={`flex items-center gap-1 text-xs font-bold uppercase tracking-wider ${
                        menuBookPage === 0 ? 'text-[#211A16]/20 cursor-not-allowed' : 'text-[#C85C32] hover:underline'
                      }`}
                    >
                      <ChevronLeft className="w-4 h-4" /> PREV PAGES
                    </button>

                    <span className="text-[11px] font-mono text-[#211A16]/50">
                      {menuBookPage + 1} / {pages.length}
                    </span>

                    <button
                      disabled={menuBookPage === pages.length - 1}
                      onClick={() => dispatch(setMenuBookPage(Math.min(pages.length - 1, menuBookPage + 1)))}
                      className={`flex items-center gap-1 text-xs font-bold uppercase tracking-wider ${
                        menuBookPage === pages.length - 1 ? 'text-[#211A16]/20 cursor-not-allowed' : 'text-[#C85C32] hover:underline'
                      }`}
                    >
                      NEXT PAGES <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Action Button to Expand Full Menu */}
        <div className="mt-8 flex flex-wrap justify-center items-center gap-4">
          {isMenuBookOpen && (
            <button
              onClick={() => dispatch(toggleMenuBook())}
              className="px-6 py-3 rounded-full bg-[#FFFDF8] border border-[#211A16]/20 text-[#211A16] text-xs font-bold uppercase tracking-widest hover:bg-[#211A16] hover:text-white transition-all"
            >
              CLOSE BOOK
            </button>
          )}

          <button
            onClick={() => dispatch(setIsFullMenuOpen(true))}
            className="px-8 py-3.5 rounded-full bg-[#C85C32] text-[#FFFDF8] text-xs font-bold uppercase tracking-widest hover:bg-[#b04f29] transition-all shadow-lg hover:shadow-xl flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>VIEW FULL MENU</span>
          </button>
        </div>
      </div>
    </section>
  );
}
