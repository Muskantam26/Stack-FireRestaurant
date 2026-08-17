import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  setCartOpen,
  removeFromCart,
  updateQuantity,
  completeOrder,
  resetOrderSuccess
} from '../store/slices/cartSlice';
import { X, Plus, Minus, ShoppingBag, Trash2, CheckCircle2, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

export function CartDrawer() {
  const dispatch = useDispatch();
  const { items, isCartOpen, orderSuccess } = useSelector((state) => state.cart);

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const deliveryFee = subtotal > 799 ? 0 : 49;
  const tax = Math.round(subtotal * 0.05);
  const grandTotal = subtotal + deliveryFee + tax;
  const freeDeliveryThreshold = 799;
  const remainingForFreeDelivery = Math.max(0, freeDeliveryThreshold - subtotal);

  const handleCheckout = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
    dispatch(completeOrder());
  };

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#211A16]/40 backdrop-blur-xs transition-opacity"
        onClick={() => dispatch(setCartOpen(false))}
      />

      {/* Slide-over Content Container */}
      <div className="relative w-full max-w-md bg-[#FFFDF8] h-full shadow-2xl flex flex-col justify-between z-10 border-l border-[#211A16]/10">
        {/* Header */}
        <div className="p-6 border-b border-[#211A16]/10 flex items-center justify-between bg-[#F7F3EA]/50">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-full bg-[#C85C32]/10 text-[#C85C32]">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <h2 className="font-display font-bold text-lg uppercase tracking-wider text-[#211A16]">
              Your Order
            </h2>
          </div>
          <button
            onClick={() => dispatch(setCartOpen(false))}
            className="p-2 rounded-full hover:bg-[#211A16]/5 text-[#211A16]/70 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Delivery Bar */}
        {subtotal > 0 && !orderSuccess && (
          <div className="bg-[#687653]/10 px-6 py-2.5 border-b border-[#687653]/20 text-xs text-[#687653] font-semibold flex items-center justify-between">
            {remainingForFreeDelivery > 0 ? (
              <span>Add ₹{remainingForFreeDelivery} more for Free Delivery!</span>
            ) : (
              <span className="flex items-center gap-1.5 font-bold">
                <CheckCircle2 className="w-4 h-4 text-[#687653]" /> You unlocked Free Delivery!
              </span>
            )}
          </div>
        )}

        {/* Items List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {orderSuccess ? (
            <div className="py-12 text-center flex flex-col items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-[#687653]/20 text-[#687653] flex items-center justify-center mb-4 animate-bounce">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#211A16] mb-2">
                Order Received!
              </h3>
              <p className="text-sm text-[#211A16]/70 max-w-xs mb-6">
                Your order has been sent to our kitchen. We're assembling your flame-grilled meal layer by layer.
              </p>
              <button
                onClick={() => {
                  dispatch(resetOrderSuccess());
                  dispatch(setCartOpen(false));
                }}
                className="px-6 py-3 rounded-full bg-[#C85C32] text-[#FFFDF8] text-xs font-bold uppercase tracking-widest hover:bg-[#b04f29] transition-all"
              >
                Back to Site
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center flex flex-col items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-[#F7F3EA] text-[#211A16]/40 flex items-center justify-center mb-4">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <p className="font-serif text-lg text-[#211A16]/60 italic mb-2">
                Your bag is empty.
              </p>
              <p className="text-xs text-[#211A16]/50">
                Explore our signature flame-grilled menu to start stacking.
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 p-3 rounded-xl bg-[#F7F3EA]/60 border border-[#211A16]/5 hover:border-[#C85C32]/30 transition-all"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 rounded-lg object-cover bg-amber-100"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-serif font-bold text-base text-[#211A16] truncate">
                    {item.name}
                  </h4>
                  <p className="text-xs text-[#C85C32] font-semibold">₹{item.price}</p>
                  <p className="text-[11px] text-[#211A16]/50 truncate">{item.options}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}
                    className="p-1 rounded-full bg-[#FFFDF8] border border-[#211A16]/10 text-[#211A16] hover:bg-[#C85C32] hover:text-white transition-colors"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-xs font-bold w-4 text-center text-[#211A16]">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}
                    className="p-1 rounded-full bg-[#FFFDF8] border border-[#211A16]/10 text-[#211A16] hover:bg-[#C85C32] hover:text-white transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => dispatch(removeFromCart(item.id))}
                    className="p-1.5 ml-1 text-[#211A16]/40 hover:text-red-600 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Totals */}
        {items.length > 0 && !orderSuccess && (
          <div className="p-6 border-t border-[#211A16]/10 bg-[#F7F3EA]/50 space-y-4">
            <div className="space-y-1.5 text-xs text-[#211A16]/70">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Taxes (5%)</span>
                <span>₹{tax}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Fee</span>
                <span>{deliveryFee === 0 ? <span className="text-[#687653] font-bold">FREE</span> : `₹${deliveryFee}`}</span>
              </div>
              <div className="flex justify-between text-base font-bold text-[#211A16] pt-2 border-t border-[#211A16]/10">
                <span>Total Amount</span>
                <span className="text-[#C85C32]">₹{grandTotal}</span>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              className="w-full py-4 rounded-full bg-[#C85C32] text-[#FFFDF8] text-xs font-bold uppercase tracking-widest hover:bg-[#b04f29] transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl active:scale-95"
            >
              <span>CHECKOUT DEMO</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
