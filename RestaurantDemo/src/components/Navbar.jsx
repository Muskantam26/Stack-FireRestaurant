import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleCart } from '../store/slices/cartSlice';
import { toggleMobileNav, setMobileNavOpen } from '../store/slices/uiSlice';
import { setIsFullMenuOpen } from '../store/slices/menuSlice';
import { Flame, ShoppingBag, Menu, X, ChevronRight } from 'lucide-react';

export function Navbar() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const isMobileNavOpen = useSelector((state) => state.ui.isMobileNavOpen);
  const [isScrolled, setIsScrolled] = useState(false);

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'STORY', href: '#story' },
    { label: 'THE STACK', href: '#the-stack' },
    { label: 'MENU', href: '#menu-book' },
    { label: 'LOCATIONS', href: '#locations' },
    { label: 'RESERVATION', href: '#reservation' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#F7F3EA]/90 backdrop-blur-md py-4 shadow-sm border-b border-[#211A16]/5'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-full bg-[#C85C32] text-[#FFFDF8] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <Flame className="w-5 h-5 fill-current" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-xl tracking-wider text-[#211A16] leading-none">
                STACK & FIRE
              </span>
              <span className="text-[10px] tracking-[0.25em] text-[#C85C32] font-semibold uppercase mt-0.5">
                HANDCRAFTED
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs font-semibold tracking-widest text-[#211A16]/80 hover:text-[#C85C32] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#C85C32] hover:after:w-full after:transition-all"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Action CTA & Cart */}
          <div className="flex items-center gap-4">
            {/* Cart Button */}
            <button
              onClick={() => dispatch(toggleCart())}
              className="relative p-2.5 rounded-full bg-[#FFFDF8] border border-[#211A16]/10 text-[#211A16] hover:border-[#C85C32] hover:text-[#C85C32] transition-all shadow-sm group"
              aria-label="Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalCartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#C85C32] text-white text-[11px] font-bold flex items-center justify-center animate-bounce">
                  {totalCartCount}
                </span>
              )}
            </button>

            {/* Desktop ORDER NOW Button */}
            <button
              onClick={() => dispatch(setIsFullMenuOpen(true))}
              className="hidden sm:flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C85C32] text-[#FFFDF8] text-xs font-bold tracking-widest uppercase hover:bg-[#b04f29] transition-all shadow-md hover:shadow-lg active:scale-95"
            >
              <span>ORDER NOW</span>
              <ChevronRight className="w-4 h-4" />
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => dispatch(toggleMobileNav())}
              className="md:hidden p-2.5 rounded-full bg-[#FFFDF8] border border-[#211A16]/10 text-[#211A16]"
              aria-label="Toggle Menu"
            >
              {isMobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      {isMobileNavOpen && (
        <div className="fixed inset-0 z-50 bg-[#F7F3EA] flex flex-col justify-between p-8 md:hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-full bg-[#C85C32] text-[#FFFDF8] flex items-center justify-center">
                <Flame className="w-5 h-5 fill-current" />
              </div>
              <span className="font-display font-bold text-xl tracking-wider text-[#211A16]">
                STACK & FIRE
              </span>
            </div>
            <button
              onClick={() => dispatch(setMobileNavOpen(false))}
              className="p-2.5 rounded-full bg-[#FFFDF8] border border-[#211A16]/10"
            >
              <X className="w-6 h-6 text-[#211A16]" />
            </button>
          </div>

          <div className="flex flex-col gap-6 my-auto">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => dispatch(setMobileNavOpen(false))}
                className="font-serif text-3xl text-[#211A16] hover:text-[#C85C32] transition-colors flex items-center justify-between border-b border-[#211A16]/10 pb-4"
              >
                <span>{link.label}</span>
                <ChevronRight className="w-6 h-6 text-[#C85C32]" />
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <button
              onClick={() => {
                dispatch(setMobileNavOpen(false));
                dispatch(setIsFullMenuOpen(true));
              }}
              className="w-full py-4 rounded-full bg-[#C85C32] text-[#FFFDF8] font-bold tracking-widest text-sm uppercase text-center shadow-lg"
            >
              ORDER NOW
            </button>
            <p className="text-center text-xs text-[#211A16]/60">
              Mumbai · Delhi · Bangalore
            </p>
          </div>
        </div>
      )}
    </>
  );
}
