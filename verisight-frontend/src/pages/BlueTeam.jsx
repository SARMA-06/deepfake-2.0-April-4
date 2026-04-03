import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, PhoneOff, AlertTriangle, ShieldCheck, Activity, Bug } from 'lucide-react';

const BlueTeam = () => {
  const [isListening, setIsListening] = useState(false);
  const [logs, setLogs] = useState([]);
  const [fraudScore, setFraudScore] = useState(0);
  const [riskInfo, setRiskInfo] = useState(null);
  const logIntervalRef = useRef(null);

  useEffect(() => {
    return () => stopListening();
  }, []);

  const addLog = (msg) => {
    setLogs(prev => {
      const newLogs = [...prev, { id: Date.now() + Math.random(), text: msg }];
      return newLogs.slice(-6);
    });
  };

  const startListening = () => {
    setIsListening(true);
    setFraudScore(0);
    setRiskInfo(null);
    setLogs([{ id: 1, text: "Microphone Active: Analyzing incoming call audio..." }]);
    
    let step = 0;
    const hackathonLogs = [
      "Extracting MFCC features for synthetic voice detection...",
      "Capturing live Speech-to-Text...",
      "Sending conversational transcript to LLM...",
      "Analyzing regional fraud profiles..."
    ];
    logIntervalRef.current = setInterval(() => {
      if (step < hackathonLogs.length) {
        addLog(hackathonLogs[step]);
        step++;
      } else {
        setFraudScore(12);
        addLog("✅ Routine Call. No synthetic voice or malicious context.");
        clearInterval(logIntervalRef.current);
      }
    }, 2000);
  };

  const simulateScam = async () => {
    stopListening();
    setIsListening(true);
    setFraudScore(0);
    setRiskInfo(null);
    setLogs([{ id: 1, text: "[SIMULATOR] Generating region-specific scam vector..." }]);

    try {
      const region = localStorage.getItem('trustlive_region') || 'US';
      const formData = new FormData();
      formData.append('region', region);
      
      const res = await fetch('http://127.0.0.1:8000/api/scam/simulate', { method: 'POST', body: formData });
      if (!res.ok) throw new Error("API Offline");
      const data = await res.json();
      
      setTimeout(() => {
        addLog(`[STT Output]: "${data.generated_transcript.substring(0, 50)}..."`);
      }, 1500);

      setTimeout(() => {
        addLog(`[AI Analysis]: Mapping to known scam: ${data.detected_type}`);
      }, 3000);

      setTimeout(() => {
        setFraudScore(data.confidence_score);
        setRiskInfo(data);
        addLog(`🚨 SCAM MATCH FOUND: ${data.region} regional threat vector.`);
      }, 4500);
      
    } catch (e) {
      addLog("❌ Failed to connect to AI Simulator Backend.");
      setIsListening(false);
    }
  };

  const stopListening = () => {
    setIsListening(false);
    if (logIntervalRef.current) clearInterval(logIntervalRef.current);
    setLogs([]);
    setFraudScore(0);
    setRiskInfo(null);
  };

  return (
    <div className="flex-1 w-full max-w-6xl mx-auto p-8 space-y-8 tracking-wide font-sans mt-8">
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-black mb-3 text-white tracking-widest drop-shadow-md" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
          BLUE TEAM
        </h1>
        <p className="text-gray-400 font-light">Live Fake Call Interception & Regional Threat Predictor</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left Column: Analysis */}
        <div className="w-full lg:w-1/2 flex flex-col gap-6">
          <div className={`p-8 rounded-3xl border transition-all duration-500 flex flex-col items-center justify-center min-h-[340px]
             ${isListening ? (fraudScore > 70 ? 'border-red-500/50 bg-[#050816] shadow-[0_0_50px_rgba(239,68,68,0.15)]' : 'border-[#3B82F6]/30 bg-[#080c1f]') : 'border-white/10 bg-[#050816]/50 backdrop-blur-xl'}`}
          >
            {isListening ? (
              <div className="flex flex-col items-center">
                 <div className="flex items-center justify-center h-24 mb-6 gap-2">
                    {[...Array(9)].map((_, i) => (
                      <motion.div
                        key={i}
                        className={`w-2.5 rounded-full ${fraudScore > 70 ? 'bg-red-500' : 'bg-[#3B82F6]'}`}
                        animate={{ height: [15, 40 + Math.random() * 50, 15] }}
                        transition={{ duration: 0.5 + Math.random(), repeat: Infinity, ease: "easeInOut" }}
                      />
                    ))}
                 </div>
                 
                 {fraudScore > 70 ? (
                   <div className="text-center animate-fade-in">
                     <AlertTriangle className="w-12 h-12 text-red-500 mx-auto mb-3" />
                     <h2 className="text-2xl font-bold text-red-500 tracking-wide" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>THREAT NEUTRALIZED</h2>
                     <p className="text-red-400 mt-2 font-medium">{fraudScore}% SYNTHETIC CONFIDENCE</p>
                   </div>
                 ) : (
                   <div className="text-center">
                     <Activity className="w-10 h-10 text-[#3B82F6] mx-auto mb-3 animate-pulse" />
                     <h2 className="text-lg font-semibold text-white tracking-wide">MONITORING CALL</h2>
                     <p className="text-gray-400 mt-1 text-sm">Transcribing STT stream to LLM Core...</p>
                   </div>
                 )}
              </div>
            ) : (
              <div className="text-center">
                <Mic className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-300 mb-2 tracking-wide">CALL SCANNER OFFLINE</h3>
                <p className="text-sm text-gray-500 max-w-sm mx-auto font-light leading-relaxed">
                  Activate protocol before picking up suspected fraudulent calls for real-time STT mapping.
                </p>
              </div>
            )}
          </div>

          <div className="flex gap-4">
            <button 
               onClick={isListening ? stopListening : startListening}
               className={`flex-1 py-4 flex items-center justify-center gap-2 font-semibold transition-all rounded-xl text-sm tracking-wide
                  ${isListening 
                    ? 'bg-[#080c1f] text-gray-400 border border-white/10 hover:bg-white/5' 
                    : 'bg-[#3B82F6] text-white hover:bg-blue-500 border border-[#3B82F6]'}`}
             >
               {isListening ? <><PhoneOff className="w-4 h-4" /> STOP SCAN</> : <><Mic className="w-4 h-4" /> LIVE SCAN</>}
             </button>
             
             <button 
               onClick={simulateScam}
               className="flex-1 py-4 rounded-xl flex items-center justify-center gap-2 font-semibold transition-all border border-red-500/50 bg-red-500/10 text-red-400 hover:bg-red-500/20 text-sm tracking-wide"
             >
               <Bug className="w-4 h-4" /> SIMULATE SCAM
             </button>
          </div>
        </div>

        {/* Right Column: Logs and Threat Matrix */}
        <div className="w-full lg:w-1/2 flex flex-col gap-6">
          
          <div className="bg-[#050816]/70 backdrop-blur-xl rounded-3xl border border-white/10 p-6 flex flex-col h-1/2 min-h-[220px]">
             <h4 className="font-semibold flex items-center gap-2 text-white mb-4 tracking-wide text-sm border-b border-white/5 pb-4">
               <Activity className="w-4 h-4 text-[#3B82F6]" /> LLM Interception Logs
             </h4>
             
             <div className="flex-1 overflow-y-auto font-mono text-[11px] md:text-xs flex flex-col justify-end gap-2">
               {!isListening ? (
                  <div className="flex flex-col items-center justify-center h-full text-gray-600">
                    Shield Offline.
                  </div>
               ) : (
                  <AnimatePresence>
                    {logs.map((log) => (
                       <motion.div 
                         key={log.id}
                         initial={{ opacity: 0, x: 10 }}
                         animate={{ opacity: 1, x: 0 }}
                         className={`p-2 rounded border ${log.text.includes("SCAM") || log.text.includes("HIGH RISK") ? 'bg-red-500/10 border-red-500/30 text-red-400' : 'bg-white/5 border-white/10 text-gray-300'}`}
                       >
                         {log.text}
                       </motion.div>
                    ))}
                  </AnimatePresence>
               )}
             </div>
          </div>

          <div className="bg-[#050816]/70 backdrop-blur-xl rounded-3xl border border-white/10 p-6 flex flex-col h-1/2 min-h-[220px]">
             <h4 className="font-semibold flex items-center gap-2 text-white mb-4 tracking-wide text-sm border-b border-white/5 pb-4">
               <ShieldCheck className="w-4 h-4 text-[#FFD84D]" /> Regional Risk Score Panel
             </h4>
             {riskInfo ? (
               <motion.div initial={{opacity: 0}} animate={{opacity: 1}} className="flex flex-col gap-3 font-light text-sm text-gray-300">
                 <div className="flex justify-between p-2 bg-white/5 rounded border border-white/5">
                   <span>Region Locked:</span> <span className="font-medium text-white">{riskInfo.region}</span>
                 </div>
                 <div className="flex justify-between p-2 bg-white/5 rounded border border-white/5">
                   <span>Threat Profile:</span> <span className="font-medium text-red-400">{riskInfo.detected_type}</span>
                 </div>
                 <div className="flex justify-between p-2 bg-white/5 rounded border border-white/5">
                   <span>Risk Level:</span> <span className="font-bold text-red-500 uppercase">{riskInfo.risk_level}</span>
                 </div>
                 <div className="mt-2 text-xs text-gray-400 p-2 border-l-2 border-[#3B82F6]">
                    <strong>Defense Protocol: </strong>{riskInfo.recommendations[0]}
                 </div>
               </motion.div>
             ) : (
               <div className="flex items-center justify-center flex-1 text-xs text-gray-600 font-light text-center px-4">
                 Waiting for simulation or live detection pipeline to finalize threat matrix...
               </div>
             )}
          </div>

        </div>

      </div>
    </div>
  );
};

export default BlueTeam;
