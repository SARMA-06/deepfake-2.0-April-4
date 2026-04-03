import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, ShieldCheck, ChevronLeft, Loader2 } from 'lucide-react';

const AuthModal = ({ isOpen, onClose, onLogin }) => {
  const [view, setView] = useState('options'); // 'options' or 'email'
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [authMethod, setAuthMethod] = useState(''); // 'google', 'microsoft', 'email'

  if (!isOpen) return null;

  const handleSimulatedAuth = (method) => {
    setIsAuthenticating(true);
    setAuthMethod(method);
    // Simulate network delay for OAuth or Database Verification
    setTimeout(() => {
      setIsAuthenticating(false);
      onLogin({
        name: "Security Admin",
        email: "admin@truthscan.io",
        avatar: "https://ui-avatars.com/api/?name=Security+Admin&background=0D8ABC&color=fff"
      });
      onClose();
    }, 2000);
  };

  const renderContent = () => {
    if (isAuthenticating) {
      return (
        <div className="flex flex-col items-center justify-center py-12">
          <Loader2 className="w-12 h-12 text-blue-500 animate-spin mb-4" />
          <h3 className="text-white font-bold tracking-wide">Authenticating...</h3>
          <p className="text-gray-400 text-xs mt-2">
            Establishing secure connection via {authMethod === 'google' ? 'Google SSO' : authMethod === 'microsoft' ? 'Microsoft Azure' : 'Secure Email Verification'}
          </p>
        </div>
      );
    }

    if (view === 'email') {
      return (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
          <button 
            onClick={() => setView('options')}
            className="flex items-center gap-1 text-xs text-gray-400 hover:text-white transition-colors mb-6"
          >
            <ChevronLeft className="w-4 h-4" /> Back to Providers
          </button>
          
          <h3 className="text-lg font-bold text-white mb-4">Sign In with Email</h3>
          
          <form onSubmit={(e) => { e.preventDefault(); handleSimulatedAuth('email'); }} className="flex flex-col gap-4 text-left">
            <div>
              <label className="text-[10px] text-gray-400 font-bold tracking-widest uppercase mb-1 block">Work Email</label>
              <input type="email" required placeholder="admin@truthscan.io" className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors" />
            </div>
            <div>
              <label className="text-[10px] text-gray-400 font-bold tracking-widest uppercase mb-1 block">Password</label>
              <input type="password" required placeholder="••••••••" className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors" />
            </div>
            <button type="submit" className="w-full py-3 mt-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm transition-colors shadow-[0_0_15px_rgba(59,130,246,0.4)]">
              Access Terminal
            </button>
          </form>
        </motion.div>
      );
    }

    return (
      <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
        <div className="w-full flex gap-3 mb-6">
          <button 
            onClick={() => handleSimulatedAuth('google')}
            className="flex-1 py-3 px-4 rounded-xl bg-white text-black font-semibold text-sm flex items-center justify-center gap-2 hover:bg-gray-100 transition-colors"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="currentColor" d="M21.35,11.1H12.18V13.83H18.69C18.36,17.64 15.19,19.27 12.19,19.27C8.36,19.27 5,16.25 5,12C5,7.9 8.2,4.73 12.2,4.73C15.29,4.73 17.1,6.7 17.1,6.7L19,4.72C19,4.72 16.56,2 12.1,2C6.42,2 2.03,6.8 2.03,12C2.03,17.05 6.16,22 12.25,22C17.6,22 21.5,18.33 21.5,12.91C21.5,11.76 21.35,11.1 21.35,11.1V11.1Z" />
            </svg>
            Google
          </button>
          <button 
            onClick={() => handleSimulatedAuth('microsoft')}
            className="flex-1 py-3 px-4 rounded-xl bg-[#2F2F2F] hover:bg-[#3F3F3F] text-white border border-white/10 font-semibold text-sm flex items-center justify-center gap-2 transition-colors shadow-[0_0_15px_rgba(0,0,0,0.5)]"
          >
            <svg className="w-4 h-4" viewBox="0 0 21 21">
              <path fill="#f3f3f3" d="M10 0H0V10H10V0Z" />
              <path fill="#f3f3f3" d="M21 0H11V10H21V0Z" />
              <path fill="#f3f3f3" d="M10 11H0V21H10V11Z" />
              <path fill="#f3f3f3" d="M21 11H11V21H21V11Z" />
            </svg>
            Microsoft
          </button>
        </div>

        <div className="w-full flex items-center gap-4 mb-6 opacity-60">
          <div className="flex-1 border-t border-white/20"></div>
          <span className="text-[10px] tracking-widest text-white uppercase font-bold">OR CONTINUE WITH</span>
          <div className="flex-1 border-t border-white/20"></div>
        </div>

        <button 
          onClick={() => setView('email')}
          className="w-full py-3 px-4 rounded-xl bg-[#050816] hover:bg-[#11152a] text-white border border-white/10 font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
        >
           <Mail className="w-4 h-4" /> Work Email
        </button>
      </motion.div>
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-[#050816]/80 backdrop-blur-sm" onClick={() => !isAuthenticating && onClose()}></div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="w-full max-w-md bg-[#080c1f] border border-white/10 rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.8)] relative overflow-hidden flex flex-col"
          >
            {/* Background Details */}
            <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-blue-500/10 to-transparent pointer-events-none"></div>
            
            {!isAuthenticating && (
               <button 
                 onClick={onClose}
                 className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-colors z-10"
               >
                 <X className="w-4 h-4" />
               </button>
            )}

            <div className="p-8 pt-10 text-center relative z-10 flex flex-col w-full">
              {!isAuthenticating && (
                 <>
                    <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shadow-[0_0_20px_rgba(59,130,246,0.2)] mb-6 mx-auto">
                       <ShieldCheck className="w-8 h-8 text-blue-400" />
                    </div>
                    
                    <h2 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Secure Access</h2>
                    <p className="text-sm text-gray-400 mb-8 max-w-[280px] mx-auto">
                      Authenticate to unlock advanced AI tracking matrices and threat intelligence.
                    </p>
                 </>
              )}
              
              {renderContent()}

              {!isAuthenticating && view === 'options' && (
                <p className="text-[10px] text-gray-500 mt-8 max-w-[250px] mx-auto">
                  By signing in you agree to our Terms of Service and adhere to TruthScan's Data Policy.
                </p>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default AuthModal;
