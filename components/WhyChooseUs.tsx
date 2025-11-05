'use client';

import { motion } from 'framer-motion';
import { Settings, Clock, Award, Users, Sparkles, ThumbsUp } from 'lucide-react';

const features = [
  {
    icon: Settings,
    title: 'Custom Solutions',
    description: 'Tailored cleaning plans designed for your specific needs.',
  },
  {
    icon: Clock,
    title: '24/7 Availability',
    description: 'Round-the-clock support and emergency services.',
  },
  {
    icon: Award,
    title: 'Certified Professionals',
    description: 'Trained and certified cleaning specialists.',
  },
  {
    icon: Users,
    title: 'Experienced Team',
    description: 'Years of industry expertise and knowledge.',
  },
  {
    icon: Sparkles,
    title: 'Eco-Friendly',
    description: 'Sustainable and environmentally safe products.',
  },
  {
    icon: ThumbsUp,
    title: 'Quality Guarantee',
    description: '100% satisfaction guaranteed on all services.',
  },
];

export function WhyChooseUs() {
  return (
    <section id="why-us" className="py-24 bg-gray-900 text-white relative overflow-hidden" style={{ clipPath: 'polygon(0 0, 100% 5%, 100% 100%, 0 95%)' }}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }} />
      </div>
      
      {/* Animated clip-path shapes */}
      <motion.div 
        className="absolute top-1/4 right-10 w-56 h-56 bg-blue-500/10"
        style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}
        animate={{ 
          rotate: [0, 360],
          scale: [1, 1.15, 1]
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      />
      <motion.div 
        className="absolute bottom-20 left-20 w-40 h-40 bg-white/5"
        style={{ clipPath: 'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)' }}
        animate={{ 
          rotate: [360, 0]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-header text-white">Why Us</h2>
          <p className="text-gray-400 max-w-2xl mx-auto mt-6">
            We&apos;re committed to delivering exceptional service and building lasting 
            relationships with our clients through reliability, quality, and professionalism.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ 
                  duration: 0.5, 
                  delay: index * 0.1,
                  ease: [0.25, 0.46, 0.45, 0.94]
                }}
                className="group"
              >
                <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-4 md:p-6 h-full hover:bg-white/10 transition-all duration-300 hover:border-white/20 overflow-hidden">
                  {/* Clip-path accent on hover */}
                  <motion.div 
                    className="absolute -top-8 -right-8 w-20 h-20 bg-blue-500/20"
                    style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 0)' }}
                    initial={{ scale: 0, opacity: 0 }}
                    whileHover={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                  <motion.div 
                    initial={{ scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 + 0.2, ease: "easeOut" }}
                    className="bg-blue-500 w-10 h-10 md:w-12 md:h-12 rounded-lg flex items-center justify-center mb-3 md:mb-4 group-hover:scale-110 transition-transform duration-300 relative z-10"
                  >
                    <Icon className="h-5 w-5 md:h-6 md:w-6 text-white" />
                  </motion.div>
                  <h3 className="text-white relative z-10">{feature.title}</h3>
                  <p className="text-gray-400 relative z-10 mt-2 hidden md:block">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
