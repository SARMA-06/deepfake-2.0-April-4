import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  UploadCloud, 
  Monitor, 
  MessageSquare, 
  Activity, 
  Zap, 
  PhoneCall 
} from 'lucide-react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import Header from '../components/Header';

const TopStats = () => (
  <div className="flex flex-col justify-center items-center py-8 mb-4 mt-4 relative">
    <div className="text-center px-12 z-10 flex flex-col items-center">
      <h1 className="text-[5.5rem] font-black tracking-tighter mb-4 bg-clip-text text-transparent bg-gradient-to-b from-white via-indigo-50 to-[#6b8cce] filter drop-shadow-[0_5px_5px_rgba(0,0,0,0.5)]">
        Sentinel<span className="text-transparent bg-clip-text bg-gradient-to-b from-cyan-300 to-blue-600">Scan</span>
      </h1>
      <div className="px-8 py-2.5 rounded-lg bg-black/60 border border-cyber-blue/20 backdrop-blur-md shadow-[0_0_20px_rgba(0,180,216,0.1)] mb-8">
        <p className="text-sm tracking-[0.4em] text-cyan-300 uppercase font-medium">Real-Time AI Threat Intelligence Command</p>
      </div>
    </div>
  </div>
);

const TeamPanel = ({ title, subtitle, icon: Icon, color, path, actionText, actionIcon: ActionIcon, isCenter = false, points = [] }) => {
  const navigate = useNavigate();
  
  const borderStyle = isCenter 
    ? { borderImage: 'linear-gradient(to right, #f59e0b, #ffffff, #00b4d8) 1' }
    : {};

  return (
    <motion.div 
      onClick={() => navigate(path)} 
      whileHover={{ y: -10, scale: 1.02 }}
      className={`flex-1 flex flex-col bg-black/60 backdrop-blur-[40px] ${isCenter ? 'border-2' : 'border'} border-white/10 group cursor-pointer relative overflow-hidden transition-all duration-500 hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)]`}
      style={borderStyle}
    >
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] blend-overlay" />
      <div className={`absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-${color} to-transparent opacity-30 group-hover:opacity-100 transition-opacity duration-500`} />

      <div className="p-10 flex flex-col h-full items-center text-center relative z-10">
        <div className={`w-20 h-20 rounded-2xl border border-white/10 bg-white/[0.03] flex items-center justify-center text-${color} mb-8 group-hover:scale-110 group-hover:bg-${color}/10 transition-all duration-700 shadow-[0_0_40px_rgba(0,0,0,0.3)] relative`}>
           <Icon className="w-10 h-10" />
           {isCenter && <div className="absolute inset-0 rounded-2xl bg-white/5 animate-pulse" />}
        </div>
        
        <h2 className={`text-3xl font-black ${isCenter ? 'text-white' : `text-${color}`} tracking-[0.3em] mb-2 uppercase drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]`}>
          {title}
        </h2>
        <p className="text-[10px] text-gray-500 font-mono uppercase tracking-[0.4em] mb-6 opacity-60 font-black whitespace-nowrap">
          {subtitle}
        </p>

        {/* Tactical Point Description */}
        <div className="flex flex-col gap-3 mb-8 w-full">
           {points.map((pt, i) => (
             <div key={i} className="flex items-center gap-3 text-left">
                <div className={`w-1 h-1 rounded-full bg-${color} opacity-50`} />
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{pt}</span>
             </div>
           ))}
        </div>

        <motion.div 
          whileTap={{ scale: 0.95 }}
          className={`mt-auto w-full py-4 rounded-xl border border-white/10 bg-white/[0.03] group-hover:bg-${color} group-hover:text-black group-hover:border-transparent transition-all duration-500 flex items-center justify-center gap-3 group-hover:shadow-[0_0_40px_rgba(255,255,255,0.15)]`}
        >
           <span className="text-[9px] font-black uppercase tracking-[0.3em]">{actionText}</span>
           <ActionIcon className="w-5 h-5" />
        </motion.div>
      </div>
    </motion.div>
  );
};

export default function Dashboard() {
  const containerRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth the mouse movement
  const smoothX = useSpring(mouseX, { stiffness: 100, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 100, damping: 20 });

  const handleMouseMove = ({ currentTarget, clientX, clientY }) => {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  };

  // Dynamic Background Spotlight Gradient
  const background = useTransform(
    [smoothX, smoothY],
    ([x, y]) => {
      // Calculate color based on X position to implement the Yellow -> White -> Blue blend
      // container width is roughly 1500px. 
      // Left (0-500): Red/Amber | Mid (500-1000): White | Right (1000-1500): Blue
      const percent = (x / 1500) * 100;
      let spotColor = "#ffffff";
      if (percent < 40) spotColor = "rgba(245, 158, 11, 0.4)"; // Amber
      else if (percent > 60) spotColor = "rgba(0, 180, 216, 0.4)"; // Blue
      else spotColor = "rgba(255, 255, 255, 0.4)"; // White

      return `radial-gradient(1000px circle at ${x}px ${y}px, ${spotColor}, transparent 60%)`;
    }
  );

  return (
    <div className="min-h-screen bg-[#02040a] text-white flex flex-col overflow-hidden relative">
      {/* Mesh Grid Pattern */}
      <div className="fixed inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.02] z-0 pointer-events-none" />
      <div className="fixed inset-0 bg-[#02040a] z-0" style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, #1a1e2e 0%, #02040a 100%)' }} />

      <div className="relative z-10 flex flex-col min-h-screen">
        <Header />
        
        <main className="flex-1 p-8 max-w-[1700px] mx-auto w-full flex flex-col">
          <TopStats />
          
          {/* Main Integrated Matrix */}
          <div 
            ref={containerRef}
            onMouseMove={handleMouseMove}
            className="flex gap-4 items-stretch justify-center mt-4 relative group/matrix"
          >
            {/* Spectral Spotlight Layer */}
            <motion.div 
              className="absolute inset-0 pointer-events-none z-0 transition-opacity duration-500 opacity-0 group-hover/matrix:opacity-100"
              style={{ background }}
            />

            <TeamPanel 
               title="Yellow Team" 
               subtitle="Forensic Diagnostic facility" 
               icon={UploadCloud} 
               color="amber-500" 
               path="/yellow-team" 
               actionText="Enter Facility" 
               actionIcon={Activity} 
               points={[
                 "Deepfake Video Analysis",
                 "Metadata & Origin Tracking",
                 "Frame-by-Frame Audit"
               ]}
            />
            <TeamPanel 
               title="White Team" 
               subtitle="Live Desktop vision terminal" 
               icon={Monitor} 
               color="white" 
               path="/white-team" 
               actionText="Initialize Scan" 
               actionIcon={Zap} 
               isCenter
               points={[
                 "Real-Time Desktop Monitoring",
                 "Neural Authenticity Scan",
                 "Immediate Threat Isolation"
               ]}
            />
            <TeamPanel 
               title="Blue Team" 
               subtitle="Acoustic & text Interceptor" 
               icon={MessageSquare} 
               color="cyber-blue" 
               path="/blue-team" 
               actionText="Connect Terminal" 
               actionIcon={PhoneCall} 
               points={[
                 "Voice Clone Detection",
                 "Synthetic Speech Analysis",
                 "Plagiarism Checker (Text & Audio)"
               ]}
            />
          </div>
        </main>
        
        <footer className="p-8 text-center opacity-20 text-[9px] font-mono tracking-[1em] uppercase pointer-events-none">
           SENTINELSCAN FORENSIC TERMINAL [MATRIX MODE ACTIVE]
        </footer>
      </div>
    </div>
  );
}
