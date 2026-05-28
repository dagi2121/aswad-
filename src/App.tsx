import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhyBranding from './components/WhyBranding';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import SocialProof from './components/SocialProof';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <div className="min-h-screen selection:bg-brand-accent selection:text-white">
      <Navbar />
      <main>
        <Hero onOpenBooking={() => setIsBookingOpen(true)} />
        <WhyBranding />
        <Services />
        <Portfolio />
        <SocialProof />
      </main>
      <Footer onOpenBooking={() => setIsBookingOpen(true)} />
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </div>
  );
}

