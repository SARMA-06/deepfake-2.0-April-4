import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, User, Bell, AlertCircle, Info } from 'lucide-react';
import AuthModal from './AuthModal';
import { AnimatePresence, motion } from 'framer-motion';

const Navbar = () => {
  const [region, setRegion] = useState('');
  const [language, setLanguage] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    setRegion(localStorage.getItem('trustlive_region') || 'IN');
    setLanguage(localStorage.getItem('trustlive_language') || 'AUTO');
    const savedUser = localStorage.getItem('trustlive_user');
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('trustlive_user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('trustlive_user');
  };

  return (
    <>
      <nav className="fixed top-0 w-full z-50 px-6 py-4 flex justify-between items-center h-[72px] bg-[#050816]/90 backdrop-blur-xl border-b border-white/5 font-sans">
        
        {/* Left: Logo and Status */}
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#3B82F6] flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.5)]">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              TruthScan
            </span>
            <span className="text-xs text-blue-300 bg-blue-900/30 px-2 py-0.5 rounded ml-1 border border-blue-500/20">v2.0</span>
          </Link>
          
          <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-full border border-green-500/30 bg-green-500/10 cursor-default">
            <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e]"></div>
            <span className="text-xs font-semibold text-green-400 tracking-wide uppercase">System Online</span>
          </div>
        </div>
        
        {/* Right: Selectors & Icons */}
        <div className="flex items-center gap-4">
          
          {/* Dropdowns */}
          <div className="hidden lg:flex items-center gap-3">
            <div className="flex items-center bg-[#080c1f] border border-white/10 rounded-lg px-3 py-1.5 hover:border-white/20 transition-colors">
              <span className="text-xs text-gray-400 mr-2">Country:</span>
              <select 
                 value={region}
                 onChange={(e) => {
                   setRegion(e.target.value);
                   localStorage.setItem('trustlive_region', e.target.value);
                 }}
                 className="bg-transparent text-xs font-medium text-white focus:outline-none cursor-pointer appearance-none"
               >
                 <option value="IN" className="bg-[#080c1f] text-white">🇮🇳 India</option>
                 <option value="US" className="bg-[#080c1f] text-white">🇺🇸 US</option>
                 <option value="EU" className="bg-[#080c1f] text-white">🇪🇺 EU</option>
               </select>
            </div>

            <div className="flex items-center bg-[#080c1f] border border-white/10 rounded-lg px-3 py-1.5 hover:border-white/20 transition-colors">
              <span className="text-xs text-gray-400 mr-2">Language:</span>
              <select 
                 value={language}
                 onChange={(e) => {
                   setLanguage(e.target.value);
                   localStorage.setItem('trustlive_language', e.target.value);
                 }}
                 className="bg-transparent text-xs font-medium text-blue-400 focus:outline-none cursor-pointer appearance-none"
               >
                 <option value="AUTO" className="bg-[#080c1f] text-blue-400">தமிழ் Auto</option>
                 <option value="EN" className="bg-[#080c1f] text-blue-400">EN Auto</option>
                 <option value="ES" className="bg-[#080c1f] text-blue-400">ES Auto</option>
               </select>
            </div>
          </div>

          {/* Bell Icon & Notifications */}
          <div className="relative">
            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors ml-2
                ${showNotifications ? 'bg-white/10 border-white/30 text-white' : 'border-white/10 hover:bg-white/5 text-gray-300'}`}
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-2 w-2.5 h-2.5 bg-red-500 rounded-full border border-[#050816]"></span>
            </button>
            
            <AnimatePresence>
              {showNotifications && (
                <motion.div 
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 top-14 w-80 bg-[#080c1f] border border-white/10 rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.8)] overflow-hidden z-50 text-left"
                >
                   <div className="p-4 border-b border-white/5 flex justify-between items-center bg-[#050816]/50">
                     <h3 className="text-white font-bold text-sm tracking-wide">Threat Alerts</h3>
                     <span className="text-[10px] text-blue-400 font-bold bg-blue-500/10 px-2 py-0.5 rounded">3 NEW</span>
                   </div>
                   <div className="flex flex-col">
                     <div className="p-4 border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer flex gap-3">
                       <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                       <div>
                         <p className="text-xs text-white font-medium mb-1">High Risk Caller Blocked</p>
                         <p className="text-[10px] text-gray-400 leading-relaxed">Blocked an automated voice attempting to impersonate a banking official (+91 98XXXX 4321).</p>
                       </div>
                     </div>
                     <div className="p-4 border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer flex gap-3">
                       <Info className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" />
                       <div>
                         <p className="text-xs text-white font-medium mb-1">Regional Threat Model Updated</p>
                         <p className="text-[10px] text-gray-400 leading-relaxed">The Indian threat model has received 42 new synthetic speech signatures.</p>
                       </div>
                     </div>
                   </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Profile Auth */}
          {user ? (
            <div className="flex items-center gap-3 pl-2 border-l border-white/10 relative group">
              <div className="flex flex-col items-end">
                <span className="text-xs text-white font-bold tracking-wide">{user.name}</span>
                <span className="text-[10px] text-blue-400 font-medium">Clearance: Level 4</span>
              </div>
              <button 
                 onClick={handleLogout}
                 title="Double-click to expand, Single-click instantly logs out for hackathon demo"
                 className="w-10 h-10 rounded-full border border-blue-500/50 flex items-center justify-center overflow-hidden hover:border-red-500 transition-colors shadow-[0_0_15px_rgba(59,130,246,0.3)] hover:shadow-red-500/30 group-hover:bg-red-500/10"
              >
                <img src={user.avatar} alt="Avatar" className="w-full h-full object-cover" />
              </button>
            </div>
          ) : (
            <button 
              onClick={() => setShowAuthModal(true)}
              className="px-5 py-2 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold transition-colors shadow-[0_0_15px_rgba(59,130,246,0.4)] ml-2 border border-blue-400/50"
            >
              Sign In
            </button>
          )}

        </div>
      </nav>

      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} onLogin={handleLogin} />
    </>
  );
};

export default Navbar;
