'use client';

import { motion } from 'framer-motion';
import { Building2, HardHat, Layers, Briefcase, Wrench } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState } from 'react';

const services = [
  {
    icon: Building2,
    title: 'Commercial Cleaning',
    description: 'Comprehensive cleaning solutions for offices, retail spaces, commercial facilities, and condominium properties. Maintain a professional environment that impresses clients and employees alike.',
    image: '/commercial_img.jpg',
    featured: true,
  },
  {
    icon: HardHat,
    title: 'Post-Construction Cleaning',
    description: 'Expert post-construction cleanup services to remove debris, dust, and residue. Transform construction sites into move-in ready spaces.',
    image: 'https://images.unsplash.com/photo-1666418093542-95ef85253732?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b3JrZXJzJTIwY2xlYW5pbmclMjBidWlsZGluZyUyMHJlbm92YXRpb258ZW58MXx8fHx8MTc2MDgwOTgzN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    icon: Layers,
    title: 'Floor Care & Maintenance',
    description: 'Professional floor cleaning, polishing, and maintenance for all surface types. Preserve the beauty and longevity of your flooring investments.',
    image: 'https://images.unsplash.com/photo-1669101602108-fa5ba89507ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmbG9vciUyMHBvbGlzaGluZyUyMG1haW50ZW5hbmNlfGVufDF8fHx8MTc2MDc5ODAxM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    icon: Briefcase,
    title: 'Janitorial & Facility Support',
    description: 'Reliable janitorial services and ongoing facility support. Customized cleaning schedules to meet your specific operational needs.',
    image: 'https://images.unsplash.com/photo-1759630814564-9dd241639270?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYW5pdG9yaWFsJTIwZmFjaWxpdHl8ZW58MXx8fHx8MTc2MDc5ODAxNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    icon: Wrench,
    title: 'Contracting Services',
    description: 'Emergency Restoration Services: Mold, Asbestos, Water Damage, Fire and Smoke damage & Reconstruction.',
    image: 'https://images.unsplash.com/photo-1694702740570-0a31ee1525c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBidWlsZGluZ3xlbnwxfHx8fDE3NjA3MzczNDd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
];

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const Icon = service.icon;

  if (service.featured) {
    return (
      <div
        className="relative group overflow-hidden rounded-2xl cursor-pointer h-full"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="absolute inset-0">
          <ImageWithFallback
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        
        <div className="relative h-full p-6 md:p-8 flex flex-col justify-between">
          <motion.div
            animate={{ scale: isHovered ? 1.1 : 1 }}
            transition={{ duration: 0.3 }}
            className="inline-flex items-center justify-center w-12 h-12 md:w-14 md:h-14 bg-white rounded-2xl"
          >
            <Icon className="w-6 h-6 md:w-7 md:h-7 text-gray-900" />
          </motion.div>
          
          <div>
            <motion.h3
              className="text-white mb-3 md:mb-4"
              animate={{ y: isHovered ? -8 : 0 }}
              transition={{ duration: 0.3 }}
            >
              {service.title}
            </motion.h3>
            <motion.p
              className="text-white/90 max-w-lg text-sm md:text-base hidden md:block"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: isHovered ? 1 : 0.9, y: isHovered ? 0 : 20 }}
              transition={{ duration: 0.3 }}
            >
              {service.description}
            </motion.p>
          </div>
        </div>

        {/* Decorative corner accent with clip-path */}
        <motion.div 
          className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 blur-3xl" 
          style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 0)' }}
        />
        <motion.div 
          className="absolute -bottom-10 -left-10 w-40 h-40 bg-white/10"
          style={{ clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }}
          animate={{ rotate: isHovered ? 45 : 0 }}
          transition={{ duration: 0.5 }}
        />
      </div>
    );
  }

  return (
    <div
      className="relative group overflow-hidden rounded-2xl cursor-pointer bg-white h-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ clipPath: isHovered ? 'polygon(0 0, 100% 0, 100% 90%, 95% 100%, 0 100%)' : 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}
    >
      <div className="relative h-full">
        <div className="absolute inset-0">
          <ImageWithFallback
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        
        <div className="relative h-full p-4 md:p-6 flex flex-col justify-between">
          <motion.div
            animate={{ scale: isHovered ? 1.15 : 1, rotate: isHovered ? 5 : 0 }}
            transition={{ duration: 0.3 }}
            className="inline-flex items-center justify-center w-10 h-10 md:w-12 md:h-12 bg-white rounded-xl self-start"
          >
            <Icon className="w-5 h-5 md:w-6 md:h-6 text-gray-900" />
          </motion.div>
          
          <div>
            <h3 className="text-white text-base md:text-lg mb-2">{service.title}</h3>
            <p className="text-white/90 text-sm hidden md:block">
              {service.description}
            </p>
          </div>
        </div>

        {/* Hover border effect with clip-path accent */}
        <motion.div
          className="absolute inset-0 border-2 border-blue-500 rounded-2xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        />
        
        {/* Clip-path decorative element */}
        <motion.div 
          className="absolute -top-5 -right-5 w-24 h-24 bg-blue-500/30"
          style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 0)' }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: isHovered ? 1 : 0, scale: isHovered ? 1 : 0 }}
          transition={{ duration: 0.4 }}
        />
      </div>
    </div>
  );
}

export function Services() {
  return (
    <section id="services" className="pt-24 pb-12 md:py-16 bg-white relative overflow-hidden h-screen flex flex-col justify-between" style={{ clipPath: 'polygon(0 5%, 100% 0, 100% 95%, 0 100%)' }}>
      {/* Background decorative elements with clip-path */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gray-900/5 rounded-full blur-3xl" />
      <motion.div 
        className="absolute top-1/4 left-10 w-32 h-32 bg-blue-500/10"
        style={{ clipPath: 'polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)' }}
        animate={{ rotate: 360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      />
      <motion.div 
        className="absolute bottom-1/4 right-20 w-40 h-40 bg-gray-900/5"
        style={{ clipPath: 'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)' }}
        animate={{ rotate: -360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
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
            Services
          </h2>
        </motion.div>

        {/* 50/50 Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 flex-1">
          {/* Featured Service - Left Half */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="h-full lg:row-span-2"
          >
            <ServiceCard service={services[0]} index={0} />
          </motion.div>
          
          {/* Other Services - Right Half in 2x2 Grid */}
          {services.slice(1).map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
              className="h-full"
            >
              <ServiceCard service={service} index={index + 1} />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
