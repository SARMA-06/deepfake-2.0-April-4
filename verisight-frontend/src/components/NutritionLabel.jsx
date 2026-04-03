import React from 'react';
import { motion } from 'framer-motion';
import { Eye, Mic, Map, Info, Tag, ShieldCheck } from 'lucide-react';

const NutritionBar = ({ label, percentage, icon: Icon }) => {
  if (typeof percentage !== 'number') return null;
  const isHealthy = percentage > 50;
  const color = isHealthy ? 'bg-[#00ff66]' : 'bg-[#ff2a2a]';
  const textColor = isHealthy ? 'text-[#00ff66]' : 'text-[#ff2a2a]';

  return (
    <div className="flex flex-col gap-1 w-full">
      <div className="flex justify-between items-center text-xs font-semibold">
        <span className="flex items-center gap-1 text-gray-300 uppercase font-bold tracking-wide">
          <Icon className={`w-3 h-3 ${textColor}`} /> {label}
        </span>
        <span className={textColor}>{percentage.toFixed(1)}% Authentic</span>
      </div>
      <div className="w-full h-2 bg-black/40 rounded-full overflow-hidden shadow-inner">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className={`h-full ${color} shadow-[0_0_8px_currentColor]`}
        />
      </div>
    </div>
  );
};

const NutritionRow = ({ label, value, icon: Icon }) => (
    <div className="flex justify-between items-center text-sm font-medium border-b border-white/5 pb-2 last:border-0 last:pb-0">
      <span className="flex items-center gap-2 text-gray-400">
        <Icon className="w-4 h-4 text-brand-500" /> {label}
      </span>
      <span className="text-white font-bold">{value}</span>
    </div>
);

const NutritionLabel = ({ nutrition }) => {
  if (!nutrition) return null;

  return (
    <div className="w-full bg-dark-900/40 rounded-2xl p-5 flex flex-col gap-4 border border-white/5 mt-0 shadow-lg relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/5 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>
      
      <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest border-b border-white/10 pb-2 mb-1">
        Media Nutrition Breakdown
      </h4>
      
      {nutrition.visuals !== undefined ? (
          <>
            <NutritionBar label="Visuals" percentage={nutrition.visuals} icon={Eye} />
            <NutritionBar label="Audio" percentage={nutrition.audio} icon={Mic} />
            <NutritionBar label="Context" percentage={nutrition.context} icon={Map} />
          </>
      ) : (
          <div className="flex flex-col gap-3">
             {nutrition.origin && <NutritionRow label="Origin" value={nutrition.origin} icon={Tag} />}
             {nutrition.manipulation && <NutritionRow label="Manipulation" value={nutrition.manipulation} icon={Info} />}
             {nutrition.confidence_score && <NutritionRow label="Confidence" value={nutrition.confidence_score} icon={ShieldCheck} />}
          </div>
      )}
    </div>
  );
};

export default NutritionLabel;
