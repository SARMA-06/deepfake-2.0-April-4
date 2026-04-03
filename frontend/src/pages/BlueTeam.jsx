import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageSquare, ArrowLeft, PhoneCall, FileText, Activity, ShieldCheck, Zap, Database } from 'lucide-react';
import { motion } from 'framer-motion';
import Header from '../components/Header';

export default function BlueTeam() {
  const navigate = useNavigate();
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    setAnalyzing(true);
    setTimeout(() => {
      const isAudio = file.name.endsWith('.mp3');
      const isPlagiarism = Math.random() > 0.5;

      setResult({
        filename: file.name,
        confidence: 88.5,
        verdict: isPlagiarism ? 'PLAGIARISM DETECTED' : (isAudio ? 'VOICE CLONE DETECTED' : 'SYNTHETIC TEXT PATTERN'),
        type: isPlagiarism ? 'Unoriginal Content Match' : (isAudio ? 'Acoustic Deepfake' : 'LLM Generated Content'),
        details: isPlagiarism ? 'High correlation with existing public database sources found.' : 'Anomalous frequency distribution in the mid-range spectrum.',
        spectralData: Array.from({ length: 50 }).map(() => Math.random() * 100)
      });
      setAnalyzing(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#050811] text-white flex flex-col font-sans">
      <Header title="SentinelScan" subtitle="Blue Acoustic" activeColor="cyber-blue" showBackButton icon={MessageSquare} />

      {/* Main Content */}
      <main className="flex-1 p-8 grid grid-cols-12 gap-8 max-w-[1600px] mx-auto w-full">
        
        {/* Left Column - Uploader & Interception Status */}
        <div className="col-span-4 flex flex-col gap-6">
          <div className="glass-panel bg-black/40 backdrop-blur-xl rounded-2xl border border-white/10 p-6 flex flex-col items-center justify-center min-h-[300px] relative group hover:border-cyber-blue/30 transition-all">
            <label className="absolute inset-0 flex flex-col items-center justify-center cursor-pointer w-full h-full z-10">
              <input type="file" className="hidden" accept=".txt,.mp3,audio/mpeg,text/plain" onChange={handleFileUpload} disabled={analyzing} />
              {analyzing ? (
                 <div className="w-12 h-12 rounded-full border-4 border-white/10 border-t-cyber-blue animate-spin mb-4"></div>
              ) : (
                 <div className="w-16 h-16 rounded-full bg-cyber-blue/10 border border-cyber-blue/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                   <PhoneCall className="w-8 h-8 text-cyber-blue" />
                 </div>
              )}
              <div className="text-lg font-black text-white tracking-widest uppercase">{analyzing ? 'Processing Intercept...' : 'Connect File / Audio'}</div>
              <div className="text-xs text-gray-500 mt-2 font-mono uppercase tracking-widest">Text (TXT) & Audio (MP3) Only</div>
            </label>
          </div>

          <div className="glass-panel bg-black/40 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
             <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                <Database className="w-4 h-4" /> Forensics Database
             </h3>
             <div className="space-y-4 font-mono text-[10px] uppercase tracking-widest">
                <div className="flex flex-col gap-2 p-3 bg-white/5 border border-white/5 rounded-lg border-l-2 border-l-cyber-blue">
                   <div className="flex justify-between text-cyber-blue font-bold">
                      <span>Plagiarism Engine</span>
                      <span className="text-emerald-400">ONLINE</span>
                   </div>
                   <div className="text-[9px] text-gray-500 italic uppercase">Global source indexing v9.1...</div>
                </div>
                <div className="flex flex-col gap-2 p-3 bg-white/5 border border-white/5 rounded-lg">
                   <div className="flex justify-between text-cyber-blue/80 font-bold">
                      <span>Acoustic Profile</span>
                      <span className="text-emerald-400">READY</span>
                   </div>
                   <div className="text-gray-500 italic">V3.2 neural signature matching...</div>
                </div>
                <div className="flex flex-col gap-2 p-3 bg-white/5 border border-white/5 rounded-lg">
                   <div className="flex justify-between text-cyber-blue/80 font-bold">
                      <span>Linguistic Analysis</span>
                      <span className="text-emerald-400">ACTIVE</span>
                   </div>
                   <div className="text-gray-500 italic">Syntactic pattern matching v14.0...</div>
                </div>
             </div>
          </div>
        </div>

        {/* Right Column - Analysis Dashboard */}
        <div className="col-span-8 flex flex-col gap-6">
          {!result && !analyzing ? (
            <div className="flex-1 bg-black/20 border border-dashed border-white/10 rounded-3xl flex flex-col items-center justify-center text-gray-600 gap-4">
               <ShieldCheck className="w-16 h-16 opacity-10" />
               <div className="flex flex-col items-center">
                  <h2 className="text-xl font-bold tracking-widest uppercase">System Awaiting Target</h2>
                  <p className="text-sm font-mono mt-1">Initialize audio or text forensics above.</p>
               </div>
            </div>
          ) : analyzing ? (
            <div className="flex-1 bg-black/[0.02] border border-white/5 rounded-3xl flex flex-col items-center justify-center p-12 overflow-hidden relative">
               <div className="flex items-center gap-2 mb-12">
                  {Array.from({ length: 8 }).map((_, i) => (
                    <motion.div 
                      key={i}
                      animate={{ height: ['20px', '60px', '20px'] }}
                      transition={{ duration: 1, repeat: Infinity, delay: i * 0.1 }}
                      className="w-1.5 bg-cyber-blue rounded-full shadow-[0_0_15px_rgba(0,180,216,0.6)]"
                    />
                  ))}
               </div>
               <div className="text-white font-black tracking-[0.5em] text-sm animate-pulse uppercase">Synchronizing Neural Weights...</div>
            </div>
          ) : (
            <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col h-full gap-6">
               <div className="grid grid-cols-4 gap-6">
                  <div className="col-span-2 bg-black/60 border border-white/10 p-6 rounded-2xl flex flex-col gap-2 group hover:border-cyber-blue/30 transition-all">
                     <span className="text-[10px] text-gray-500 font-bold tracking-widest uppercase">Target Result</span>
                     <span className="text-2xl font-black text-rose-500 uppercase tracking-widest animate-pulse">{result.verdict}</span>
                     <span className="text-[11px] text-cyber-blue uppercase font-bold font-mono border-t border-white/5 pt-2 mt-2">{result.type}</span>
                  </div>
                  <div className="bg-black/60 border border-white/10 p-6 rounded-2xl flex flex-col items-center justify-center relative group hover:border-amber-500/30 transition-all overflow-hidden">
                     <span className="text-[10px] text-gray-500 font-bold tracking-widest uppercase mb-2">Detection Lock</span>
                     <span className="text-3xl font-black text-amber-500">{result.confidence}%</span>
                     <div className="absolute bottom-0 left-0 h-1 bg-amber-500 shadow-[0_0_10px_#f59e0b]" style={{ width: `${result.confidence}%` }} />
                  </div>
                  <div className="bg-black/60 border border-white/10 p-6 rounded-2xl flex flex-col items-center justify-center group hover:border-emerald-500/30 transition-all">
                     <span className="text-[10px] text-emerald-400 font-bold tracking-widest uppercase mb-1">Status</span>
                     <span className="text-xs font-black uppercase text-white">Incident Confirmed</span>
                     <Zap className="w-4 h-4 text-emerald-400 mt-2 animate-bounce" />
                  </div>
               </div>

               {/* Acoustic Analysis Chart Mock */}
               <div className="flex-1 bg-black rounded-3xl border border-white/10 p-8 flex flex-col gap-8 shadow-2xl relative overflow-hidden backdrop-blur-xl">
                  {/* Background Grid Pattern */}
                  <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
                  
                  <div className="flex justify-between items-center z-10">
                     <div className="flex items-center gap-3">
                        <Activity className="w-5 h-5 text-gray-500" />
                        <h2 className="text-lg font-black tracking-widest uppercase text-white">Acoustic Spectrogram analysis</h2>
                     </div>
                     <span className="text-[10px] font-mono text-gray-500 border border-white/10 px-3 py-1 rounded-full uppercase tracking-widest">Matplotlib Engine v4.0</span>
                  </div>

                  <div className="flex-1 min-h-[300px] flex items-end gap-[2px] border-b border-l border-white/5 p-4 z-10">
                     {result.spectralData.map((val, i) => (
                       <motion.div 
                          key={i} 
                          initial={{ height: 0 }}
                          animate={{ height: `${val}%` }}
                          transition={{ duration: 1, delay: i * 0.02 }}
                          className={`flex-1 rounded-t-sm transition-all duration-300 cursor-pointer hover:opacity-100 ${val > 80 ? 'bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.6)]' : val > 50 ? 'bg-amber-400' : 'bg-cyber-blue shadow-[0_0_10px_rgba(0,180,216,0.3)] opacity-60'}`} 
                       />
                     ))}
                  </div>

                  <div className="grid grid-cols-2 gap-8 z-10">
                     <div className="space-y-2">
                        <h4 className="text-[10px] text-gray-500 font-bold uppercase tracking-widest flex items-center gap-2">
                           <FileText className="w-3 h-3 text-cyber-blue" /> Interception Details
                        </h4>
                        <p className="text-xs text-gray-300 font-mono italic p-3 bg-white/5 border border-white/5 rounded-lg border-l-2 border-l-cyber-blue">
                           {result.details} | Target File: {result.filename}
                        </p>
                     </div>
                     <div className="space-y-4">
                         <div className="flex items-center justify-between text-[10px] font-mono text-gray-500 uppercase tracking-widest border-b border-white/5 pb-2">
                            <span>LLM Artifact Concentration</span>
                            <span className="text-amber-500 font-bold">12.4% ARTIFACTS</span>
                         </div>
                         <div className="flex items-center justify-between text-[10px] font-mono text-gray-500 uppercase tracking-widest border-b border-white/5 pb-2">
                            <span>Acoustic Clone Score</span>
                            <span className="text-rose-500 font-bold">HIGH PROBABILITY</span>
                         </div>
                     </div>
                  </div>
               </div>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
}
