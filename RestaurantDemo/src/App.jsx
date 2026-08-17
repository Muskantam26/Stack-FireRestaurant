import React, { useState } from 'react';
import { Provider } from 'react-redux';
import { store } from './store/store';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { HeroSection } from './sections/HeroSection';
import { ScrollStorySection } from './sections/ScrollStorySection';
import { VideoCinematicSection } from './sections/VideoCinematicSection';
import { TheStackSection } from './sections/TheStackSection';
import { MenuBookSection } from './sections/MenuBookSection';
import { SignatureBurgerSection } from './sections/SignatureBurgerSection';
import { RestaurantExperienceSection } from './sections/RestaurantExperienceSection';
import { LocationSection } from './sections/LocationSection';
import { ReservationSection } from './sections/ReservationSection';
import { Footer } from './sections/Footer';
import { FullMenuModal } from './components/FullMenuModal';
import { ReservationModal } from './components/ReservationModal';
import { CartDrawer } from './components/CartDrawer';

function MainApp() {
  const [heroScrollProgress, setHeroScrollProgress] = useState(0);

  return (
    <div className="min-h-screen bg-[#F7F3EA] text-[#211A16] selection:bg-[#C85C32] selection:text-white">
      {/* Global Preloader */}
      <Preloader />

      {/* Global Navbar */}
      <Navbar />

      {/* Hero 3D Unstack Section */}
      <HeroSection onScrollProgressChange={(val) => setHeroScrollProgress(val)} />

      {/* Scroll Story Section */}
      <ScrollStorySection />

      {/* Video1burger Seamless Integration Section */}
      <VideoCinematicSection />

      {/* The Stack 3D Ingredient Explorer */}
      <TheStackSection />

      {/* Flagship Signature Burger Section */}
      <SignatureBurgerSection />

      {/* Physical 3D Menu Book Section */}
      <MenuBookSection />

      {/* Restaurant Atmosphere Experience Section */}
      <RestaurantExperienceSection />

      {/* Location Finder Section */}
      <LocationSection />

      {/* Table Reservation Section */}
      <ReservationSection />

      {/* Editorial Footer */}
      <Footer />

      {/* Modals & Drawers */}
      <FullMenuModal />
      <ReservationModal />
      <CartDrawer />
    </div>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <MainApp />
    </Provider>
  );
}