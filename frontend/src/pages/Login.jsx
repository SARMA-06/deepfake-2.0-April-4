import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Mail, Lock, User, Globe, MapPin, Languages, ArrowRight, LogIn } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  const handleAuth = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const name = formData.get('fullName') || formData.get('email')?.split('@')[0] || 'User';
    localStorage.setItem('trustlive_username', name);
    localStorage.setItem('trustlive_email', formData.get('email') || 'admin@sentinelscan.gov');
    localStorage.setItem('trustlive_country', formData.get('country') || 'US');
    localStorage.setItem('trustlive_region', formData.get('region') || 'Global Sector');
    localStorage.setItem('trustlive_language', formData.get('language') || 'English');
    navigate('/region');
  };

  const handleGoogleAuth = (e) => {
    e.preventDefault();
    localStorage.setItem('trustlive_username', 'Sathish Kumar');
    localStorage.setItem('trustlive_email', 'sathish@google.com');
    localStorage.setItem('trustlive_country', 'India');
    localStorage.setItem('trustlive_region', 'Tamil Nadu');
    localStorage.setItem('trustlive_language', 'Tamil');
    navigate('/region');
  };

  const GoogleIcon = () => (
    <svg className="w-5 h-5" viewBox="0 0 24 24">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
  );

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel w-full max-w-md p-8 relative overflow-hidden"
      >
        <div className="absolute -top-32 -right-32 w-64 h-64 bg-cyber-purple/20 rounded-full blur-[80px]" />
        <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-cyber-blue/20 rounded-full blur-[80px]" />

        <div className="relative z-10">
          <div className="flex flex-col items-center mb-8">
            <div className="p-3 bg-white/5 rounded-2xl glass-pill mb-4 shadow-[0_0_15px_rgba(157,78,221,0.2)]">
              <Shield className="w-10 h-10 text-cyber-blue" />
            </div>
            <h1 className="text-2xl font-bold tracking-wider text-white">SENTINELSCAN</h1>
            <p className="text-sm text-gray-400 mt-1 uppercase tracking-widest text-center">Secure Authentication</p>
          </div>

          <div className="flex bg-white/5 rounded-lg p-1 mb-6">
            <button
              className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${isLogin ? 'bg-cyber-blue/20 text-white shadow-[0_0_10px_rgba(0,180,216,0.3)]' : 'text-gray-400 hover:text-white'}`}
              onClick={() => setIsLogin(true)}
            >
              Sign In
            </button>
            <button
              className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${!isLogin ? 'bg-cyber-purple/20 text-white shadow-[0_0_10px_rgba(157,78,221,0.3)]' : 'text-gray-400 hover:text-white'}`}
              onClick={() => setIsLogin(false)}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleAuth} className="space-y-4">
            <AnimatePresence mode="wait">
              {!isLogin && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-4 overflow-hidden"
                >
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input name="fullName" type="text" placeholder="Full Name" required={!isLogin} className="w-full bg-black/40 border border-white/10 rounded-lg py-3 pl-11 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-cyber-blue/50 focus:ring-1 focus:ring-cyber-blue/50 transition-all" />
                  </div>

                  <div className="flex gap-4">
                    <div className="relative flex-1">
                      <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input name="country" type="text" placeholder="Country" required={!isLogin} className="w-full bg-black/40 border border-white/10 rounded-lg py-3 pl-11 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-cyber-blue/50 focus:ring-1 focus:ring-cyber-blue/50 transition-all" />
                    </div>
                    <div className="relative flex-1">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input name="region" type="text" placeholder="State/Region" required={!isLogin} className="w-full bg-black/40 border border-white/10 rounded-lg py-3 pl-11 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-cyber-blue/50 focus:ring-1 focus:ring-cyber-blue/50 transition-all" />
                    </div>
                  </div>

                  <div className="relative">
                    <Languages className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input name="language" type="text" placeholder="Primary Language" required={!isLogin} className="w-full bg-black/40 border border-white/10 rounded-lg py-3 pl-11 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-cyber-blue/50 focus:ring-1 focus:ring-cyber-blue/50 transition-all" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input name="email" type="email" placeholder="Email Address" required className="w-full bg-black/40 border border-white/10 rounded-lg py-3 pl-11 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-cyber-blue/50 focus:ring-1 focus:ring-cyber-blue/50 transition-all" />
            </div>

            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input type="password" placeholder="Password" required className="w-full bg-black/40 border border-white/10 rounded-lg py-3 pl-11 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-cyber-blue/50 focus:ring-1 focus:ring-cyber-blue/50 transition-all" />
            </div>

            <button type="submit" className="w-full py-3 bg-gradient-to-r from-cyber-purple/80 to-cyber-blue/80 hover:from-cyber-purple hover:to-cyber-blue rounded-lg text-white font-medium flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(0,180,216,0.2)]">
              {isLogin ? 'Secure Sign In' : 'Create Account'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="my-6 flex items-center gap-4">
            <div className="h-px bg-white/10 flex-1" />
            <span className="text-xs text-gray-500 uppercase tracking-wider">Or continue with</span>
            <div className="h-px bg-white/10 flex-1" />
          </div>

          <button onClick={handleGoogleAuth} className="w-full py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-white font-medium flex items-center justify-center gap-3 transition-all">
            <GoogleIcon />
            Google Authentication
          </button>
        </div>
      </motion.div>
    </div>
  );
}
