import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Monitor, ArrowLeft, Zap, Activity, ShieldAlert, Cpu, Maximize2 } from 'lucide-react';
import { motion } from 'framer-motion';
import Header from '../components/Header';

export default function WhiteTeam() {
  const navigate = useNavigate();
  const [scanning, setScanning] = useState(false);
  const videoRef = useRef(null);
  const heights = [10, 40, 20, 60, 30, 80, 40, 90, 50, 70, 20, 40, 60, 30, 50, 70, 90, 40, 20, 50, 30, 80, 60];

  const toggleScan = async () => {
    if (!scanning) {
      try {
        const stream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: true });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        stream.getVideoTracks()[0].onended = () => {
          setScanning(false);
          if (videoRef.current) videoRef.current.srcObject = null;
        };
        setScanning(true);
      } catch (err) {
        console.error("Screen capture denied", err);
      }
    } else {
      if (videoRef.current && videoRef.current.srcObject) {
        videoRef.current.srcObject.getTracks().forEach(track => track.stop());
        videoRef.current.srcObject = null;
      }
      setScanning(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050811] text-white flex flex-col font-sans">
      <Header title="SentinelScan" subtitle="White Vision" activeColor="white" showBackButton icon={Monitor} />

      {/* Main Content */}
      <main className="flex-1 p-8 grid grid-cols-12 gap-8 max-w-[1600px] mx-auto w-full">
        
        {/* Left Column - Controls & Secondary Metrics */}
        <div className="col-span-3 flex flex-col gap-6">
          <div className="glass-panel bg-black/40 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6 flex items-center gap-2">
              <Cpu className="w-4 h-4" /> Vision Controls
            </h3>
            <button 
              onClick={toggleScan}
              className={`w-full py-4 rounded-xl flex flex-col items-center justify-center gap-3 border transition-all ${
                scanning 
                ? 'bg-rose-500/10 border-rose-500/30 text-rose-500' 
                : 'bg-white/5 border-white/10 text-white hover:bg-white/10'
              }`}
            >
              <Monitor className="w-8 h-8" />
              <span className="font-black tracking-[0.2em] uppercase text-sm">
                {scanning ? 'Terminate Feed' : 'Initialize Live Scan'}
              </span>
            </button>
            
            <div className="mt-8 space-y-4 font-mono text-[10px] uppercase tracking-widest">
               <div className="flex justify-between items-center text-gray-500">
                  <span>Frame Analysis</span>
                  <span className={scanning ? 'text-emerald-400' : 'text-gray-600'}>{scanning ? '60 FPS' : 'IDLE'}</span>
               </div>
               <div className="flex justify-between items-center text-gray-500">
                  <span>Edge Detection</span>
                  <span className={scanning ? 'text-emerald-400' : 'text-gray-600'}>{scanning ? 'ACTIVE' : 'READY'}</span>
               </div>
               <div className="flex justify-between items-center text-gray-500">
                  <span>Inference Delay</span>
                  <span className={scanning ? 'text-amber-500' : 'text-gray-600'}>{scanning ? '12.4ms' : '--'}</span>
               </div>
            </div>
          </div>

          <div className="glass-panel bg-black/40 backdrop-blur-xl rounded-2xl border border-white/10 p-6 flex-1">
             <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                <ShieldAlert className="w-4 h-4" /> Threat Feed
             </h3>
             <div className="space-y-4">
                {scanning ? (
                  Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="p-3 bg-white/5 border border-white/5 rounded-lg flex flex-col gap-1">
                      <div className="flex justify-between items-center">
                        <span className="text-[9px] text-gray-500 font-bold">PT-OS-{i}2B</span>
                        <span className="text-[9px] text-emerald-400 font-bold">CLEAR</span>
                      </div>
                      <div className="text-[10px] text-white font-mono truncate">Buffer segment validated...</div>
                    </div>
                  ))
                ) : (
                  <div className="flex flex-col items-center justify-center py-12 opacity-30">
                    <Activity className="w-8 h-8 mb-2" />
                    <span className="text-[9px] font-bold tracking-widest uppercase">Waiting for input</span>
                  </div>
                )}
             </div>
          </div>
        </div>

        {/* Center Column - Main Feed */}
        <div className="col-span-6 flex flex-col gap-6">
           <div className="flex-1 bg-black rounded-3xl border border-white/10 relative overflow-hidden flex items-center justify-center shadow-2xl">
              <video 
                ref={videoRef} 
                autoPlay 
                playsInline 
                muted 
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${scanning ? 'opacity-100' : 'opacity-0'}`} 
              />
              
              {!scanning && (
                <div className="flex flex-col items-center gap-4 z-10">
                   <div className="w-24 h-24 rounded-full border-2 border-white/5 flex items-center justify-center relative">
                      <div className="w-16 h-16 rounded-full bg-white/5 animate-pulse" />
                      <Monitor className="w-8 h-8 absolute text-white/20" />
                   </div>
                   <div className="text-gray-600 font-mono text-xs tracking-[0.3em] uppercase">Fusion Core Standby</div>
                </div>
              )}

              {scanning && (
                <>
                  <div className="absolute top-6 left-6 flex items-center gap-2 bg-rose-500/20 backdrop-blur-md border border-rose-500/30 text-rose-500 text-[11px] px-3 py-1 rounded-full uppercase font-black tracking-[0.2em] z-20">
                    <span className="w-2 h-2 bg-rose-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(244,63,94,1)]" /> Live Network Stream
                  </div>
                  <div className="absolute top-6 right-6 flex items-center gap-2 z-20">
                    <div className="bg-black/60 p-2 rounded-lg backdrop-blur-md border border-white/10 hover:bg-white/10 cursor-pointer transition-all">
                      <Maximize2 className="w-4 h-4" />
                    </div>
                  </div>
                  
                  {/* Overlay Scanner UI */}
                  <div className="absolute inset-0 pointer-events-none z-10 border border-white/5">
                     <div className="absolute top-[20%] left-[20%] w-[60%] h-[60%] border-[0.5px] border-white/20 rounded-2xl flex flex-col justify-between">
                        <div className="flex justify-between w-full p-2">
                           <div className="w-4 h-4 border-t border-l border-cyber-blue" />
                           <div className="w-4 h-4 border-t border-r border-cyber-blue" />
                        </div>
                        <div className="flex justify-between w-full p-2">
                           <div className="w-4 h-4 border-b border-l border-cyber-blue" />
                           <div className="w-4 h-4 border-b border-r border-cyber-blue" />
                        </div>
                     </div>
                  </div>
                </>
              )}
           </div>

           <div className="h-32 bg-black/40 backdrop-blur-xl rounded-2xl border border-white/10 p-4 relative overflow-hidden flex items-end justify-between gap-1">
              <div className="absolute top-3 left-4 flex items-center gap-2">
                 <Activity className="w-3 h-3 text-cyber-blue" />
                 <span className="text-[9px] font-bold text-gray-500 tracking-widest uppercase">Real-time Entropy Spectrum</span>
              </div>
              {heights.map((h, i) => (
                <motion.div 
                  key={i}
                  animate={{ height: scanning ? [`${h}%`, `${h/2}%`, `${h*1.2}%`] : '10%' }}
                  transition={{ duration: 0.5, repeat: Infinity, repeatType: 'mirror', delay: i * 0.05 }}
                  className={`flex-1 rounded-t-sm transition-colors duration-500 ${!scanning ? 'bg-white/5' : i % 5 === 0 ? 'bg-amber-400 shadow-[0_0_10px_#f59e0b]' : 'bg-cyber-blue shadow-[0_0_10px_#00b4d8]'}`}
                />
              ))}
           </div>
        </div>

        {/* Right Column - Analysis Summary */}
        <div className="col-span-3 flex flex-col gap-6">
           <div className="glass-panel bg-black/40 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                 <Zap className="w-4 h-4" /> Fusion Analysis
              </h3>
              <div className="flex flex-col items-center gap-4 py-4">
                 <div className="relative w-32 h-32 flex items-center justify-center">
                    <svg className="w-full h-full -rotate-90">
                       <circle cx="64" cy="64" r="58" fill="transparent" stroke="currentColor" strokeWidth="6" className="text-white/5" />
                       <motion.circle 
                          cx="64" cy="64" r="58" 
                          fill="transparent" 
                          stroke="currentColor" 
                          strokeWidth="6" 
                          className="text-cyber-blue"
                          initial={{ strokeDasharray: "365 365", strokeDashoffset: 365 }}
                          animate={{ strokeDashoffset: scanning ? 100 : 365 }}
                          transition={{ duration: 2, ease: "easeOut" }}
                       />
                    </svg>
                    <div className="absolute flex flex-col items-center">
                       <span className="text-2xl font-black">{scanning ? '74%' : '--'}</span>
                       <span className="text-[8px] text-gray-500 uppercase font-black">Accuracy</span>
                    </div>
                 </div>
                 <div className="text-center font-mono space-y-1">
                    <div className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest">Reality Lock Confirmed</div>
                    <div className="text-[9px] text-gray-600 uppercase">Model: Vision-Core-X</div>
                 </div>
              </div>
           </div>

           <div className="glass-panel bg-black/40 backdrop-blur-xl rounded-2xl border border-white/10 p-6 flex-1">
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6 font-mono border-b border-white/5 pb-2">Diagnostic Log</h3>
              <div className="space-y-3 font-mono text-[9px] text-gray-500 h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                 {scanning ? (
                   [ 
                     "INITIALIZING NEURAL NET...",
                     "CONNECTING TO V-CORE API...",
                     "SPATIAL RECONNAISSANCE PASS 1",
                     "RECOGNIZING FACE GEOMETRY...",
                     "AUTHENTICATING TEXTURE MATRICES...",
                     "NO ANOMALIES DETECTED IN SECTOR 7",
                     "VALDIATING MOUTH MOVEMENT SYNC...",
                     "EYE BLINK PATTERN ANALYZED: GENUINE",
                     "BUFFERING NEXT CLUSTER...",
                     "SYSTEM REPORT: VERDICT REAL",
                     "RE-SCANNING FOR DEEP ARTIFACTS..."
                   ].map((log, i) => (
                     <div key={i} className="flex gap-2">
                       <span className="text-emerald-500/50">[{new Date().toLocaleTimeString([], { hour12: false })}]</span>
                       <span className="text-gray-400">{log}</span>
                     </div>
                   ))
                 ) : (
                   <div className="flex items-center justify-center h-full italic opacity-20 uppercase tracking-widest">Logs Empty</div>
                 )}
              </div>
           </div>
        </div>
      </main>
    </div>
  );
}
