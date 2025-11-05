'use client';

import { motion } from 'framer-motion';

export function Hero() {
  return (
    <section className="relative h-screen min-h-[700px] flex items-end overflow-hidden pb-16 md:pb-20" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 95%, 0 100%)' }}>
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/main_img.jpg"
          alt="SJR Cleaning Services"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-4xl">
          <div className="mb-24">
            <h1 className="text-white uppercase tracking-wider text-4xl md:text-5xl lg:text-6xl">
              <motion.span
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="inline-block mr-4"
              >
                Delivering
              </motion.span>
              <motion.span
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
                className="inline-block"
              >
                Excellence
              </motion.span>
            </h1>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-white/20">
            {[
              { label: 'Established', value: 'Professional Service' },
              { label: 'Available', value: '24/7 Support' },
              { label: 'Response Time', value: 'Same Day Service' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.15, ease: "easeOut" }}
              >
                <div className="text-white/60 uppercase tracking-wider mb-3 text-sm">
                  {stat.label}
                </div>
                <div className="text-white text-2xl md:text-3xl">
                  {stat.value}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
