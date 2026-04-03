import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, MapPin, Globe, CheckCircle } from 'lucide-react';

const OnboardingModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [region, setRegion] = useState('US');
  const [language, setLanguage] = useState('EN');

  useEffect(() => {
    const isConfigured = localStorage.getItem('trustlive_region_configured');
    if (!isConfigured) {
      // Small delay for dramatic effect
      setTimeout(() => setIsOpen(true), 800);
    }
  }, []);

  const handleSave = () => {
    localStorage.setItem('trustlive_region_configured', 'true');
    localStorage.setItem('trustlive_region', region);
    localStorage.setItem('trustlive_language', language);
    setStep(3);
    setTimeout(() => setIsOpen(false), 2000);
    // Reload window just to make sure all components pick it up easily
    setTimeout(() => window.location.reload(), 2200);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-dark-800 border border-brand-500/30 w-full max-w-lg rounded-2xl p-8 shadow-2xl relative overflow-hidden"
          >
            {/* Background Accent */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-500 to-brand-300" />
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-brand-500/10 blur-3xl rounded-full" />

            {step === 1 && (
              <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
                <ShieldAlert className="w-12 h-12 text-brand-500 mb-4" />
                <h2 className="text-2xl font-bold text-white mb-2">Tailoring Your Protection</h2>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  Deepfake scams are highly localized. To provide accurate AI threat detection, we customize our engine based on regional fraud signatures and languages.
                </p>
                <button 
                  onClick={() => setStep(2)}
                  className="w-full bg-brand-600 hover:bg-brand-500 text-white font-semibold py-3 rounded-xl transition duration-300"
                >
                  Configure Threat Profile
                </button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
                <h2 className="text-xl font-bold text-white mb-6 border-b border-gray-700 pb-2">Regional Parameters</h2>
                
                <div className="space-y-5">
                  <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-2">
                      <MapPin className="w-4 h-4 text-brand-400" /> Primary Operations Region
                    </label>
                    <select 
                      value={region} 
                      onChange={(e) => setRegion(e.target.value)}
                      className="w-full bg-dark-900 border border-gray-700 text-white rounded-lg p-3 outline-none focus:border-brand-500"
                    >
                      <option value="IN">India (Voice Scams, Digital Arrest, Banking)</option>
                      <option value="US">United States (Elections, IRS Scams)</option>
                      <option value="EU">Europe (Tech Support, Bank Fraud)</option>
                      <option value="AU">Australia (ATO, Border Force Scams)</option>
                    </select>
                  </div>

                  <div>
                    <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-2">
                      <Globe className="w-4 h-4 text-brand-400" /> Monitored Languages
                    </label>
                    <select 
                      value={language} 
                      onChange={(e) => setLanguage(e.target.value)}
                      className="w-full bg-dark-900 border border-gray-700 text-white rounded-lg p-3 outline-none focus:border-brand-500"
                    >
                      <option value="EN">English</option>
                      <option value="IN_MULTILINGUAL">Multilingual India (Hi, Ta, Te, Bn, Mr, Gu, Kn, Ml, Pa, Ur)</option>
                      <option value="EU_MULTILINGUAL">Multilingual EU (Fr, De, Es, It)</option>
                      <option value="ES">Spanish</option>
                    </select>
                  </div>
                </div>

                <div className="mt-8 flex justify-end">
                  <button 
                    onClick={handleSave}
                    className="bg-brand-600 hover:bg-brand-500 text-white px-6 py-2 rounded-lg font-medium transition"
                  >
                    Activate Protection
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center py-6">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-white mb-2">Threat Signatures Loaded</h2>
                <p className="text-gray-400">Your Personal AI Security Assistant is online.</p>
              </motion.div>
            )}

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default OnboardingModal;
