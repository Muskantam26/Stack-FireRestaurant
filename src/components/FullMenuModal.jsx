import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  setIsFullMenuOpen,
  setActiveCategory,
  setSearchQuery,
  setSelectedDish
} from '../store/slices/menuSlice';
import { addToCart } from '../store/slices/cartSlice';
import { X, Search, Plus, Flame, Star, Filter } from 'lucide-react';

export function FullMenuModal() {
  const dispatch = useDispatch();
  const { items, activeCategory, searchQuery, isFullMenuOpen } = useSelector((state) => state.menu);

  if (!isFullMenuOpen) return null;

  const categories = ['ALL', 'STARTERS', 'SIGNATURE BURGERS', 'SIDES', 'DESSERTS', 'DRINKS'];

  const filteredItems = items.filter((item) => {
    const matchesCategory = activeCategory === 'ALL' || item.category === activeCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#211A16]/60 backdrop-blur-md transition-opacity"
        onClick={() => dispatch(setIsFullMenuOpen(false))}
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-5xl bg-[#FFFDF8] rounded-3xl shadow-2xl h-[90vh] flex flex-col overflow-hidden z-10 border border-[#211A16]/10">
        {/* Header */}
        <div className="p-6 md:p-8 bg-[#F7F3EA] border-b border-[#211A16]/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Flame className="w-5 h-5 text-[#C85C32]" />
              <span className="text-xs font-bold tracking-widest text-[#C85C32] uppercase">
                Artisanal Kitchen
              </span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#211A16]">
              FULL MENU SELECTION
            </h2>
          </div>

          <div className="flex items-center gap-4">
            {/* Search Bar */}
            <div className="relative flex-1 md:w-64">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#211A16]/40" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => dispatch(setSearchQuery(e.target.value))}
                placeholder="Search burgers, sides..."
                className="w-full pl-9 pr-4 py-2.5 rounded-full bg-[#FFFDF8] border border-[#211A16]/15 text-xs text-[#211A16] focus:outline-none focus:border-[#C85C32]"
              />
            </div>

            <button
              onClick={() => dispatch(setIsFullMenuOpen(false))}
              className="p-2.5 rounded-full bg-[#FFFDF8] border border-[#211A16]/10 hover:bg-[#C85C32] hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 p-4 md:px-8 bg-[#FFFDF8] border-b border-[#211A16]/10 overflow-x-auto no-scrollbar">
          <Filter className="w-4 h-4 text-[#C85C32] shrink-0 mr-2" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => dispatch(setActiveCategory(cat))}
              className={`px-4 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-all whitespace-nowrap ${
                activeCategory === cat
                  ? 'bg-[#C85C32] text-[#FFFDF8] shadow-md'
                  : 'bg-[#F7F3EA] text-[#211A16]/70 hover:bg-[#211A16]/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Dish Items Grid */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 bg-[#F7F3EA]/30 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.length === 0 ? (
            <div className="col-span-full py-16 text-center text-[#211A16]/50">
              No menu items match your search.
            </div>
          ) : (
            filteredItems.map((dish) => (
              <div
                key={dish.id}
                className="bg-[#FFFDF8] rounded-2xl p-4 border border-[#211A16]/8 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="relative rounded-xl overflow-hidden mb-3 aspect-4/3 bg-amber-50">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-md bg-[#211A16]/80 text-[#FFFDF8] text-[10px] font-bold tracking-widest uppercase backdrop-blur-xs">
                      {dish.tag}
                    </span>
                    <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded bg-[#FFFDF8]/90 text-[#211A16] text-[10px] font-bold">
                      {dish.calories}
                    </span>
                  </div>

                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <h3 className="font-serif font-bold text-lg text-[#211A16]">
                      {dish.name}
                    </h3>
                    <span className="font-serif font-bold text-lg text-[#C85C32]">
                      ₹{dish.price}
                    </span>
                  </div>

                  <p className="text-xs text-[#211A16]/70 line-clamp-2 mb-4 leading-relaxed">
                    {dish.description}
                  </p>
                </div>

                <button
                  onClick={() => dispatch(addToCart(dish))}
                  className="w-full py-2.5 rounded-xl bg-[#F7F3EA] hover:bg-[#C85C32] text-[#211A16] hover:text-[#FFFDF8] text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 border border-[#211A16]/10 hover:border-transparent"
                >
                  <Plus className="w-4 h-4" />
                  <span>ADD TO ORDER</span>
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
