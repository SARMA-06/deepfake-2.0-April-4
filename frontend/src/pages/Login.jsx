import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Lock, Eye, EyeOff } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

/* ─── X (Twitter) Icon ───────────────────────────────────── */
const XIcon = () => (
  <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const GoogleIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);

export default function Login() {
  const navigate = useNavigate();
  const [step, setStep] = useState('email'); // 'email' | 'password'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);

  const handleEmailNext = (e) => {
    e.preventDefault();
    if (!email) return;
    setStep('password');
  };

  const handleSignIn = (e) => {
    e.preventDefault();
    const name = email.split('@')[0] || 'User';
    localStorage.setItem('trustlive_username', name);
    localStorage.setItem('trustlive_email', email);
    localStorage.setItem('trustlive_country', 'US');
    localStorage.setItem('trustlive_region', 'Global Sector');
    localStorage.setItem('trustlive_language', 'English');
    navigate('/region');
  };

  const handleGoogleAuth = () => {
    localStorage.setItem('trustlive_username', 'Sathish Kumar');
    localStorage.setItem('trustlive_email', 'sathish@google.com');
    localStorage.setItem('trustlive_country', 'India');
    localStorage.setItem('trustlive_region', 'Tamil Nadu');
    localStorage.setItem('trustlive_language', 'Tamil');
    navigate('/region');
  };

  const handleXAuth = () => {
    localStorage.setItem('trustlive_username', 'Agent X');
    localStorage.setItem('trustlive_email', 'agent@x.com');
    localStorage.setItem('trustlive_country', 'US');
    localStorage.setItem('trustlive_region', 'Global Sector');
    localStorage.setItem('trustlive_language', 'English');
    navigate('/region');
  };

  return (
    <div className="min-h-screen bg-[#02040a] flex items-center justify-center p-4 relative overflow-hidden">
      {/* ── Same globe background as landing page ── */}
      <div
        className="fixed inset-0 z-0 opacity-40"
        style={{
          backgroundImage: 'url("/images/nasa.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'grayscale(20%) contrast(110%) brightness(0.6)',
        }}
      />
      {/* Gradient Overlays — same as landing page */}
      <div className="fixed inset-0 z-0 bg-gradient-to-b from-black via-transparent to-black" />
      <div className="fixed inset-0 z-0 bg-[radial-gradient(circle_at_20%_50%,rgba(0,180,216,0.1),transparent_70%)]" />

      {/* ─ Card ─────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-sm"
      >
        {/* Top green/teal glow blob */}
        <div
          className="absolute -top-16 left-1/2 -translate-x-1/2 w-64 h-32 rounded-full blur-3xl pointer-events-none"
          style={{ background: 'radial-gradient(ellipse, rgba(16,185,129,0.35) 0%, rgba(0,180,216,0.15) 60%, transparent 100%)' }}
        />

        {/* Glass card */}
        <div
          className="relative rounded-3xl overflow-hidden p-8"
          style={{
            background: 'linear-gradient(160deg, rgba(30,32,40,0.95) 0%, rgba(12,14,20,0.98) 100%)',
            border: '1px solid rgba(255,255,255,0.08)',
            boxShadow: '0 0 0 1px rgba(255,255,255,0.04), 0 30px 80px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.08)',
            backdropFilter: 'blur(40px)',
          }}
        >
          {/* Inner top sheen */}
          <div
            className="absolute inset-x-0 top-0 h-px"
            style={{ background: 'linear-gradient(to right, transparent, rgba(16,185,129,0.4), rgba(0,180,216,0.3), transparent)' }}
          />

          {/* ─ Header ────────────────────────────────────────── */}
          <div className="mb-7">
            <h1 className="text-[1.85rem] font-bold text-white mb-1.5 tracking-tight">
              {isSignUp ? 'Create account' : 'Welcome back'}
            </h1>
            <p className="text-sm text-gray-500">
              {isSignUp ? 'Start your intelligence session' : 'Sign in to your account'}
            </p>
          </div>

          {/* ─ Form ──────────────────────────────────────────── */}
          <form onSubmit={step === 'email' ? handleEmailNext : handleSignIn} className="space-y-3 mb-5">
            {/* Email field */}
            <div
              className="relative flex items-center rounded-xl overflow-hidden"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <div className="flex flex-col flex-1 px-4 py-2.5">
                <label className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-0.5">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="you@sentinelscan.gov"
                  required
                  className="bg-transparent text-sm text-white placeholder-gray-600 outline-none w-full"
                />
              </div>
              {/* Teal arrow button (shows on email step) */}
              <AnimatePresence>
                {step === 'email' && (
                  <motion.button
                    type="submit"
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.7, opacity: 0 }}
                    className="flex-shrink-0 w-10 h-10 m-1.5 rounded-xl flex items-center justify-center transition-all duration-200"
                    style={{
                      background: 'linear-gradient(135deg, #10b981, #00b4d8)',
                      boxShadow: '0 0 20px rgba(16,185,129,0.4)',
                    }}
                    onMouseEnter={e => e.currentTarget.style.filter = 'brightness(1.15)'}
                    onMouseLeave={e => e.currentTarget.style.filter = 'brightness(1)'}
                  >
                    <ArrowRight className="w-4 h-4 text-white stroke-[2.5]" />
                  </motion.button>
                )}
              </AnimatePresence>
            </div>

            {/* Password field (appears on step 2) */}
            <AnimatePresence>
              {step === 'password' && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className="overflow-hidden"
                >
                  <div
                    className="relative flex items-center rounded-xl overflow-hidden mt-3"
                    style={{
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.08)',
                    }}
                  >
                    <Lock className="w-4 h-4 text-gray-600 ml-4 flex-shrink-0" />
                    <div className="flex flex-col flex-1 px-3 py-2.5">
                      <label className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-0.5">Password</label>
                      <input
                        type={showPass ? 'text' : 'password'}
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        placeholder="••••••••••"
                        required
                        className="bg-transparent text-sm text-white placeholder-gray-600 outline-none w-full"
                      />
                    </div>
                    <button type="button" onClick={() => setShowPass(v => !v)} className="p-3 text-gray-600 hover:text-gray-300 transition-colors">
                      {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>

                  {/* Sign in button */}
                  <motion.button
                    type="submit"
                    whileTap={{ scale: 0.97 }}
                    className="w-full py-3.5 mt-3 rounded-xl font-bold text-sm text-white relative overflow-hidden"
                    style={{
                      background: 'linear-gradient(135deg, #10b981, #00b4d8)',
                      boxShadow: '0 0 30px rgba(16,185,129,0.25)',
                    }}
                  >
                    {isSignUp ? 'Create Account' : 'Sign In'} →
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </form>

          {/* ─ OR divider ─────────────────────────────────────── */}
          <div className="flex items-center gap-4 mb-4">
            <div className="h-px flex-1" style={{ background: 'rgba(255,255,255,0.07)' }} />
            <span className="text-[11px] text-gray-600 uppercase tracking-widest font-bold">or</span>
            <div className="h-px flex-1" style={{ background: 'rgba(255,255,255,0.07)' }} />
          </div>

          {/* ─ Social buttons ─────────────────────────────────── */}
          <div className="space-y-2.5 mb-6">
            {/* Google */}
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={handleGoogleAuth}
              className="w-full flex items-center justify-between px-4 py-3.5 rounded-xl transition-all duration-200 group"
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.07)',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; }}
            >
              <div className="flex items-center gap-3">
                <GoogleIcon />
                <span className="text-sm font-medium text-gray-200">Continue with Google</span>
              </div>
              <ArrowRight className="w-4 h-4 text-gray-600 group-hover:text-gray-300 transition-colors group-hover:translate-x-0.5 transition-transform duration-200" />
            </motion.button>

            {/* X */}
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={handleXAuth}
              className="w-full flex items-center justify-between px-4 py-3.5 rounded-xl transition-all duration-200 group"
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.07)',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; }}
            >
              <div className="flex items-center gap-3">
                <XIcon />
                <span className="text-sm font-medium text-gray-200">Continue with X</span>
              </div>
              <ArrowRight className="w-4 h-4 text-gray-600 group-hover:text-gray-300 transition-colors group-hover:translate-x-0.5 transition-transform duration-200" />
            </motion.button>
          </div>

          {/* ─ Footer link ────────────────────────────────────── */}
          <p className="text-center text-[13px] text-gray-600">
            {isSignUp ? 'Already have an account? ' : "Don't have an account? "}
            <button
              onClick={() => { setIsSignUp(v => !v); setStep('email'); }}
              className="font-semibold text-white hover:text-emerald-400 transition-colors"
            >
              {isSignUp ? 'Sign in' : 'Sign up'}
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
