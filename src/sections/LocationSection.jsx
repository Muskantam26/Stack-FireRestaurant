import React, { useState } from 'react';
import { MapPin, Clock, Phone, Navigation, ArrowUpRight } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { setReservationLocation } from '../store/slices/reservationSlice';

export function LocationSection() {
  const dispatch = useDispatch();
  const [selectedLocation, setSelectedLocation] = useState(0);

  const locations = [
    {
      city: 'MUMBAI',
      area: 'Bandra West — Waterfield Road',
      address: 'Plot 42, Waterfield Road, Bandra West, Mumbai 400050',
      phone: '+91 98200 11223',
      hours: 'OPEN TODAY · 11:00 AM — 11:30 PM',
      mapQuery: 'Bandra+West+Mumbai',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&auto=format&fit=crop&q=80'
    },
    {
      city: 'DELHI',
      area: 'Connaught Place — Inner Circle',
      address: 'Block H-14, Inner Circle, Connaught Place, New Delhi 110001',
      phone: '+91 98110 44556',
      hours: 'OPEN TODAY · 11:00 AM — 11:30 PM',
      mapQuery: 'Connaught+Place+Delhi',
      image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=600&auto=format&fit=crop&q=80'
    },
    {
      city: 'BANGALORE',
      area: 'Indiranagar — 100 Feet Road',
      address: '100 Feet Road, 12th Main Corner, Indiranagar, Bangalore 560038',
      phone: '+91 98800 77889',
      hours: 'OPEN TODAY · 11:00 AM — 11:30 PM',
      mapQuery: 'Indiranagar+Bangalore',
      image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&auto=format&fit=crop&q=80'
    }
  ];

  const activeLoc = locations[selectedLocation];

  return (
    <section id="locations" className="py-24 px-6 md:px-12 bg-[#FFFDF8] border-b border-[#211A16]/10 relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-xs font-bold tracking-[0.25em] text-[#C85C32] uppercase mb-2 block">
              FIND YOUR NEAREST TABLE
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-[#211A16]">
              OUR LOCATIONS
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#687653]/10 border border-[#687653]/20 text-[#687653] text-xs font-bold">
            <Clock className="w-4 h-4" />
            <span>OPEN TODAY · 11:00 AM — 11:30 PM</span>
          </div>
        </div>

        {/* Location Selector Tabs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: City Cards */}
          <div className="lg:col-span-5 space-y-4">
            {locations.map((loc, idx) => {
              const isSelected = selectedLocation === idx;
              return (
                <div
                  key={loc.city}
                  onClick={() => {
                    setSelectedLocation(idx);
                    dispatch(setReservationLocation(`${loc.city} — ${loc.area}`));
                  }}
                  className={`p-6 rounded-3xl border cursor-pointer transition-all duration-300 ${
                    isSelected
                      ? 'bg-[#F7F3EA] border-[#C85C32] shadow-md'
                      : 'bg-[#FFFDF8] border-[#211A16]/10 hover:border-[#211A16]/30'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-serif text-2xl font-bold text-[#211A16]">
                      {loc.city}
                    </span>
                    {isSelected && (
                      <span className="px-3 py-1 rounded-full bg-[#C85C32] text-[#FFFDF8] text-[10px] font-bold tracking-widest uppercase">
                        SELECTED
                      </span>
                    )}
                  </div>

                  <p className="text-xs font-bold text-[#C85C32] mb-3">{loc.area}</p>
                  <p className="text-xs text-[#211A16]/70 leading-relaxed mb-4">{loc.address}</p>

                  <div className="flex items-center justify-between text-xs text-[#211A16]/60 pt-3 border-t border-[#211A16]/10">
                    <span className="flex items-center gap-1.5 font-mono">{loc.phone}</span>
                    <a
                      href={`https://maps.google.com/?q=${encodeURIComponent(loc.mapQuery)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-[#211A16] hover:text-[#C85C32] flex items-center gap-1"
                    >
                      <span>GET DIRECTIONS</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Selected City Visual & Map Preview */}
          <div className="lg:col-span-7 bg-[#F7F3EA] rounded-3xl p-8 border border-[#211A16]/10 shadow-lg space-y-6">
            <div className="relative h-64 sm:h-80 rounded-2xl overflow-hidden border border-[#211A16]/10">
              <img
                src={activeLoc.image}
                alt={activeLoc.city}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#211A16]/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <span className="text-xs font-bold tracking-widest text-[#D99A45] uppercase">
                  RESTAURANT FLAGSHIP
                </span>
                <h3 className="font-serif text-3xl font-bold">
                  {activeLoc.city} HUB
                </h3>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-[#FFFDF8] border border-[#211A16]/10">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-full bg-[#C85C32]/10 text-[#C85C32]">
                  <Navigation className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-base text-[#211A16]">
                    {activeLoc.area}
                  </h4>
                  <p className="text-xs text-[#211A16]/60">Valet parking & Outdoor seating available</p>
                </div>
              </div>

              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(activeLoc.mapQuery)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full bg-[#211A16] text-[#FFFDF8] text-xs font-bold uppercase tracking-widest hover:bg-[#C85C32] transition-colors text-center shrink-0"
              >
                OPEN MAPS
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
