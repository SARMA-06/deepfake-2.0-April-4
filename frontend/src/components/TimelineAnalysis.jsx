import React from 'react';
import { motion } from 'framer-motion';

export default function TimelineAnalysis({ timeline }) {
  if (!timeline || timeline.length === 0) return null;

  return (
    <div className="flex flex-col gap-2 w-full mt-4">
      <div className="flex justify-between items-center text-[9px] uppercase font-black tracking-widest text-gray-400 mb-1">
        <span>Timeline Forensics</span>
        <span>{timeline.length} Segments</span>
      </div>
      <div className="w-full flex h-6 rounded-md overflow-hidden gap-[1px] bg-white/5 border border-white/10 p-[1px]">
        {timeline.map((segment, idx) => {
          const isFake = segment.verdict === 'FAKE';
          return (
            <motion.div
              key={idx}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: '100%', opacity: 1 }}
              transition={{ delay: idx * 0.1, duration: 0.4 }}
              className={`flex-1 relative group cursor-pointer ${isFake ? 'bg-rose-500' : 'bg-emerald-500'} hover:opacity-80 transition-opacity`}
            >
               {/* Tooltip */}
               <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-black/90 border border-white/10 px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50 whitespace-nowrap shadow-xl">
                  <div className="text-[10px] font-bold text-white uppercase tracking-widest mb-1">Frames {segment.frames}</div>
                  <div className={`text-[9px] font-black uppercase ${isFake ? 'text-rose-500' : 'text-emerald-500'}`}>
                    {segment.verdict} ({segment.confidence}%)
                  </div>
               </div>
            </motion.div>
          );
        })}
      </div>
      <div className="flex justify-between text-[8px] uppercase tracking-widest text-gray-500 mt-1">
         <span>0s</span>
         <span>Duration</span>
      </div>
    </div>
  );
}
