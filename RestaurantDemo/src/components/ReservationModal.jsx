import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { closeConfirmedModal } from '../store/slices/reservationSlice';
import { CheckCircle2, Calendar, Clock, MapPin, Users, X, Flame } from 'lucide-react';
import confetti from 'canvas-confetti';

export function ReservationModal() {
  const dispatch = useDispatch();
  const { isConfirmedModalOpen, confirmedDetails } = useSelector((state) => state.reservation);

  if (!isConfirmedModalOpen || !confirmedDetails) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#211A16]/60 backdrop-blur-md transition-opacity"
        onClick={() => dispatch(closeConfirmedModal())}
      />

      {/* Card */}
      <div className="relative w-full max-w-lg bg-[#FFFDF8] rounded-3xl p-8 shadow-2xl z-10 border border-[#211A16]/10 text-center flex flex-col items-center">
        <button
          onClick={() => dispatch(closeConfirmedModal())}
          className="absolute top-6 right-6 p-2 rounded-full hover:bg-[#211A16]/5 text-[#211A16]/60"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-16 h-16 rounded-full bg-[#687653]/15 text-[#687653] flex items-center justify-center mb-4">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <span className="text-xs font-bold tracking-[0.2em] text-[#C85C32] uppercase mb-1">
          RESERVATION CONFIRMED
        </span>

        <h3 className="font-serif text-3xl font-bold text-[#211A16] mb-2">
          TABLE CONFIRMED.
        </h3>
        <p className="font-serif italic text-[#C85C32] text-lg mb-6">
          "Your evening starts here."
        </p>

        {/* Confirmation Details Card */}
        <div className="w-full bg-[#F7F3EA] rounded-2xl p-5 text-left border border-[#211A16]/8 space-y-3 text-xs mb-6">
          <div className="flex items-center justify-between pb-2 border-b border-[#211A16]/10">
            <span className="text-[#211A16]/60">Confirmation ID</span>
            <span className="font-mono font-bold text-[#C85C32] text-sm">
              {confirmedDetails.confirmationId}
            </span>
          </div>

          <div className="flex items-center gap-3 text-[#211A16]">
            <MapPin className="w-4 h-4 text-[#C85C32] shrink-0" />
            <span className="font-semibold">{confirmedDetails.location}</span>
          </div>

          <div className="flex items-center gap-3 text-[#211A16]">
            <Calendar className="w-4 h-4 text-[#C85C32] shrink-0" />
            <span className="font-semibold">{confirmedDetails.date}</span>
          </div>

          <div className="flex items-center gap-3 text-[#211A16]">
            <Clock className="w-4 h-4 text-[#C85C32] shrink-0" />
            <span className="font-semibold">{confirmedDetails.time} PM</span>
          </div>

          <div className="flex items-center gap-3 text-[#211A16]">
            <Users className="w-4 h-4 text-[#C85C32] shrink-0" />
            <span className="font-semibold">{confirmedDetails.guests}</span>
          </div>
        </div>

        <button
          onClick={() => dispatch(closeConfirmedModal())}
          className="w-full py-4 rounded-full bg-[#C85C32] text-[#FFFDF8] font-bold text-xs uppercase tracking-widest hover:bg-[#b04f29] transition-all shadow-md"
        >
          GREAT, SEE YOU THEN!
        </button>
      </div>
    </div>
  );
}
