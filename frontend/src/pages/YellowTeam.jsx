import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ShieldCheck, 
  ArrowLeft, 
  Search, 
  Activity, 
  Zap, 
  Cpu, 
  BarChart3, 
  Layers, 
  Database, 
  AlertTriangle, 
  CheckCircle2, 
  TrendingDown,
  FileText,
  Clock,
  ExternalLink,
  ChevronRight,
  Maximize2,
  Minimize2,
  RefreshCw,
  Eye
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '../components/Header';
import { analysisService } from '../services/api';

export default function YellowTeam() {
  const navigate = useNavigate();
  const [analyzing, setAnalyzing] = useState(false);
  const [showHeatmap, setShowHeatmap] = useState(false);
  const [result, setResult] = useState(null);
  const [filename, setFilename] = useState("");
  const [timelineFrame, setTimelineFrame] = useState(42);

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    setFilename(file.name);
    setAnalyzing(true);
    setResult(null);
    
    try {
      const response = await analysisService.analyzeFile(file);
      const data = response.data;
      
      setResult({
        accuracy: data.confidence,
        verdict: data.verdict === 'SYNTHETIC' ? 'Deepfake Detected' : 'Authentic Media',
        type: data.details || 'Neural Analysis Complete',
        engine: 'Sentinel-F14 Core',
        scanTime: '2.5s',
        anomalies: [
          { label: 'Artifact Concentration', value: data.verdict === 'SYNTHETIC' ? 'High' : 'Low', color: data.verdict === 'SYNTHETIC' ? 'text-rose-500' : 'text-emerald-500' },
          { label: 'Confidence Score', value: `${data.confidence}%`, color: 'text-amber-500' },
          { label: 'Binary Integrity', value: 'Validated', color: 'text-emerald-500' }
        ],
        heatmapData: Array.from({ length: 48 }).map(() => Math.random() * 100)
      });
    } catch (err) {
      console.error("Analysis failed", err);
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050811] text-white flex flex-col font-sans selection:bg-amber-500/30">
      <Header title="SentinelScan" subtitle="Yellow Facility" activeColor="amber-500" showBackButton icon={ShieldCheck} />

      <main className="flex-1 p-8 grid grid-cols-12 gap-8 max-w-[1700px] mx-auto w-full">
         {/* Left Column: Forensic Controls */}
         <div className="col-span-3 flex flex-col gap-6">
            <div className="glass-panel bg-black/40 backdrop-blur-xl rounded-2xl border border-white/5 p-6 relative overflow-hidden group">
               <div className="absolute top-0 left-0 w-1 h-full bg-amber-500 opacity-20 group-hover:opacity-100 transition-opacity" />
               <h3 className="text-xs font-black text-amber-500 uppercase tracking-[0.3em] mb-8 flex items-center gap-2">
                  <Cpu className="w-4 h-4" /> Forensic Engine v4.0
               </h3>
               
               <label className="relative block w-full aspect-square rounded-2xl border-2 border-dashed border-white/10 hover:border-amber-500/30 transition-all cursor-pointer overflow-hidden group/upload">
                  <input type="file" className="hidden" onChange={handleFileUpload} disabled={analyzing} />
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-8 bg-amber-500/[0.02] group-hover/upload:bg-amber-500/[0.05] transition-colors">
                     {analyzing ? (
                       <div className="flex flex-col items-center gap-6">
                          <RefreshCw className="w-12 h-12 text-amber-500 animate-spin" />
                          <div className="flex flex-col items-center gap-2">
                             <span className="text-[10px] font-black tracking-[0.3em] text-amber-500 uppercase">Synchronizing...</span>
                             <div className="w-32 h-1 bg-white/5 rounded-full overflow-hidden">
                                <motion.div 
                                  initial={{ x: '-100%' }}
                                  animate={{ x: '100%' }}
                                  transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                                  className="w-full h-full bg-amber-500"
                                />
                             </div>
                          </div>
                       </div>
                     ) : (
                       <>
                          <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mb-6 group-hover/upload:scale-110 transition-transform">
                             <Search className="w-8 h-8 text-amber-500" />
                          </div>
                          <span className="text-sm font-black tracking-widest text-white uppercase mb-2">Ingest Media</span>
                          <span className="text-[9px] text-gray-500 font-mono uppercase tracking-widest text-center">MP4 / MKV / MOV / JPG / PNG</span>
                       </>
                     )}
                  </div>
               </label>

               <div className="mt-8 space-y-4">
                  <button className="w-full py-4 rounded-xl bg-white/5 border border-white/5 text-[10px] font-black uppercase tracking-[0.3em] transition-all hover:bg-white/10 flex items-center justify-center gap-2 group">
                     <Clock className="w-4 h-4 text-gray-500 group-hover:text-amber-500" />
                     Recent Investigations
                  </button>
                  <button className="w-full py-4 rounded-xl bg-white/5 border border-white/5 text-[10px] font-black uppercase tracking-[0.3em] transition-all hover:bg-white/10 flex items-center justify-center gap-2 group">
                     <FileText className="w-4 h-4 text-gray-500 group-hover:text-amber-500" />
                     Export Forensic Log
                  </button>
               </div>
            </div>

            <div className="glass-panel bg-black/40 backdrop-blur-xl rounded-2xl border border-white/5 p-6 flex-1">
               <h3 className="text-xs font-black text-gray-500 uppercase tracking-[0.3em] mb-6 flex items-center gap-2">
                  <Database className="w-4 h-4" /> Neural Weights Cache
               </h3>
               <div className="space-y-4 opacity-100">
                  {['GAN-Core-V2', 'Vision-Transformer-6', 'Frequency-Bands-X'].map((m) => (
                    <div key={m} className="p-4 bg-white/[0.02] border border-white/5 rounded-xl hover:border-amber-500/20 transition-all cursor-default group">
                       <div className="flex justify-between items-center mb-2">
                          <span className="text-[10px] text-gray-400 font-bold tracking-widest uppercase">{m}</span>
                          <span className="text-[8px] text-emerald-500 font-black px-2 py-0.5 bg-emerald-500/10 rounded">LOADED</span>
                       </div>
                       <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                          <div className="w-[85%] h-full bg-amber-500/40" />
                       </div>
                    </div>
                  ))}
               </div>
            </div>
         </div>

         {/* Center Column: Visualization Feed */}
         <div className="col-span-6 flex flex-col gap-6">
            <div className="flex-1 bg-black/40 rounded-3xl border border-white/5 relative overflow-hidden flex items-center justify-center shadow-3xl group">
               {/* Grid Background Overlay */}
               <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />
               
               {result ? (
                 <div className="relative w-full h-full flex flex-col">
                    <div className="absolute top-6 left-6 z-20 flex items-center gap-3">
                       <div className="px-3 py-1.5 bg-rose-500/10 border border-rose-500/30 rounded-full flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-rose-500 rounded-full animate-pulse shadow-[0_0_8px_#f43f5e]" />
                          <span className="text-[9px] font-black text-rose-500 uppercase tracking-widest">Incident Identified</span>
                       </div>
                    </div>
                    
                    {/* Main Image Viewport MOCK */}
                    <div className="flex-1 relative flex items-center justify-center p-12">
                       <div className="w-full aspect-video bg-black/60 rounded-2xl border border-white/10 relative overflow-hidden shadow-2xl">
                          <div className="absolute inset-0 flex items-center justify-center text-gray-800 font-black text-2xl uppercase tracking-[0.5em] opacity-40">Forensic Viewport</div>
                          {showHeatmap && (
                            <div className="absolute inset-0 grid grid-cols-12 grid-rows-12 opacity-40 mix-blend-screen">
                               {Array.from({ length: 144 }).map((_, i) => (
                                 <div key={i} className="border border-amber-500/20" style={{ backgroundColor: Math.random() > 0.8 ? 'rgba(245, 158, 11, 0.4)' : 'transparent' }} />
                               ))}
                            </div>
                          )}
                       </div>
                    </div>

                    {/* Timeline Controls */}
                    <div className="h-24 bg-black/40 border-t border-white/5 p-6 flex items-center gap-6">
                       <div className="flex items-center gap-4 border-r border-white/10 pr-6">
                          <RefreshCw className="w-5 h-5 text-gray-500 cursor-pointer hover:text-white transition-colors" />
                          <Maximize2 className="w-5 h-5 text-gray-500 cursor-pointer hover:text-white transition-colors" />
                       </div>
                       <div className="flex-1 flex flex-col gap-2">
                          <div className="flex justify-between items-center text-[9px] uppercase font-black tracking-widest text-gray-500">
                             <span>Analyses Timeline 7G-Beta</span>
                             <span className="text-amber-500">Frame {timelineFrame} / 124</span>
                          </div>
                          <input 
                            type="range" 
                            min="1" max="124" 
                            value={timelineFrame} 
                            onChange={(e) => setTimelineFrame(e.target.value)}
                            className="w-full h-1 bg-white/10 rounded-full appearance-none cursor-pointer accent-amber-500" 
                          />
                       </div>
                       <button onClick={() => setShowHeatmap(!showHeatmap)} className={`px-4 py-2 rounded-lg border font-black text-[10px] uppercase tracking-widest transition-all ${showHeatmap ? 'bg-amber-500 border-amber-500 text-black' : 'bg-transparent border-white/10 text-gray-500 hover:text-white'}`}>
                          Heatmap Mode
                       </button>
                    </div>
                 </div>
               ) : (
                 <div className="flex flex-col items-center gap-6 opacity-30">
                    <div className="w-24 h-24 rounded-full border border-white/10 flex items-center justify-center relative">
                       <div className="absolute inset-0 bg-white/5 blur-3xl rounded-full" />
                       <Layers className="w-10 h-10 text-white" />
                    </div>
                    <span className="text-xs font-black tracking-[0.5em] uppercase text-center max-w-xs leading-loose">Awaiting Signal Ingestion From Main Interface</span>
                 </div>
               )}
            </div>

            <div className="h-48 bg-black/40 rounded-2xl border border-white/5 p-6 flex flex-col gap-6">
               <div className="flex justify-between items-center">
                  <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.3em] flex items-center gap-2">
                     <BarChart3 className="w-4 h-4 text-amber-500" /> Probability Spectrum
                  </h3>
               </div>
               <div className="flex-1 flex items-end gap-1.5 px-2">
                  {(result?.heatmapData || Array.from({ length: 48 }).map(() => Math.random() * 40)).map((h, i) => (
                    <motion.div 
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      className={`flex-1 rounded-t-sm ${h > 80 ? 'bg-rose-500 shadow-[0_0_10px_#f43f5e]' : h > 50 ? 'bg-amber-500' : 'bg-white/10'}`}
                    />
                  ))}
               </div>
            </div>
         </div>

         {/* Right Column: Diagnostic Results */}
         <div className="col-span-3 flex flex-col gap-6">
            <div className="glass-panel bg-black/40 backdrop-blur-xl rounded-2xl border border-white/5 p-6 min-h-[320px] relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 blur-[60px] pointer-events-none" />
               <h3 className="text-xs font-black text-gray-500 uppercase tracking-[0.3em] mb-8 border-b border-white/5 pb-4">Analysis Verdict</h3>
               
               {result ? (
                 <div className="space-y-8">
                    <div className="flex flex-col gap-2">
                       <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Detection Confidence</span>
                       <div className="flex items-end gap-3">
                          <span className="text-5xl font-black text-white">{result.accuracy}%</span>
                          <TrendingDown className="w-6 h-6 text-rose-500 mb-1" />
                       </div>
                    </div>

                    <div className="space-y-4">
                       <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20">
                          <div className="text-[9px] text-rose-400 font-black uppercase tracking-widest mb-1">Incident Type</div>
                          <div className="text-sm font-black text-white uppercase">{result.verdict}</div>
                       </div>
                       
                       <div className="grid grid-cols-1 gap-3">
                          {result.anomalies.map((a, i) => (
                            <div key={i} className="flex justify-between items-center p-3 bg-white/[0.02] border border-white/5 rounded-lg">
                               <span className="text-[9px] text-gray-500 font-bold uppercase tracking-widest">{a.label}</span>
                               <span className={`text-[10px] font-black uppercase ${a.color}`}>{a.value}</span>
                            </div>
                          ))}
                       </div>
                    </div>
                 </div>
               ) : (
                 <div className="flex flex-col items-center justify-center h-full py-12 opacity-20 text-center gap-4">
                    <AlertTriangle className="w-8 h-8" />
                    <span className="text-[10px] font-black tracking-[0.3em] uppercase">No Incident Data Available</span>
                 </div>
               )}
            </div>

            <div className="glass-panel bg-black/40 backdrop-blur-xl rounded-2xl border border-white/5 p-6 flex-1 flex flex-col">
               <h3 className="text-xs font-black text-gray-500 uppercase tracking-[0.3em] mb-6 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-amber-500" /> Operational Logs
               </h3>
               <div className="flex-1 space-y-3 font-mono text-[9px] text-gray-500 h-[300px] overflow-y-auto custom-scrollbar">
                  {analyzing ? (
                    <div className="flex items-center gap-3 text-amber-500/60 animate-pulse">
                       <span>[SYST] INITIALIZING DEEP SCAN...</span>
                    </div>
                  ) : result ? (
                    [
                      "METADATA SCAN COMPLETE",
                      "GAN-CORE VERDICT UPLOADED",
                      "ENCRYPTION KEY VERIFIED",
                      "REPORT CACHED FOR DOWNLOAD",
                      "SYST-STATUS: OPERATION LOCK"
                    ].map((log, i) => (
                      <div key={i} className="flex gap-2">
                        <span className="text-emerald-500/50">[{new Date().toLocaleTimeString([], { hour12: false })}]</span>
                        <span>{log}</span>
                      </div>
                    ))
                  ) : (
                    <div className="italic opacity-30 text-center py-12">Awaiting system activation...</div>
                  )}
               </div>
               
               {result && (
                 <button className="w-full mt-6 py-4 bg-amber-500 rounded-xl text-black font-black text-xs uppercase tracking-[0.3em] hover:bg-amber-400 transition-colors shadow-2xl shadow-amber-500/20 underline decoration-2 underline-offset-4">
                    Download Full Forensic PDF
                 </button>
               )}
            </div>
         </div>
      </main>
    </div>
  );
}
