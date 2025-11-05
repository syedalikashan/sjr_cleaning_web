'use client';

import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, ArrowRight } from 'lucide-react';

export function Contact() {
  const contactInfo = [
    {
      icon: Phone,
      title: 'Call Us',
      value: '(416) 999-2653',
      href: 'tel:4169992653',
      description: 'Available 24/7 for emergencies',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Mail,
      title: 'Email Us',
      value: 'sjrcandc@gmail.com',
      href: 'mailto:sjrcandc@gmail.com',
      description: 'Get a response within 24 hours',
      gradient: 'from-blue-600 to-blue-400',
    },
    {
      icon: MapPin,
      title: 'Visit Us',
      value: 'Greater Toronto Area',
      href: '#',
      description: 'Serving all of GTA',
      gradient: 'from-cyan-500 to-blue-500',
    },
  ];

  return (
    <section id="contact" className="py-16 md:py-24 bg-gradient-to-br from-gray-50 via-blue-50/30 to-gray-50 relative overflow-hidden">
      {/* Animated background elements */}
      <motion.div 
        className="absolute top-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute bottom-20 left-10 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl"
        animate={{ 
          scale: [1.2, 1, 1.2],
          opacity: [0.5, 0.3, 0.5]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-6 md:mb-12"
        >
          <h2 className="section-header text-gray-900">Contact Us</h2>
          <p className="hidden md:block text-gray-600 max-w-2xl mx-auto mt-6">
            Ready to experience exceptional cleaning and contracting services? 
            Reach out to us through any of these channels.
          </p>
        </motion.div>

        {/* Contact Cards Grid */}
        <div className="grid md:grid-cols-3 gap-4 md:gap-6 max-w-6xl mx-auto">
          {contactInfo.map((info, index) => {
            const Icon = info.icon;
            return (
              <motion.a
                key={info.title}
                href={info.href}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative bg-white rounded-2xl p-4 md:p-6 shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
              >
                {/* Gradient background on hover */}
                <motion.div 
                  className={`absolute inset-0 bg-gradient-to-br ${info.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                  initial={false}
                />
                
                {/* Content */}
                <div className="relative z-10 flex gap-3 md:gap-4">
                  {/* Icon */}
                  <motion.div 
                    className="flex-shrink-0"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <div className={`w-12 h-12 md:w-14 md:h-14 rounded-xl bg-gradient-to-br ${info.gradient} flex items-center justify-center group-hover:bg-white/20 transition-all duration-300`}>
                      <Icon className="h-6 w-6 md:h-7 md:w-7 text-white" />
                    </div>
                  </motion.div>
                  
                  {/* Text Content */}
                  <div className="flex-1 flex flex-col justify-center">
                    {/* Title */}
                    <h3 className="mb-2 text-gray-900 group-hover:text-white transition-colors duration-300">
                      {info.title}
                    </h3>
                    
                    {/* Description */}
                    <p className="text-xs md:text-sm text-gray-500 mb-3 md:mb-4 group-hover:text-white/80 transition-colors duration-300">
                      {info.description}
                    </p>
                    
                    {/* Value */}
                    <div className="flex items-center justify-between">
                      <span className="text-gray-900 group-hover:text-white transition-colors duration-300">
                        {info.value}
                      </span>
                      {info.href !== '#' && (
                        <ArrowRight className="h-5 w-5 text-blue-500 group-hover:text-white transform group-hover:translate-x-1 transition-all duration-300" />
                      )}
                    </div>
                  </div>
                </div>

                {/* Decorative corner */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-100 to-transparent opacity-50 group-hover:opacity-0 transition-opacity duration-300" 
                     style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 0)' }} 
                />
              </motion.a>
            );
          })}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-6 md:mt-12"
        >
          <div className="inline-block bg-white rounded-2xl px-6 py-4 md:px-8 md:py-6 shadow-lg">
            <p className="text-gray-700 mb-2">
              Need immediate assistance?
            </p>
            <a 
              href="tel:4169992653"
              className="text-blue-500 hover:text-blue-600 transition-colors inline-flex items-center gap-2 group"
            >
              <Phone className="h-5 w-5" />
              <span>Call us now at (416) 999-2653</span>
              <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
