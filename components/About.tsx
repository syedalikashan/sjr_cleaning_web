'use client';

import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState } from 'react';

function FeaturedAbout() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative group overflow-hidden rounded-2xl bg-white cursor-pointer shadow-lg hover:shadow-xl transition-shadow duration-300 h-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Clip-path decorative accents */}
      <motion.div 
        className="absolute -top-10 -right-10 w-32 h-32 bg-blue-500/10"
        style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 0)' }}
        animate={{ scale: isHovered ? 1.2 : 1 }}
        transition={{ duration: 0.4 }}
      />
      <motion.div 
        className="absolute bottom-20 left-0 w-24 h-24 bg-blue-500/5"
        style={{ clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }}
        animate={{ rotate: isHovered ? 45 : 0 }}
        transition={{ duration: 0.5 }}
      />
      
      <div className="relative h-full p-5 md:p-6 flex flex-col justify-center">
        <motion.div
          animate={{ scale: isHovered ? 1.1 : 1 }}
          transition={{ duration: 0.3 }}
          className="absolute top-4 left-4 inline-flex items-center justify-center w-10 h-10 md:w-12 md:h-12 bg-blue-500 rounded-2xl z-10"
        >
          <Award className="w-5 h-5 md:w-6 md:h-6 text-white" />
        </motion.div>
        
        <div className="pt-16 md:pt-0">
          <motion.h2
            className="text-gray-900 mb-3"
            animate={{ y: isHovered ? -8 : 0 }}
            transition={{ duration: 0.3 }}
          >
            SJR Cleaning
          </motion.h2>
          
          <p className="text-gray-700 max-w-lg mb-3 leading-relaxed text-sm md:text-base">
            We are a full-service cleaning and contracting company dedicated to 
            delivering exceptional results for commercial clients across the Greater Toronto Area.
          </p>
          
          <p className="text-gray-600 max-w-lg leading-relaxed text-sm md:text-base">
            Our team combines years of expertise with the latest cleaning technologies 
            to ensure your facility looks its absolute best. Whether you need regular 
            janitorial services, specialized post-construction cleanup, or comprehensive 
            facility maintenance, we have the skills and resources to exceed your expectations.
          </p>
        </div>
      </div>

      {/* Decorative corner accent */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-500/5 blur-3xl" />
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="pt-24 pb-12 md:py-16 bg-gray-50 relative overflow-hidden h-screen flex flex-col justify-between" style={{ clipPath: 'polygon(0 5%, 100% 0, 100% 100%, 0 95%)' }}>
      {/* Background decorative elements with clip-path */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gray-900/5 rounded-full blur-3xl" />
      <motion.div 
        className="absolute top-20 right-1/3 w-48 h-48 bg-blue-500/5"
        style={{ clipPath: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)' }}
        animate={{ 
          rotate: [0, 180, 360],
          scale: [1, 1.2, 1]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      
      <motion.div 
        className="container mx-auto px-4 md:px-6 relative z-10 w-full flex flex-col flex-1"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <motion.div 
          className="mb-4 md:mb-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-header text-gray-900">
            About
          </h2>
        </motion.div>

        {/* 50/50 Grid Layout */}
        <div className="grid lg:grid-cols-2 gap-4 md:gap-6 max-h-[75vh]">
          {/* Featured About - Left Half */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="h-full"
          >
            <FeaturedAbout />
          </motion.div>
          
          {/* Image Card - Right Half with clip-path */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            className="relative group overflow-hidden rounded-2xl h-full"
            style={{ clipPath: 'polygon(0 0, 100% 0, 100% 95%, 92% 100%, 0 100%)' }}
          >
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1544203557-7d71ca34c635?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tZXJjaWFsJTIwamFuaXRvciUyMGNsZWFuaW5nfGVufDF8fHx8MTc2MDgxMDMxNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="SJR Cleaning Services"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
