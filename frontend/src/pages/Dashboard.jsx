import React, { useRef, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  UploadCloud, Monitor, MessageSquare,
  Activity, Zap, PhoneCall,
  Users, HardDrive, CheckCircle, Radio, ArrowRight,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '../components/Header';

/* ─── Background ─────────────────────────────────────────── */
const GridBackground = () => (
  <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
    <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 120% 80% at 50% 0%, #0c1128 0%, #020409 70%)' }} />
    <svg className="absolute inset-0 w-full h-full opacity-[0.05]" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="pg" width="56" height="56" patternUnits="userSpaceOnUse">
          <path d="M 56 0 L 0 0 0 56" fill="none" stroke="#00b4d8" strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#pg)" />
    </svg>
    <div className="absolute top-0 left-1/3 w-[700px] h-[500px] rounded-full blur-[160px] opacity-[0.07]" style={{ background: '#7c3aed' }} />
    <div className="absolute bottom-0 right-1/4 w-[500px] h-[400px] rounded-full blur-[140px] opacity-[0.06]" style={{ background: '#00b4d8' }} />
  </div>
);

/* ─── Live ticker ─────────────────────────────────────────── */
const LiveTicker = () => {
  const [tick, setTick] = useState(0);
  useEffect(() => { const id = setInterval(() => setTick(t => t + 1), 2500); return () => clearInterval(id); }, []);
  const items = ['GLOBAL_NEXUS: ACTIVE', 'THREAT_SCAN: RUNNING', 'AI_MODELS: LOADED', 'SOAR_READY: TRUE'];
  return (
    <div className="flex items-center gap-2 overflow-hidden">
      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse flex-shrink-0" />
      <AnimatePresence mode="wait">
        <motion.span key={tick} initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -10, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="text-[9px] font-mono text-emerald-400 uppercase tracking-[0.3em] whitespace-nowrap"
        >{items[tick % items.length]}</motion.span>
      </AnimatePresence>
    </div>
  );
};

/* ─── Hero title ─────────────────────────────────────────── */
const HeroTitle = () => (
  <div className="w-full flex flex-col lg:flex-row items-start lg:items-end justify-between gap-6 py-10 px-2 border-b border-white/5 mb-12">
    <div>
      <div className="flex items-center gap-3 mb-5">
        <div className="px-3 py-1 rounded-full border border-cyber-blue/30 bg-cyber-blue/5 flex items-center gap-2">
          <Radio className="w-3 h-3 text-cyber-blue" />
          <span className="text-[9px] font-black uppercase tracking-[0.4em] text-cyber-blue">Command Center</span>
        </div>
        <div className="h-px w-16 bg-gradient-to-r from-cyber-blue/40 to-transparent" />
        <LiveTicker />
      </div>
      <h1 className="text-[4.5rem] md:text-[6rem] font-black tracking-tighter leading-none mb-3 select-none">
        <span className="bg-clip-text text-transparent bg-gradient-to-b from-white via-slate-100 to-slate-400">Sentinel</span>
        <span className="bg-clip-text text-transparent bg-gradient-to-b from-cyan-300 to-blue-600">Scan</span>
      </h1>
      <div className="flex items-center gap-3">
        <div className="h-px w-8 bg-white/20" />
        <p className="text-[11px] tracking-[0.5em] text-gray-500 uppercase font-bold">Real-Time AI Threat Intelligence Command</p>
      </div>
    </div>
    <div className="flex items-center gap-6 flex-shrink-0">
      {[
        { label: 'Teams Online', value: '3 / 3', color: '#10b981' },
        { label: 'AI Models', value: '12 Active', color: '#a78bfa' },
        { label: 'Uptime', value: '99.97%', color: '#00b4d8' },
      ].map((s, i) => (
        <div key={i} className="text-right">
          <div className="text-xl font-black" style={{ color: s.color }}>{s.value}</div>
          <div className="text-[9px] text-gray-500 uppercase tracking-widest font-bold">{s.label}</div>
        </div>
      ))}
    </div>
  </div>
);

/* ─── Decorative 3D shape (top-right of card) ───────────── */
const DecorShape = ({ accent, glow }) => (
  <div className="absolute top-0 right-0 w-40 h-40 overflow-hidden rounded-tr-2xl pointer-events-none">
    {/* Large rotated square */}
    <div
      className="absolute"
      style={{
        width: 110, height: 110,
        top: -30, right: -30,
        background: `linear-gradient(135deg, ${accent}22, ${accent}08, transparent)`,
        border: `1px solid ${accent}30`,
        borderRadius: 20,
        transform: 'rotate(20deg)',
        boxShadow: `0 0 40px ${glow}`,
      }}
    />
    {/* Smaller inner square */}
    <div
      className="absolute"
      style={{
        width: 70, height: 70,
        top: 5, right: 5,
        background: `linear-gradient(135deg, ${accent}18, transparent)`,
        border: `1px solid ${accent}25`,
        borderRadius: 14,
        transform: 'rotate(15deg)',
      }}
    />
    {/* Tiny accent square */}
    <div
      className="absolute"
      style={{
        width: 30, height: 30,
        top: 28, right: 28,
        background: `linear-gradient(135deg, ${accent}40, ${accent}15)`,
        borderRadius: 8,
        transform: 'rotate(10deg)',
        boxShadow: `0 0 20px ${glow}`,
      }}
    />
  </div>
);

/* ─── Card configs ───────────────────────────────────────── */
const CARDS = {
  'amber-500': {
    accent: '#f59e0b',
    glow: 'rgba(245,158,11,0.3)',
    glowSoft: 'rgba(245,158,11,0.1)',
    cardBg: 'linear-gradient(160deg,#111008 0%,#080603 100%)',
    iconBg: 'linear-gradient(135deg,#3a2800,#111000)',
    btn: 'outline',
    btnColor: '#f59e0b',
    stat1: { icon: Users, label: '3 analysts available' },
    stat2: { icon: HardDrive, label: '500GB evidence storage' },
    includes: null,
    badge: null,
    features: [
      { text: 'Deepfake Video Analysis', pill: null },
      { text: 'Metadata & Origin Tracking', pill: null },
      { text: 'Frame-by-Frame Audit', pill: null },
    ],
  },
  'white': {
    accent: '#a78bfa',
    glow: 'rgba(139,92,246,0.45)',
    glowSoft: 'rgba(139,92,246,0.15)',
    cardBg: 'linear-gradient(160deg,#1e1340 0%,#120c2a 50%,#07040f 100%)',
    iconBg: 'linear-gradient(135deg,#4c1d95,#1e0f43)',
    btn: 'solid',
    btnColor: '#7c3aed',
    stat1: { icon: Users, label: '6 analysts available' },
    stat2: { icon: HardDrive, label: '2TB live stream buffer' },
    includes: 'YELLOW TEAM +',
    badge: 'Most Powerful',
    features: [
      { text: 'Real-Time Desktop Monitoring', pill: 'AI-based' },
      { text: 'Neural Authenticity Scan', pill: null },
      { text: 'Immediate Threat Isolation', pill: null },
    ],
  },
  'cyber-blue': {
    accent: '#00b4d8',
    glow: 'rgba(0,180,216,0.3)',
    glowSoft: 'rgba(0,180,216,0.1)',
    cardBg: 'linear-gradient(160deg,#050e14 0%,#030a0d 100%)',
    iconBg: 'linear-gradient(135deg,#003d4d,#010d11)',
    btn: 'outline',
    btnColor: '#00b4d8',
    stat1: { icon: Users, label: 'Unlimited detections' },
    stat2: { icon: HardDrive, label: '1TB+ audio archive' },
    includes: 'YELLOW + WHITE +',
    badge: null,
    features: [
      { text: 'Voice Clone Detection', pill: null },
      { text: 'Synthetic Speech Analysis', pill: 'AI-based' },
      { text: 'Plagiarism Checker (Text & Audio)', pill: null },
    ],
  },
};

/* ─── TeamPanel ──────────────────────────────────────────── */
const TeamPanel = ({ title, subtitle, icon: Icon, color, path, actionText, actionIcon: ActionIcon, isCenter = false }) => {
  const navigate = useNavigate();
  const cfg = CARDS[color] || CARDS['white'];

  return (
    <motion.div
      onClick={() => navigate(path)}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: isCenter ? -18 : 0 }}
      transition={{ type: 'spring', stiffness: 180, damping: 22, delay: isCenter ? 0.1 : 0 }}
      whileHover={{ y: isCenter ? -26 : -10, scale: 1.02 }}
      style={{ flex: 1, cursor: 'pointer', position: 'relative', zIndex: isCenter ? 10 : 1 }}
    >
      {/* Glow behind card */}
      <div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at 50% -10%, ${cfg.glow}, transparent 70%)`,
          filter: 'blur(20px)',
          transform: 'scale(1.05)',
        }}
      />

      <div
        className="relative flex flex-col h-full rounded-2xl overflow-hidden transition-all duration-500"
        style={{
          background: cfg.cardBg,
          border: `1px solid ${isCenter ? cfg.accent + '44' : 'rgba(255,255,255,0.07)'}`,
          boxShadow: isCenter
            ? `0 0 60px -10px ${cfg.glow}, 0 30px 80px -20px ${cfg.glow}`
            : '0 4px 30px rgba(0,0,0,0.6)',
        }}
      >
        {/* ── Decorative 3D shape top-right ── */}
        <DecorShape accent={cfg.accent} glow={cfg.glow} />

        {/* ── Badge top-right ── */}
        {cfg.badge && (
          <div
            className="absolute top-4 right-4 z-20 text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full"
            style={{ background: cfg.accent, color: '#000' }}
          >
            {cfg.badge}
          </div>
        )}

        {/* ── Card content ── */}
        <div className="relative z-10 flex flex-col h-full p-6">
          {/* ── Icon circle ── */}
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center mb-5 relative flex-shrink-0"
            style={{
              background: cfg.iconBg,
              border: `1px solid ${cfg.accent}44`,
              boxShadow: `0 0 24px ${cfg.glowSoft}`,
            }}
          >
            <Icon className="w-7 h-7" style={{ color: cfg.accent }} />
            {isCenter && (
              <motion.div
                animate={{ scale: [1, 1.8, 1], opacity: [0.4, 0, 0.4] }}
                transition={{ duration: 2.5, repeat: Infinity }}
                className="absolute inset-0 rounded-full"
                style={{ background: cfg.glow }}
              />
            )}
          </div>

          {/* ── Title & desc ── */}
          <h2 className="text-2xl font-bold text-white mb-2 leading-tight">{title}</h2>
          <p className="text-sm text-gray-400 mb-5 leading-relaxed">{subtitle}. Advanced threat detection and real-time AI analysis.</p>

          {/* ── Action button ── */}
          {cfg.btn === 'solid' ? (
            <motion.button
              whileTap={{ scale: 0.97 }}
              className="w-full py-3.5 rounded-xl font-bold text-sm mb-5 relative overflow-hidden group/btn transition-all duration-300"
              style={{ background: cfg.btnColor, color: '#fff' }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = `0 0 30px ${cfg.glow}`; e.currentTarget.style.filter = 'brightness(1.1)'; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.filter = 'brightness(1)'; }}
            >
              <div className="absolute inset-0 bg-white/20 translate-x-[-110%] group-hover/btn:translate-x-[110%] transition-transform duration-500" />
              <span className="relative">{actionText}</span>
            </motion.button>
          ) : (
            <motion.button
              whileTap={{ scale: 0.97 }}
              className="w-full py-3.5 rounded-xl font-bold text-sm mb-5 transition-all duration-300"
              style={{
                background: 'transparent',
                border: `1px solid ${cfg.accent}55`,
                color: cfg.btnColor,
              }}
              onMouseEnter={e => { e.currentTarget.style.background = cfg.glowSoft; e.currentTarget.style.borderColor = cfg.accent; e.currentTarget.style.boxShadow = `0 0 20px ${cfg.glow}`; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = `${cfg.accent}55`; e.currentTarget.style.boxShadow = 'none'; }}
            >
              {actionText}
            </motion.button>
          )}

          {/* ── Stat rows ── */}
          <div className="flex flex-col gap-2.5 mb-5">
            <div className="flex items-center gap-2.5">
              <cfg.stat1.icon className="w-4 h-4 flex-shrink-0" style={{ color: cfg.accent, opacity: 0.7 }} />
              <span className="text-sm text-gray-300">{cfg.stat1.label}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <cfg.stat2.icon className="w-4 h-4 flex-shrink-0" style={{ color: cfg.accent, opacity: 0.7 }} />
              <span className="text-sm text-gray-300">{cfg.stat2.label}</span>
            </div>
          </div>

          {/* ── Includes label ── */}
          {cfg.includes && (
            <div
              className="text-[8px] font-black uppercase tracking-[0.3em] mb-4 pb-4"
              style={{
                color: cfg.accent,
                opacity: 0.5,
                borderBottom: `1px solid ${cfg.accent}22`,
              }}
            >
              {cfg.includes}
            </div>
          )}
          {!cfg.includes && (
            <div
              className="mb-4 pb-4"
              style={{ borderBottom: `1px solid rgba(255,255,255,0.05)` }}
            />
          )}

          {/* ── Feature list ── */}
          <div className="flex flex-col gap-3 flex-1">
            {CARDS[color]?.features.map((f, i) => (
              <div key={i} className="flex items-center gap-2.5">
                <CheckCircle className="w-4 h-4 flex-shrink-0" style={{ color: cfg.accent }} />
                <span className="text-sm text-gray-300">{f.text}</span>
                {f.pill && (
                  <span
                    className="text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full ml-1"
                    style={{ background: cfg.glowSoft, color: cfg.accent, border: `1px solid ${cfg.accent}33` }}
                  >
                    {f.pill}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

/* ─── Dashboard Page ──────────────────────────────────────── */
export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[#02040a] text-white flex flex-col overflow-hidden relative">
      <GridBackground />
      <div className="relative z-10 flex flex-col min-h-screen">
        <Header />
        <main className="flex-1 px-6 md:px-12 max-w-[1700px] mx-auto w-full flex flex-col">
          <HeroTitle />
          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-12 items-start">
            <TeamPanel title="Yellow Team" subtitle="Forensic Diagnostic Facility" icon={UploadCloud} color="amber-500" path="/yellow-team" actionText="Enter Facility" actionIcon={Activity} />
            <TeamPanel title="White Team" subtitle="Live Desktop Vision Terminal" icon={Monitor} color="white" path="/white-team" actionText="Initialize Scan" actionIcon={Zap} isCenter />
            <TeamPanel title="Blue Team" subtitle="Acoustic & Text Interceptor" icon={MessageSquare} color="cyber-blue" path="/blue-team" actionText="Connect Terminal" actionIcon={PhoneCall} />
          </div>
        </main>
        <footer className="py-6 text-center opacity-10 text-[9px] font-mono tracking-[1.5em] uppercase border-t border-white/5">
          SENTINELSCAN FORENSIC TERMINAL [MATRIX MODE ACTIVE]
        </footer>
      </div>
    </div>
  );
}
