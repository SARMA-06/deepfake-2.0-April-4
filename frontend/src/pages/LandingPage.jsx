import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Shield, Zap, Globe, ShieldCheck, ArrowRight, Activity, MessageSquare } from 'lucide-react';

const RotatingGlobe = () => {
  return (
    <div className="relative w-[300px] h-[300px] md:w-[500px] md:h-[500px] perspective-2000">
      {/* Outer Atmosphere Glow */}
      <div className="absolute inset-[-40px] rounded-full bg-[radial-gradient(circle_at_center,rgba(0,180,216,0.15)_0%,transparent_70%)] blur-2xl pointer-events-none" />

      <motion.div
        animate={{
          backgroundPosition: ["0% 0%", "100% 0%"]
        }}
        transition={{
          duration: 40,
          repeat: Infinity,
          ease: "linear"
        }}
        className="w-full h-full rounded-full relative overflow-hidden ring-1 ring-white/10"
        style={{
          backgroundImage: 'url("/images/globe-texture-hd.png")',
          backgroundSize: '200% 100%',
          // Complex lighting for a realistic 3D feel
          boxShadow: `
            inset -50px -50px 120px rgba(0,0,0,0.9), 
            inset 50px 50px 120px rgba(255,255,255,0.05),
            0 0 50px rgba(0,180,216,0.15)
          `,
        }}
      >
        {/* Internal Specular Lighting Overlay */}
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.1)_0%,transparent_60%)] pointer-events-none" />
        {/* Terminal Dark side Shadow */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-black/40 via-transparent to-transparent pointer-events-none" />
      </motion.div>

      {/* High-end Holographic Ring (Subtle) */}
      <div className="absolute inset-[-20px] rounded-full border border-dashed border-cyber-blue/10 animate-[spin_60s_linear_infinite] pointer-events-none" />
    </div>
  );
};

const FeatureSection = ({ title, description, image, index }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const x = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [index % 2 === 0 ? -200 : 200, 0, index % 2 === 0 ? -100 : 100]
  );

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const springX = useSpring(x, { stiffness: 100, damping: 30 });

  return (
    <div ref={ref} className="min-h-screen flex items-center justify-center py-20 px-4 overflow-hidden">
      <div className={`max-w-6xl w-full flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12`}>
        <motion.div
          style={{ x: springX, opacity }}
          className="flex-1 space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyber-blue/10 border border-cyber-blue/20">
            <Activity className="w-4 h-4 text-cyber-blue" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-cyber-blue">Terminal Module {index + 1}</span>
          </div>
          <h2 className="text-5xl font-black tracking-tighter text-white uppercase italic">
            {title}
          </h2>
          <p className="text-xl text-gray-400 font-medium leading-relaxed">
            {description}
          </p>
          <div className="grid grid-cols-2 gap-4 pt-4">
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <div className="text-cyber-blue font-black text-2xl mb-1">99.9%</div>
              <div className="text-[10px] text-gray-500 uppercase tracking-widest font-black">Detection Accuracy</div>
            </div>
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <div className="text-cyber-purple font-black text-2xl mb-1">&lt; 1.5s</div>
              <div className="text-[10px] text-gray-500 uppercase tracking-widest font-black">Latency Response</div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="flex-1 relative group"
        >
          <div className="absolute -inset-4 bg-gradient-to-r from-cyber-blue to-cyber-purple opacity-20 blur-2xl group-hover:opacity-40 transition-opacity" />
          <img
            src={image}
            alt={title}
            className="relative rounded-2xl border border-white/10 shadow-2xl w-full object-cover aspect-video"
          />
          <div className="absolute top-4 right-4 p-2 bg-black/60 backdrop-blur-md rounded-lg border border-white/10 text-[10px] font-mono text-cyber-blue">
            [DATA_STREAM_ENCRYPTED]
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#02040a] selection:bg-cyber-blue selection:text-white">
      {/* Hero Background */}
      <div 
        className="fixed inset-0 z-0"
        style={{
          backgroundImage: 'url("/images/bg-globe.png")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Gradient Overlays */}
      <div className="fixed inset-0 z-0 bg-gradient-to-b from-black via-transparent to-black" />
      <div className="fixed inset-0 z-0 bg-[radial-gradient(circle_at_20%_50%,rgba(0,180,216,0.1),transparent_70%)]" />

      <main className="relative z-10">
        {/* Navigation */}
        <nav className="flex justify-between items-center px-8 py-6 backdrop-blur-md border-b border-white/5 sticky top-0 z-50">
          <div className="flex items-center gap-2 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <Shield className="w-8 h-8 text-cyber-blue group-hover:scale-110 transition-transform" />
            <span className="text-2xl font-black tracking-tighter text-white">SENTINEL<span className="text-cyber-blue font-black uppercase italic">SCAN</span></span>
          </div>
          <button
            onClick={() => navigate('/login')}
            className="px-6 py-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-xs font-black uppercase tracking-widest transition-all hover:border-cyber-blue hover:text-cyber-blue shadow-lg active:scale-95"
          >
            Tactical Login
          </button>
        </nav>

        {/* Hero Section - Split Layout */}
        <section className="min-h-[90vh] flex flex-col lg:flex-row items-center justify-between px-8 md:px-16 lg:px-24 max-w-[1600px] mx-auto relative gap-20 py-16">
          {/* Left: Content Area */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="flex-1 text-left relative z-10"
          >
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-md">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-300">Global Nexus Online</span>
            </div>

            <h1 className="text-6xl md:text-8xl lg:text-[7.5rem] font-black tracking-tighter mb-8 leading-[0.85] italic uppercase italic">
              <span className="block text-white filter drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)]">SENTINEL</span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyber-blue via-indigo-400 to-cyber-purple drop-shadow-[0_0_20px_rgba(0,180,216,0.2)]">SCAN</span>
            </h1>

            <p className="text-xl text-gray-400 mb-12 font-medium max-w-xl tracking-tight leading-relaxed border-l-2 border-cyber-blue/30 pl-6">
              Autonomous Multimodal Media Intelligence scanning the digital horizon for synthetic threats. Verify reality across vision, acoustic, and text streams in real-time.
            </p>

            <div className="flex flex-wrap items-center gap-8">
              <motion.button
                whileHover={{ scale: 1.05, shadow: "0 0 50px rgba(0, 180, 216, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/login')}
                className="group relative px-12 py-5 bg-cyber-blue text-black font-black uppercase tracking-[0.25em] rounded-xl overflow-hidden shadow-[0_20px_40px_rgba(0,180,216,0.2)] transition-all"
              >
                <div className="absolute inset-0 bg-white/30 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out" />
                <span className="relative flex items-center gap-3">
                  Get Started <ArrowRight className="w-6 h-6 stroke-[3]" />
                </span>
              </motion.button>

              <button
                className="group flex items-center gap-4 text-xs font-black uppercase tracking-[0.4em] text-white/50 hover:text-white transition-colors"
                onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
              >
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-cyber-blue/50 transition-colors">
                  <Zap className="w-5 h-5 text-gray-500 group-hover:text-cyber-blue" />
                </div>
                Explore Protocol
              </button>
            </div>
          </motion.div>

          {/* Right: Original 360 Globe Area */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, x: 50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
            className="flex-1 flex justify-center items-center relative"
          >
            <RotatingGlobe />

            {/* Dynamic Spec Stats overlaying the globe area */}
            <div className="absolute -bottom-10 -right-4 p-8 glass-panel border border-white/10 backdrop-blur-2xl">
              <div className="flex items-center gap-4 mb-4">
                <Activity className="text-cyber-blue w-6 h-6" />
                <div className="h-px flex-1 bg-white/10" />
                <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">LIVE_SYNC</span>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between gap-12 font-mono">
                  <span className="text-[9px] text-gray-400">NODES</span>
                  <span className="text-[10px] text-cyber-blue">6,842_ACTIVE</span>
                </div>
                <div className="flex justify-between gap-12 font-mono">
                  <span className="text-[9px] text-gray-400">THREATS_ISO</span>
                  <span className="text-[10px] text-rose-500">284_DET_24H</span>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Feature Sections */}
        <FeatureSection
          index={0}
          title="Neural Vision Analysis"
          description="High-frequency scanning of video matrices to identify pixel-level inconsistencies in facial geometry, skin reflectivity, and eyelid movement. Our neural networks isolate deepfake artifacts with sub-millisecond precision."
          image="/images/showcase-vision.png"
        />

        <FeatureSection
          index={1}
          title="Acoustic & Text Intercept"
          description="Global monitoring of voice biometric signatures and linguistic fingerprints. SentinelScan exposes synthetic speech clones and AI-authored propaganda before they reach terminal amplification."
          image="/images/showcase-audio.png"
        />

        {/* Mission / Tech Specs */}
        <section className="py-40 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-24">
              <h2 className="text-4xl font-black text-white italic uppercase tracking-[0.2em] mb-4">Global Matrix Readiness</h2>
              <div className="w-20 h-1 bg-cyber-blue mx-auto rounded-full" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { icon: Globe, title: "Global Nexus", text: "Autonomous nodes distributed across 60+ countries ensuring seamless monitoring coverage." },
                { icon: ShieldCheck, title: "SOAR Framework", text: "Integrated orchestration system for automated threat containment and metadata isolation." },
                { icon: MessageSquare, title: "Trust Engine", text: "Proprietary neural architecture trained on verified multi-source intelligence databases." }
              ].map((item, i) => (
                <div key={i} className="p-10 rounded-3xl bg-white/[0.02] border border-white/5 backdrop-blur-xl hover:bg-white/[0.05] transition-all group relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                    <item.icon className="w-24 h-24" />
                  </div>
                  <item.icon className="w-12 h-12 text-cyber-blue mb-8 group-hover:scale-110 transition-transform duration-500" />
                  <h3 className="text-xl font-bold text-white mb-4 uppercase tracking-widest">{item.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed font-medium">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-60 text-center px-4 relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyber-blue/5 rounded-full blur-[150px] pointer-events-none" />

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="relative z-10"
          >
            <h2 className="text-7xl md:text-8xl font-black text-white mb-12 tracking-tighter uppercase italic drop-shadow-[0_5px_15px_rgba(0,0,0,0.8)]">
              RESTORING <span className="text-cyber-blue">REALITY</span>
            </h2>
            <motion.button
              whileHover={{ scale: 1.05, background: "#fff", color: "#000" }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/login')}
              className="px-16 py-7 border-2 border-white text-white font-black uppercase tracking-[0.5em] rounded-2xl shadow-2xl transition-all hover:border-white"
            >
              INITIALIZE LINK
            </motion.button>
          </motion.div>

          <footer className="mt-60 opacity-10 text-[9px] font-mono tracking-[1.5em] uppercase text-center w-full">
            SENTINELSCAN // GLOBAL RECOGNITION TERMINAL // 2026.4.4
          </footer>
        </section>
      </main>
    </div>
  );
}
