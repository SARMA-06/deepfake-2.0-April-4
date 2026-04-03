import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Target, AlertTriangle, UploadCloud, MonitorPlay, PhoneCall, User, ShieldAlert, Activity, FileText, CheckCircle, Navigation, ShieldCheck, Bug, Search, Cpu, Mic, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CommandCenter = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('insights');
  const [hoverArea, setHoverArea] = useState(null); // 'yellow', 'blue', 'white', or null

  return (
    <div className="flex-1 w-full min-h-[90vh] flex flex-col items-center p-6 relative overflow-hidden font-sans pb-32">
      
      {/* Dynamic Background */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {/* Subtle grid */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
      </div>

      {/* Top Banner Stats */}
      <div className="w-full max-w-[1200px] flex justify-between items-start mb-8 z-10 pt-4">
        {/* Left Badge: Active Scans */}
        <div className="flex items-center gap-4 border border-[#3B82F6]/30 bg-[#080c1f]/80 p-3 pr-8 rounded-2xl shadow-[0_0_15px_rgba(59,130,246,0.1)]">
           <div className="w-12 h-12 rounded-full border border-blue-500/50 flex items-center justify-center text-blue-400 font-black relative group">
             <Target className="w-6 h-6 absolute" />
             <div className="w-full h-full animate-[spin_4s_linear_infinite] border border-blue-500/20 rounded-full border-t-blue-400"></div>
           </div>
           <div className="flex flex-col">
             <span className="text-xs text-gray-400">Active Scans</span>
             <span className="text-2xl font-bold text-white tracking-widest">1,243</span>
             <span className="text-[10px] text-green-400">+12% today</span>
           </div>
        </div>

        {/* Center Titles */}
        <div className="text-center mt-2">
          <h1 className="text-5xl md:text-[54px] font-black text-white tracking-[0.2em] drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
             TRUTHSCAN
          </h1>
          <p className="text-gray-400 text-sm mt-3 tracking-widest uppercase">
            Real-Time AI Threat Intelligence System
          </p>
          <div className="flex items-center justify-center gap-3 mt-4 text-[11px] text-gray-500 uppercase tracking-widest font-semibold">
            <span>Analyze</span>
            <span>→</span>
            <span>Predict</span>
            <span>→</span>
            <span>Prevent</span>
          </div>
        </div>

        {/* Right Badge: Threat Level */}
        <div className="flex items-center gap-4 border border-[#FFD84D]/30 bg-[#080c1f]/80 p-3 pr-8 rounded-2xl shadow-[0_0_15px_rgba(255,216,77,0.1)]">
           <div className="w-12 h-12 rounded-full border border-yellow-500/50 flex items-center justify-center">
             <AlertTriangle className="w-6 h-6 text-yellow-500" />
           </div>
           <div className="flex flex-col">
             <span className="text-xs text-gray-400">Threat Level</span>
             <span className="text-xl font-bold text-yellow-500 tracking-wide uppercase">MEDIUM</span>
             <div className="flex gap-1 mt-1">
               <div className="w-6 h-1 rounded bg-green-500"></div>
               <div className="w-6 h-1 rounded bg-yellow-500"></div>
               <div className="w-6 h-1 rounded bg-gray-700"></div>
               <div className="w-6 h-1 rounded bg-gray-700"></div>
             </div>
           </div>
        </div>
      </div>

      {/* The Unified Fusion Dashboard View */}
      <div className="relative w-full max-w-[1200px] h-[480px] z-10 flex">
        
        {/* LEFT COMPONENT: YELLOW TEAM (Wraps Left Bottom but merges in center) */}
        <div 
          onMouseEnter={() => setHoverArea('yellow')}
          onMouseLeave={() => setHoverArea(null)}
          onClick={() => navigate('/yellow-team')}
          className="w-1/2 h-[400px] absolute left-0 bottom-0 border-t border-l border-b border-yellow-400/50 rounded-l-[2rem] bg-gradient-to-r from-yellow-500/10 via-[#050816]/80 to-transparent flex flex-col p-8 backdrop-blur-md transition-all cursor-pointer shadow-[-10px_0_40px_rgba(255,216,77,0.05)] hover:shadow-[-20px_0_50px_rgba(255,216,77,0.1)] hover:border-yellow-400/80"
        >
           <div className="flex items-center gap-4 mb-8">
             <div className="w-14 h-14 rounded-full border border-yellow-500/50 flex items-center justify-center">
               <UploadCloud className="w-6 h-6 text-yellow-400" />
             </div>
             <div>
               <h2 className="text-2xl font-bold text-yellow-400" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>YELLOW TEAM</h2>
               <p className="text-xs text-gray-400 max-w-[180px]">Post-Event Forensics & Deep Static Analysis</p>
             </div>
           </div>

           {/* Inner UI element mockup */}
           <div className="border border-yellow-500/20 bg-yellow-500/5 rounded-2xl p-6 flex flex-col items-center justify-center text-center opacity-80 hover:opacity-100 transition-opacity relative z-10 w-2/3">
              <UploadCloud className="w-8 h-8 text-yellow-400 mb-2" />
              <h4 className="text-yellow-400 font-bold text-sm">DRAG & DROP</h4>
              <p className="text-[10px] text-gray-500 mt-1">Files or URLs to scan</p>
           </div>
           
           <div className="border border-yellow-500/30 bg-[#080c1f]/80 rounded-2xl p-4 mt-4 w-2/3 backdrop-blur-md relative z-10">
              <div className="flex justify-between items-center mb-1">
                 <span className="text-[10px] text-gray-400">Last Scanned</span>
              </div>
              <div className="flex justify-between items-center mb-3">
                 <span className="text-xs text-white font-medium flex items-center gap-2"><FileText className="w-3 h-3 text-yellow-400" /> suspicious_document.pdf</span>
                 <span className="text-[10px] text-gray-500">2 min ago</span>
              </div>
              <div className="flex justify-between items-end">
                 <span className="text-xs text-gray-400">Confidence Score</span>
                 <span className="text-2xl font-bold text-yellow-400">96%</span>
              </div>
              <div className="w-full bg-gray-800 h-1.5 mt-2 rounded-full overflow-hidden">
                 <div className="bg-yellow-400 w-[96%] h-full rounded-full shadow-[0_0_10px_#facc15]"></div>
              </div>
           </div>
        </div>

        {/* RIGHT COMPONENT: BLUE TEAM (Wraps Right Bottom but merges in center) */}
        <div 
          onMouseEnter={() => setHoverArea('blue')}
          onMouseLeave={() => setHoverArea(null)}
          onClick={() => navigate('/blue-team')}
          className="w-1/2 h-[400px] absolute right-0 bottom-0 border-t border-r border-b border-[#3B82F6]/50 rounded-r-[2rem] bg-gradient-to-l from-[#3B82F6]/10 via-[#050816]/80 to-transparent flex flex-col items-end text-right p-8 backdrop-blur-md transition-all cursor-pointer shadow-[10px_0_40px_rgba(59,130,246,0.05)] hover:shadow-[20px_0_50px_rgba(59,130,246,0.1)] hover:border-[#3B82F6]/80"
        >
           <div className="flex items-center gap-4 mb-6 flex-row-reverse">
             <div className="w-14 h-14 rounded-full border border-[#3B82F6]/50 bg-[#3B82F6]/10 flex items-center justify-center">
               <PhoneCall className="w-6 h-6 text-[#3B82F6]" />
             </div>
             <div>
               <h2 className="text-2xl font-bold text-[#3B82F6]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>BLUE TEAM</h2>
               <p className="text-xs text-gray-400 max-w-[200px]">Live Call Interception & Voice Cloning Protection</p>
             </div>
           </div>

           {/* Inner UI element mockup - Blue */}
           <div className="border border-[#3B82F6]/30 bg-[#080c1f]/80 rounded-2xl p-5 w-2/3 backdrop-blur-md relative z-10 mr-4 text-left shadow-[0_0_20px_rgba(59,130,246,0.1)]">
              <div className="flex items-center gap-2 mb-4">
                 <div className="w-2 h-2 rounded-full bg-[#3B82F6] animate-pulse"></div>
                 <span className="text-[10px] text-[#3B82F6] font-bold tracking-widest uppercase">Incoming Call Detected</span>
              </div>
              
              <div className="flex items-center gap-3 bg-white/5 p-3 rounded-xl border border-white/5 mb-4">
                 <div className="w-10 h-10 rounded-full bg-[#3B82F6]/20 flex items-center justify-center">
                    <User className="w-5 h-5 text-[#3B82F6]" />
                 </div>
                 <div>
                    <h5 className="text-sm font-bold text-white">+91 98XXXX 4321</h5>
                    <p className="text-xs text-gray-400">Unknown Caller</p>
                 </div>
              </div>
              
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-1">
                   {[...Array(6)].map((_,i) => <div key={i} className="w-1 h-4 bg-[#3B82F6]/80 rounded animate-pulse" style={{ animationDelay: `${i*0.1}s`}}></div>)}
                </div>
                <div className="flex flex-col items-end">
                   <span className="text-[10px] text-gray-400">Voice Match Risk</span>
                   <span className="text-xl font-bold text-yellow-500">82%</span>
                </div>
                <div className="px-2 py-1 bg-red-500/10 border border-red-500/30 rounded text-red-500 text-[10px] font-bold uppercase">High Risk</div>
              </div>
              
              <div className="flex gap-2">
                 <button className="flex-1 bg-red-500/20 hover:bg-red-500 text-red-100 hover:text-white border border-red-500 transition-colors rounded-lg py-2 text-xs font-semibold flex items-center justify-center gap-1">
                   <ShieldAlert className="w-3 h-3" /> Block & Alert
                 </button>
                 <button className="flex-1 bg-[#3B82F6]/10 hover:bg-[#3B82F6]/30 text-[#3B82F6] border border-[#3B82F6]/50 transition-colors rounded-lg py-2 text-xs font-semibold flex items-center justify-center gap-1">
                   <Activity className="w-3 h-3" /> Analyze Voice
                 </button>
              </div>
           </div>
        </div>

        {/* OVERLAPPING CENTER COMPONENT: WHITE TEAM (The Fusion) */}
        <div 
          onMouseEnter={() => setHoverArea('white')}
          onMouseLeave={() => setHoverArea(null)}
          onClick={() => navigate('/white-team')}
          className={`absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[520px] rounded-[3rem] border bg-gradient-to-t from-[#050816] via-[#101428] to-[#181c38] flex flex-col items-center p-8 backdrop-blur-2xl z-20 cursor-pointer overflow-hidden transition-all duration-500 ease-out
              ${hoverArea === 'white' ? 'border-white/80 shadow-[0_0_80px_rgba(255,255,255,0.4)] scale-105' : 'border-white/40 shadow-[0_0_60px_rgba(255,255,255,0.2)]'}`}
        >
           {/* Center Glowing Orb behind */}
           <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-white/20 blur-[80px] rounded-full pointer-events-none transition-all duration-700 ${hoverArea ? 'scale-150 opacity-100' : 'opacity-60'}`}></div>

           <div className="w-16 h-16 rounded-full border-2 border-white/80 bg-white/10 flex items-center justify-center mb-4 z-10 relative mt-4 shadow-[0_0_20px_rgba(255,255,255,0.3)]">
              <MonitorPlay className="w-8 h-8 text-white" />
           </div>
           
           <h2 className="text-2xl font-black text-white tracking-widest z-10 relative drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>WHITE TEAM</h2>
           <p className="text-xs text-gray-300 mt-1 mb-6 text-center z-10 relative">Live Screen & Media Defense</p>

           <div className="bg-blue-500/20 border border-blue-400/50 rounded-full px-4 py-1 flex items-center gap-2 mb-6 z-10 relative shadow-[0_0_15px_rgba(59,130,246,0.3)]">
              <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></div>
              <span className="text-[10px] text-white font-bold tracking-widest uppercase">LIVE ANALYSIS</span>
           </div>

           {/* Central Media Mockup Box */}
           <div className="w-full flex-1 rounded-2xl bg-black border border-white/20 relative z-10 overflow-hidden shadow-2xl flex items-center justify-center group pointer-events-none">
              {/* Fake Hacker Background */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent z-10"></div>
              <div className="w-32 h-32 rounded-full bg-white/5 blur-xl absolute"></div>
              <User className="w-48 h-48 text-white/10 absolute bottom-[-40px]" strokeWidth={1} />
              
              {/* Fake wave forms overlay */}
              <div className="absolute bottom-4 left-0 right-0 p-4 flex gap-1 items-end justify-center z-20">
                 {[...Array(30)].map((_, i) => (
                    <div key={i} className={`w-1 rounded bg-${i % 2 === 0 ? 'yellow' : 'blue'}-500`} style={{ height: `${10 + Math.random() * 20}px` }}></div>
                 ))}
                 {[...Array(10)].map((_, i) => (
                    <div key={i+30} className="w-1 rounded bg-white shadow-[0_0_5px_white]" style={{ height: `${20 + Math.random() * 30}px` }}></div>
                 ))}
              </div>

              <div className="absolute top-3 left-3 bg-red-600 px-2 py-0.5 rounded text-[8px] font-bold text-white flex items-center gap-1 z-20"><div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></div> LIVE</div>
           </div>

           <div className="flex items-center gap-2 mt-6 z-10 relative">
              <Search className="w-4 h-4 text-white" />
              <span className="text-white font-bold text-sm tracking-widest">FUSION CORE</span>
           </div>
           <p className="text-[10px] text-gray-400 mt-1 z-10 relative">AI Decision Engine</p>

        </div>
        
      </div>

      {/* Tabbed Analytics Nav Bottom UI */}
      <div className="w-full max-w-[1000px] mt-16 z-10">
        <div className="bg-[#080c1f] rounded-2xl border border-white/10 overflow-hidden shadow-2xl">
          <div className="grid grid-cols-3 border-b border-white/5 bg-[#050816]">
            <button
              onClick={() => setActiveTab('insights')}
              className={`flex items-center justify-center gap-2 py-4 text-xs uppercase tracking-widest transition-colors ${activeTab === 'insights' ? 'font-bold text-yellow-400 border-b-2 border-yellow-400 bg-white/5' : 'font-semibold text-gray-500 hover:text-white'}`}>
              <Cpu className="w-4 h-4" /> AI Insights
            </button>
            <button
              onClick={() => setActiveTab('context')}
              className={`flex items-center justify-center gap-2 py-4 text-xs uppercase tracking-widest transition-colors ${activeTab === 'context' ? 'font-bold text-yellow-400 border-b-2 border-yellow-400 bg-white/5' : 'font-semibold text-gray-500 hover:text-white'}`}>
              <Navigation className="w-4 h-4" /> Detected Context
            </button>
            <button
              onClick={() => setActiveTab('threat')}
              className={`flex items-center justify-center gap-2 py-4 text-xs uppercase tracking-widest transition-colors ${activeTab === 'threat' ? 'font-bold text-yellow-400 border-b-2 border-yellow-400 bg-white/5' : 'font-semibold text-gray-500 hover:text-white'}`}>
              <Activity className="w-4 h-4" /> Threat Analytics
            </button>
          </div>
          <div className="p-8 text-sm text-gray-300 font-light flex flex-col gap-4">
            {activeTab === 'insights' && (
              <>
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-yellow-400"></div>
                  <p>Suspicious pattern detected in regional <span className="text-yellow-400 font-bold">Tamil</span> voice scams.</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                  <p>Deepfake probability increasing in <span className="text-green-400 font-bold">WhatsApp</span> audio <strong>(+27%)</strong></p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-400"></div>
                  <p>Suggestion: Enable <span className="text-[#3B82F6] font-bold">Blue Team</span> protection for incoming calls.</p>
                </div>
              </>
            )}
            {activeTab === 'context' && (
              <>
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-cyan-400"></div>
                  <p>Keyword match: <span className="text-cyan-300 font-bold">government subsidy</span> in source content.</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-violet-400"></div>
                  <p>Detected context includes <span className="text-violet-300 font-bold">financial fraud</span> narrative and <span className="text-violet-300 font-bold">social engineering</span> markers.</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-400"></div>
                  <p>Confidence level is <strong>88%</strong> for deepfake signal in recent stream incoming batch.</p>
                </div>
              </>
            )}
            {activeTab === 'threat' && (
              <>
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-500"></div>
                  <p>Voice match risk at <span className="text-red-400 font-bold">82%</span> - immediate block advised.</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-orange-400"></div>
                  <p>Spread metric up <strong>+14%</strong> from previous hour for scam campaign.</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-purple-400"></div>
                  <p>Threat type: <span className="text-purple-300 font-bold">identity spoofing</span> and <span className="text-purple-300 font-bold">contextual phishing</span>.</p>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Floating Simulate Button */}
      <button 
         onClick={() => navigate('/blue-team')}
         className="mt-12 flex items-center bg-gradient-to-r from-blue-700 via-blue-800 to-black hover:from-blue-600 hover:to-gray-900 border border-blue-500/50 transition-all rounded-full px-8 py-3 drop-shadow-[0_0_20px_rgba(59,130,246,0.3)] shadow-inner text-white group"
      >
         <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center mr-4">
            <Mic className="w-4 h-4 text-blue-200" />
         </div>
         <div className="flex flex-col text-left mr-8">
            <span className="font-bold text-sm tracking-wide">Simulate Scam Call</span>
            <span className="text-[10px] text-blue-200/80">Hear AI detect a fake voice in real-time</span>
         </div>
         <ChevronRight className="w-5 h-5 text-blue-300 group-hover:translate-x-1 transition-transform" />
      </button>

    </div>
  );
};

export default CommandCenter;
