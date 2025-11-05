'use client';

import { Navigation } from '../components/Navigation';
import { Hero } from '../components/Hero';
import { Services } from '../components/Services';
import { About } from '../components/About';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { Contact } from '../components/Contact';
import { Footer } from '../components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen scroll-snap-container">
      <Navigation />
      <div className="scroll-snap-section">
        <Hero />
      </div>
      <div className="scroll-snap-section">
        <Services />
      </div>
      <div className="scroll-snap-section">
        <About />
      </div>
      <div className="scroll-snap-section">
        <WhyChooseUs />
      </div>
      <div className="scroll-snap-section">
        <Contact />
      </div>
      <div className="scroll-snap-section">
        <Footer />
      </div>
    </div>
  );
}
