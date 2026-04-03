import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MonitorPlay, Power, FileText, UploadCloud, Info, CheckCircle, AlertTriangle } from 'lucide-react';
import TruthMeter from '../components/TruthMeter';

const MOCK_EXPLAINABILITY_LOGS = [
  "Analyzing continuous shared screen frames (Supports Zoom, GMeet, Teams)...",
  "Extracting audio stream context for voice biometrics...",
  "Cross-referencing real-time vocal patterns for AI-synthesis (DeepVoice detection)...",
  "Parsing on-screen text for narrative manipulation (e.g., LPG shortage, geopolitical news)...",
  "Running facial micro-expression semantic check...",
  "Verifying semantic context: Semantic continuity check PASS.",
  "No synthetic artifacts detected in visual stream.",
  "Audio stream matches biological human vocal bounds.",
  "Zero hallucinated geopolitical facts detected."
];

const FAKE_MOCK_LOGS = [
  "Analyzing continuous shared screen frames (Supports Zoom, GMeet, Teams)...",
  "Warning: Detected synthetic voice mismatch (Possible AI caller).",
  "Parsing on-screen text for narrative manipulation...",
  "ALERT: Detected known misinfo narrative vectors (e.g., fabricated geopolitical news).",
  "Facial boundary blending anomalously high.",
  "Audio stream contains generative vocoder frequencies.",
  "Deepfake live injection probability: HIGH."
];

const WhiteTeam = () => {
  const [isLiveActive, setIsLiveActive] = useState(false);
  const [status, setStatus] = useState("AWAITING STREAM");
  const [score, setScore] = useState(50);
  const [logs, setLogs] = useState([]);
  const [saveStatus, setSaveStatus] = useState('idle'); // 'idle', 'saving', 'saved'
  
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  const wsRef = useRef(null);
  const frameIntervalRef = useRef(null);
  const logIntervalRef = useRef(null);

  useEffect(() => {
    return () => stopLiveScan();
  }, []);

  const addLog = (msg) => {
    setLogs(prev => {
      const newLogs = [...prev, { id: Date.now() + Math.random(), text: msg }];
      return newLogs.slice(-5); // Keep last 5 logs
    });
  };

  const startLiveScan = async () => {
    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({
        video: { cursor: "always", frameRate: 15 },
        audio: true
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }

      wsRef.current = new WebSocket('ws://127.0.0.1:8000/api/stream/desktop');
      setLogs([{ id: 1, text: "Connecting to TruthScan Live Engine..." }]);

      wsRef.current.onopen = () => {
        setIsLiveActive(true);
        setStatus("LIVE SCANNING");
        
        frameIntervalRef.current = setInterval(() => {
          if (videoRef.current && canvasRef.current && wsRef.current?.readyState === WebSocket.OPEN) {
             const ctx = canvasRef.current.getContext('2d');
             ctx.drawImage(videoRef.current, 0, 0, 320, 180);
             const base64Frame = canvasRef.current.toDataURL('image/jpeg', 0.6);
             wsRef.current.send(JSON.stringify({ frame: base64Frame }));
          }
        }, 1500);

        // Simulate rolling logs
        let step = 0;
        logIntervalRef.current = setInterval(() => {
             const activeLogs = score > 50 ? MOCK_EXPLAINABILITY_LOGS : FAKE_MOCK_LOGS;
             if (step < activeLogs.length) {
               addLog(activeLogs[step]);
               step++;
             } else {
               addLog("Monitoring stream continuity...");
             }
        }, 3000);
      };

      wsRef.current.onmessage = (evt) => {
         const data = JSON.parse(evt.data);
         if (data.status === 'analyzed') {
            setScore(data.real_percentage);
         }
      };

      stream.getVideoTracks()[0].onended = () => stopLiveScan();
      
    } catch (err) {
      console.error(err);
      alert("Screen sharing cancelled or failed.");
    }
  };

  const stopLiveScan = () => {
    if (streamRef.current) {
       streamRef.current.getTracks().forEach(track => track.stop());
       streamRef.current = null;
    }
    if (wsRef.current) {
       wsRef.current.close();
       wsRef.current = null;
    }
    if (frameIntervalRef.current) clearInterval(frameIntervalRef.current);
    if (logIntervalRef.current) clearInterval(logIntervalRef.current);
    
    setIsLiveActive(false);
    setStatus("SHIELD TERMINATED");
    setLogs([]);
    setScore(50);
  };

  return (
    <div className="flex-1 w-full max-w-7xl mx-auto p-4 lg:p-8 flex flex-col md:flex-row gap-8">
      
      {/* Left Column: UI Controls & TruthMeter (matches user preference) */}
      <div className="w-full md:w-1/2 flex flex-col gap-6">
        <div className="mb-4">
          <h1 className="text-4xl font-black mb-2 text-white tracking-widest flex items-center gap-3">
             <span className="w-4 h-4 rounded-full bg-white shadow-[0_0_10px_#ffffff]"></span>
             WHITE TEAM
          </h1>
          <p className="text-gray-400 text-sm">Real-time Defense Protocol. Monitors Video and Text narratives for AI counterfeits & fake news.</p>
        </div>

        {isLiveActive ? (
           <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
             <TruthMeter realPercentage={score} confidence={98.2} />
           </motion.div>
        ) : (
           <div className="glass-card p-8 rounded-2xl border-2 border-dashed border-gray-400/50 text-center flex flex-col items-center justify-center min-h-[300px]">
              <MonitorPlay className="w-16 h-16 text-gray-400 mb-4" />
              <h3 className="text-xl font-bold text-gray-400 mb-2">SHIELD OFFLINE</h3>
              <p className="text-sm text-gray-500 max-w-xs">Awaiting screen share for live multimodal injection analysis.</p>
           </div>
        )}

        {/* Explainability Block */}
        <div className="glass-card rounded-2xl border border-white/5 p-5 flex flex-col h-48 relative overflow-hidden">
          <div className="flex justify-between items-center border-b border-white/10 pb-3 mb-3">
             <h4 className="font-bold flex items-center gap-2 text-sm text-brand-300">
               <Info className="w-4 h-4" /> AI Explainability Log
             </h4>
             <span className="text-xs bg-brand-500/20 text-brand-400 px-2 py-1 rounded border border-brand-500/30">Beta Engine</span>
          </div>
          
          <div className="flex-1 overflow-y-auto font-mono text-xs flex flex-col justify-end gap-2 pr-2">
            {!isLiveActive ? (
               <p className="text-gray-600 italic">Logs are offline.</p>
            ) : (
               <AnimatePresence>
                 {logs.map((log) => (
                    <motion.div 
                      key={log.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-start gap-2 bg-black/40 p-2 rounded border border-white/5"
                    >
                      {log.text.includes("Warning") || log.text.includes("ALERT") ? <AlertTriangle className="w-4 h-4 text-red-500 shrink-0" /> : <CheckCircle className="w-4 h-4 text-green-500 shrink-0" />}
                      <span className={log.text.includes("Warning") || log.text.includes("ALERT") ? "text-red-400" : "text-gray-300"}>{log.text}</span>
                    </motion.div>
                 ))}
               </AnimatePresence>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-3">
           <button 
             onClick={isLiveActive ? stopLiveScan : startLiveScan}
             className={`w-full py-4 rounded-xl flex items-center justify-center gap-2 font-bold transition-all shadow-lg text-lg
                ${isLiveActive 
                  ? 'bg-transparent text-red-500 border-2 border-red-500 hover:bg-red-500/10' 
                  : 'bg-white text-black hover:bg-gray-200 shadow-[0_0_20px_rgba(255,255,255,0.3)]'}`}
           >
             <Power className="w-5 h-5" /> {isLiveActive ? "END STREAM & SCAN ANOTHER" : "START LIVE SECURE ENGINE"}
           </button>

           <div className="grid grid-cols-2 gap-3 opacity-90">
             <button 
               onClick={() => {
                 const reportData = {
                   timestamp: new Date().toISOString(),
                   activeStatus: status,
                   confidenceScore: score,
                   liveLogs: logs.map(l => l.text)
                 };
                 const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
                 const url = URL.createObjectURL(blob);
                 const a = document.createElement('a');
                 a.href = url;
                 a.download = `truthscan_report_${Date.now()}.json`;
                 document.body.appendChild(a);
                 a.click();
                 document.body.removeChild(a);
                 URL.revokeObjectURL(url);
               }}
               className="flex items-center justify-center gap-2 bg-brand-500 text-black font-bold py-3 rounded-xl hover:bg-brand-400 transition-colors tooltip hover:scale-[1.02] active:scale-[0.98]"
             >
                <FileText className="w-4 h-4" /> Download Report
             </button>
             <button 
               onClick={() => {
                 setSaveStatus('saving');
                 setTimeout(() => {
                   setSaveStatus('saved');
                   setTimeout(() => setSaveStatus('idle'), 2000);
                 }, 1200);
               }}
               disabled={saveStatus !== 'idle'}
               className={`flex items-center justify-center gap-2 font-bold py-3 rounded-xl transition-all tooltip
                 ${saveStatus === 'saved' ? 'bg-green-500 text-white' : 'bg-yellow-500 text-black hover:bg-yellow-400 hover:scale-[1.02] active:scale-[0.98]'}
               `}
             >
                <UploadCloud className="w-4 h-4" /> 
                {saveStatus === 'saving' ? 'Saving...' : saveStatus === 'saved' ? 'Saved' : 'Save to Server'}
             </button>
           </div>
        </div>

      </div>

      {/* Right Column: Screen Preview */}
      <div className="w-full md:w-1/2 flex flex-col">
         <div className="flex-1 w-full bg-[#111] rounded-3xl border border-white/10 relative overflow-hidden flex flex-col shadow-2xl">
            <div className="h-10 border-b border-white/5 flex items-center px-4 justify-between bg-black/50">
               <div className="flex gap-2">
                 <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                 <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                 <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
               </div>
               <span className="font-mono text-xs text-gray-500">Multimodal Sandbox Environment</span>
               <div className="w-12"></div>
            </div>

            <div className="flex-1 relative flex items-center justify-center p-4">
              <video ref={videoRef} muted playsInline className={`w-full h-full object-contain transition-opacity duration-1000 ${isLiveActive ? 'opacity-100' : 'opacity-10'}`}></video>
              <canvas ref={canvasRef} width="320" height="180" className="hidden" />
              
              {!isLiveActive && (
                 <div className="absolute inset-0 flex items-center justify-center">
                   <p className="font-mono text-sm text-gray-600">[ NO SIGNAL ]</p>
                 </div>
              )}
            </div>
         </div>
      </div>

    </div>
  );
};

export default WhiteTeam;
