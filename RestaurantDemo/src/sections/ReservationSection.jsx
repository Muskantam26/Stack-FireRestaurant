import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  updateFormField,
  submitReservationStart,
  submitReservationSuccess
} from '../store/slices/reservationSlice';
import { Calendar, Clock, Users, MapPin, Phone, User, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

export function ReservationSection() {
  const dispatch = useDispatch();
  const { formData, isSubmitting } = useSelector((state) => state.reservation);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(submitReservationStart());

    setTimeout(() => {
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.5 }
      });
      dispatch(submitReservationSuccess());
    }, 600);
  };

  return (
    <section id="reservation" className="py-24 px-6 md:px-12 bg-[#F7F3EA] relative overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-bold tracking-[0.25em] text-[#C85C32] uppercase block">
            ONLINE TABLE RESERVATION
          </span>

          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-[#211A16]">
            RESERVE YOUR TABLE
          </h2>

          <p className="text-xs md:text-sm text-[#211A16]/75">
            Book a dining experience at STACK & FIRE. Instant confirmation with zero waiting time.
          </p>
        </div>

        {/* Reservation Form Card */}
        <form
          onSubmit={handleSubmit}
          className="bg-[#FFFDF8] rounded-3xl p-8 sm:p-12 border border-[#211A16]/10 shadow-xl space-y-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Full Name */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#211A16] mb-2">
                Full Name *
              </label>
              <div className="relative">
                <User className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-[#211A16]/40" />
                <input
                  type="text"
                  required
                  placeholder="e.g. Muskan Sharma"
                  value={formData.name}
                  onChange={(e) => dispatch(updateFormField({ field: 'name', value: e.target.value }))}
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-[#F7F3EA]/60 border border-[#211A16]/15 text-xs text-[#211A16] focus:outline-none focus:border-[#C85C32]"
                />
              </div>
            </div>

            {/* Phone Number */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#211A16] mb-2">
                Phone Number *
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-[#211A16]/40" />
                <input
                  type="tel"
                  required
                  placeholder="+91 98765 43210"
                  value={formData.phone}
                  onChange={(e) => dispatch(updateFormField({ field: 'phone', value: e.target.value }))}
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-[#F7F3EA]/60 border border-[#211A16]/15 text-xs text-[#211A16] focus:outline-none focus:border-[#C85C32]"
                />
              </div>
            </div>

            {/* Restaurant Location */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#211A16] mb-2">
                Restaurant Location *
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-[#211A16]/40" />
                <select
                  value={formData.location}
                  onChange={(e) => dispatch(updateFormField({ field: 'location', value: e.target.value }))}
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-[#F7F3EA]/60 border border-[#211A16]/15 text-xs text-[#211A16] focus:outline-none focus:border-[#C85C32] appearance-none"
                >
                  <option value="Mumbai — Bandra West">Mumbai — Bandra West</option>
                  <option value="Delhi — Connaught Place">Delhi — Connaught Place</option>
                  <option value="Bangalore — Indiranagar">Bangalore — Indiranagar</option>
                </select>
              </div>
            </div>

            {/* Guests Count */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#211A16] mb-2">
                Number of Guests *
              </label>
              <div className="relative">
                <Users className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-[#211A16]/40" />
                <select
                  value={formData.guests}
                  onChange={(e) => dispatch(updateFormField({ field: 'guests', value: e.target.value }))}
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-[#F7F3EA]/60 border border-[#211A16]/15 text-xs text-[#211A16] focus:outline-none focus:border-[#C85C32] appearance-none"
                >
                  <option value="1 Guest">1 Guest</option>
                  <option value="2 Guests">2 Guests</option>
                  <option value="4 Guests">4 Guests</option>
                  <option value="6 Guests">6 Guests</option>
                  <option value="8+ Large Party">8+ Large Party</option>
                </select>
              </div>
            </div>

            {/* Date */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#211A16] mb-2">
                Date *
              </label>
              <div className="relative">
                <Calendar className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-[#211A16]/40" />
                <input
                  type="date"
                  required
                  value={formData.date}
                  onChange={(e) => dispatch(updateFormField({ field: 'date', value: e.target.value }))}
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-[#F7F3EA]/60 border border-[#211A16]/15 text-xs text-[#211A16] focus:outline-none focus:border-[#C85C32]"
                />
              </div>
            </div>

            {/* Time */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#211A16] mb-2">
                Time Slot *
              </label>
              <div className="relative">
                <Clock className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-[#211A16]/40" />
                <select
                  value={formData.time}
                  onChange={(e) => dispatch(updateFormField({ field: 'time', value: e.target.value }))}
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-[#F7F3EA]/60 border border-[#211A16]/15 text-xs text-[#211A16] focus:outline-none focus:border-[#C85C32] appearance-none"
                >
                  <option value="12:30">12:30 PM (Lunch)</option>
                  <option value="13:30">01:30 PM (Lunch)</option>
                  <option value="19:00">07:00 PM (Dinner)</option>
                  <option value="19:30">07:30 PM (Dinner)</option>
                  <option value="20:30">08:30 PM (Dinner)</option>
                  <option value="21:30">09:30 PM (Late Night)</option>
                </select>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 rounded-full bg-[#C85C32] text-[#FFFDF8] text-xs font-bold uppercase tracking-widest hover:bg-[#b04f29] transition-all shadow-lg hover:shadow-xl active:scale-95 flex items-center justify-center gap-2 mt-4"
          >
            {isSubmitting ? (
              <span>CONFIRMING TABLE...</span>
            ) : (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>BOOK A TABLE</span>
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  );
}
