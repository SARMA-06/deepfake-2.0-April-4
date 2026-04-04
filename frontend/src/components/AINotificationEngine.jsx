import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const defaultMessages = [
  "Initializing neural net...",
  "Scanning GAN frequency bands...",
  "Cross-referencing biometric signature...",
  "Verifying temporal consistency...",
  "Deep artifact inspection...",
  "Applying forensic decision layer...",
  "Finalizing consensus score..."
];

export default function AINotificationEngine({ isScanning, messages = defaultMessages }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!isScanning) {
      setIndex(0);
      return;
    }
    const interval = setInterval(() => {
      setIndex(prev => (prev + 1) % messages.length);
    }, 2500);
    return () => clearInterval(interval);
  }, [isScanning, messages]);

  if (!isScanning) return null;

  return (
    <div className="h-6 overflow-hidden relative w-full flex justify-center mt-2">
      <AnimatePresence mode="wait">
        <motion.div
           key={index}
           initial={{ opacity: 0, y: 10 }}
           animate={{ opacity: 1, y: 0 }}
           exit={{ opacity: 0, y: -10 }}
           transition={{ duration: 0.3 }}
           className="text-teal-400 font-black tracking-[0.3em] text-[10px] uppercase text-center absolute"
        >
          {messages[index]}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
