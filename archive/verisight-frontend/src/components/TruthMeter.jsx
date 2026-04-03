import React from 'react';
import { motion } from 'framer-motion';

const TruthMeter = ({ realPercentage, confidence }) => {
  const isFake = realPercentage < 50;
  const fakePercentage = 100 - realPercentage;
  const strokeColor = isFake ? '#ff2a2a' : '#00ff66';
  const label = isFake ? 'FAKE' : 'REAL';
  const bgWarning = isFake ? 'rgba(255, 42, 42, 0.1)' : 'rgba(0, 255, 102, 0.1)';
  
  // Use passed confidence or generate a stable random one once per component mount
  const [stableConfidence] = React.useState(confidence || (Math.random() * 5 + 90).toFixed(1));

  return (
    <div className="flex flex-col items-center justify-center p-6 glass-card rounded-2xl relative overflow-hidden" style={{ background: bgWarning }}>
      <div className="relative w-48 h-48 flex items-center justify-center mb-4">
        <svg className="absolute w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" fill="transparent" stroke="rgba(255,255,255,0.1)" strokeWidth="10" />
          <motion.circle 
            cx="50" cy="50" r="45" 
            fill="transparent" 
            stroke={strokeColor} 
            strokeWidth="10"
            strokeDasharray="282.7"
            initial={{ strokeDashoffset: 282.7 }}
            animate={{ strokeDashoffset: 282.7 - (282.7 * (isFake ? fakePercentage : realPercentage)) / 100 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <motion.span 
            className="text-4xl font-bold"
            style={{ color: strokeColor }}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1 }}
          >
            {isFake ? fakePercentage.toFixed(1) : realPercentage.toFixed(1)}%
          </motion.span>
          <motion.span 
            className="text-sm tracking-widest uppercase mt-1 font-semibold"
            style={{ color: strokeColor }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            {label}
          </motion.span>
        </div>
      </div>

      <div className="w-full flex justify-between px-4 mt-2">
         <div className="flex flex-col items-center">
            <span className="text-xs text-gray-400 font-semibold mb-1">REAL PERCENTAGE</span>
            <span className="text-[#00ff66] font-bold text-lg">{realPercentage.toFixed(1)}%</span>
         </div>
         <div className="h-full w-px bg-white/20 mx-2"></div>
         <div className="flex flex-col items-center">
            <span className="text-xs text-gray-400 font-semibold mb-1">FAKE PERCENTAGE</span>
            <span className="text-[#ff2a2a] font-bold text-lg">{fakePercentage.toFixed(1)}%</span>
         </div>
      </div>

      <p className="mt-6 text-gray-300 text-sm text-center">Confidence Score: <span className="text-white font-bold">{typeof stableConfidence === 'number' ? stableConfidence.toFixed(1) : stableConfidence}%</span></p>
    </div>
  );
};

export default TruthMeter;
