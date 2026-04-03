import React from 'react';
import { motion } from 'framer-motion';

const Loader = ({ message = "Scanning Truth..." }) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 min-h-[300px] w-full z-10">
      <div className="relative w-24 h-24 flex items-center justify-center mb-6">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 border-4 border-transparent border-t-brand-500 rounded-full shadow-[0_0_15px_rgba(0,240,255,0.8)]"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          className="absolute inset-2 border-4 border-transparent border-b-accent-red rounded-full"
        />
        <div className="w-10 h-10 bg-brand-500/20 rounded-full animate-pulse shadow-[0_0_20px_rgba(0,240,255,1)]" />
      </div>
      <motion.h4
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        className="text-brand-500 text-xl font-bold tracking-[0.2em] uppercase neon-text-brand"
      >
        {message}
      </motion.h4>
      <p className="text-gray-400 mt-2 text-sm">Deep Neural Net Activating...</p>
    </div>
  );
};

export default Loader;
