import React from 'react';
import { ShieldAlert, Info, AlertTriangle, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const ExplanationPanel = ({ explanations, type }) => {
  return (
    <div className="glass-card rounded-2xl p-6 h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold flex items-center gap-2">
          <Info className="text-brand-500 w-5 h-5" /> AI Explainability
        </h3>
        <span className="text-xs bg-dark-900 border border-brand-500/30 px-3 py-1 rounded-full text-brand-500 font-medium tracking-wide shadow-[0_0_10px_rgba(0,240,255,0.2)]">Beta Engine</span>
      </div>

      <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
        {explanations.map((item, idx) => (
          <motion.div 
            key={idx} 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 + (idx * 0.1) }}
            className="p-4 rounded-xl bg-dark-900/50 border border-white/5 flex items-start gap-4 hover:bg-dark-800/80 transition-colors"
          >
            <div className="mt-1">
              {type === 'fake' || item.includes('anomal') || item.includes('suspicious') || item.includes('inconsist') ? (
                <AlertTriangle className="w-5 h-5 text-accent-warning" />
              ) : (
                <CheckCircle className="w-5 h-5 text-accent-green" />
              )}
            </div>
            <div>
              <p className="text-sm text-gray-300 leading-relaxed font-medium">{item}</p>
            </div>
          </motion.div>
        ))}
        {explanations.length === 0 && (
          <div className="flex flex-col items-center justify-center h-40 text-gray-500 gap-2">
            <ShieldAlert className="w-8 h-8 opacity-50" />
            <p className="text-sm">Run analysis to see AI insights.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExplanationPanel;
