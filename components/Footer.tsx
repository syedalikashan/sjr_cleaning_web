'use client';

import { motion } from 'framer-motion';

export function Footer() {
  return (
    <footer className="bg-[#1a1f2e] text-white py-6">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-col md:flex-row justify-between items-center gap-4"
        >
          {/* Logo */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="flex items-center"
          >
            <div className="bg-white rounded-2xl px-4 py-3 shadow-lg">
              <img 
                src="/SJR_Clear.png" 
                alt="SJR Logo" 
                className="h-12 w-auto"
              />
            </div>
          </motion.div>
          
          {/* Copyright */}
          <motion.p 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
            className="text-gray-400 text-sm"
          >
            © SJR Cleaning. All rights reserved.
          </motion.p>
        </motion.div>
      </div>
    </footer>
  );
}
