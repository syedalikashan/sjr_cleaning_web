'use client';

import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Menu, X, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollContainer = document.querySelector('.scroll-snap-container');
      const scrollY = scrollContainer?.scrollTop || window.scrollY;
      setIsScrolled(scrollY > 50);
    };
    
    const scrollContainer = document.querySelector('.scroll-snap-container');
    if (scrollContainer) {
      scrollContainer.addEventListener('scroll', handleScroll);
      return () => scrollContainer.removeEventListener('scroll', handleScroll);
    } else {
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, []);

  const navItems = ['Services', 'About', 'Why Us', 'Contact'];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, item: string) => {
    e.preventDefault();
    const scrollContainer = document.querySelector('.scroll-snap-container');
    const sectionId = item.toLowerCase().replace(/ /g, '-');
    const section = document.getElementById(sectionId);
    
    if (section && scrollContainer) {
      const sectionWrapper = section.closest('.scroll-snap-section');
      if (sectionWrapper) {
        sectionWrapper.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        section.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsMobileMenuOpen(false);
  };

  const handleLogoClick = () => {
    const scrollContainer = document.querySelector('.scroll-snap-container');
    if (scrollContainer) {
      scrollContainer.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-6">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          {/* Logo - Moved 50% to the left */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="relative md:-ml-16"
          >
            <button
              onClick={handleLogoClick}
              className="bg-white rounded-2xl px-4 py-3 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-xl"
              aria-label="Go to top"
            >
              <img 
                src="/SJR_Clear.png" 
                alt="SJR Logo" 
                className="h-12 md:h-20 w-auto"
              />
            </button>
          </motion.div>

          {/* Desktop Navigation - Pill Container */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="hidden md:flex items-center bg-white rounded-2xl shadow-lg"
          >
            <div className="flex items-center gap-8 px-8 py-5">
              {navItems.map((item, index) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(/ /g, '-')}`}
                  onClick={(e) => handleNavClick(e, item)}
                  className="text-gray-900 transition-colors hover:text-blue-500"
                >
                  {item}
                </a>
              ))}
            </div>
            <a
              href="tel:+14169992653"
              className="bg-blue-500 hover:bg-blue-600 transition-colors rounded-xl px-6 py-3.5 mr-2 flex items-center gap-2 text-white"
            >
              <Phone size={20} />
              <span>Get Quote</span>
            </a>
          </motion.div>

          {/* Mobile Buttons */}
          <div className="md:hidden flex items-center gap-3">
            <a
              href="tel:+14169992653"
              className="bg-blue-500 hover:bg-blue-600 transition-colors rounded-xl px-4 py-3 flex items-center text-white"
              aria-label="Call now"
            >
              <Phone size={20} />
            </a>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`transition-all duration-300 rounded-xl px-4 py-3 text-white ${
                isScrolled ? 'backdrop-blur-md bg-blue-600/60 shadow-lg shadow-blue-500/30' : 'bg-white/10 backdrop-blur-sm hover:bg-white/20'
              }`}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t"
          >
            <div className="container mx-auto px-4 py-6 flex flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(/ /g, '-')}`}
                  onClick={(e) => handleNavClick(e, item)}
                  className="text-gray-900 py-2 hover:opacity-70 transition-opacity"
                >
                  {item}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
