import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Lock, Mail, ChevronRight, User, AlertCircle, ArrowLeft, Chrome, Sparkles } from 'lucide-react';

interface AuthGateProps {
  onSuccess: (userData: { email: string; name: string; avatarSeed: string }) => void;
  onBack: () => void;
}

export default function AuthGate({ onSuccess, onBack }: AuthGateProps) {
  // Authentication method tab states: null (initial choice), 'google' or 'email'
  const [authMethod, setAuthMethod] = useState<'google' | 'email' | null>(null);
  
  // Form states
  const [email, setEmail] = useState('shafeev608@gmail.com');
  const [name, setName] = useState('Shafeev');
  const [password, setPassword] = useState('••••••••••••');
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState(false);

  // Custom Google input details
  const [customGoogleName, setCustomGoogleName] = useState('');
  const [customGoogleEmail, setCustomGoogleEmail] = useState('');
  const [isAddingCustomGoogle, setIsAddingCustomGoogle] = useState(false);

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !name) {
      setError('Name and email parameters are required to connect your profile.');
      return;
    }
    
    setLoading(true);
    setError('');

    setTimeout(() => {
      onSuccess({
        email,
        name,
        avatarSeed: name === 'Shafeev' ? '1' : '5' 
      });
      setLoading(false);
    }, 1200);
  };

  const handleGoogleSelect = (gName: string, gEmail: string, presetSeed: string) => {
    setLoading(true);
    setError('');
    
    setTimeout(() => {
      onSuccess({
        email: gEmail,
        name: gName,
        avatarSeed: presetSeed
      });
      setLoading(false);
    }, 1100);
  };

  const handleCustomGoogleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customGoogleName || !customGoogleEmail) {
      setError('Please provide Google profile name and email coordinates.');
      return;
    }
    if (!customGoogleEmail.includes('@')) {
      setError('Enter a valid email structure containing @ symbol.');
      return;
    }

    setLoading(true);
    setError('');

    setTimeout(() => {
      onSuccess({
        email: customGoogleEmail,
        name: customGoogleName,
        avatarSeed: '3' // default avatar
      });
      setLoading(false);
    }, 1100);
  };

  return (
    <div className="relative min-h-screen bg-slate-50 text-slate-800 flex flex-col justify-center items-center px-4 py-12 font-sans select-none">
      
      {/* Decorative Brand Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] bg-amber-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0d3b6603_1px,transparent_1px),linear-gradient(to_bottom,#0d3b6603_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      {/* Global Persistently Intuitive Back Trigger to exit authorization gateway */}
      <div className="absolute top-6 left-6">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-wider text-[#0D3B66] hover:text-[#14B8C7] transition-all py-2.5 px-4 border border-slate-205 rounded-lg bg-white shadow-sm hover:shadow cursor-pointer active:scale-95"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Exit Gate</span>
        </button>
      </div>

      {/* Modern NextAuth Authenticate Container Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="w-full max-w-md bg-white border border-slate-200/90 shadow-xl p-8 rounded-2xl relative overflow-hidden"
      >
        {/* Glow color accent bar */}
        <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#0D3B66] via-[#14B8C7] to-amber-500 animate-pulse" />

        {/* Brand header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-8">
          <div className="flex items-center space-x-2 justify-center">
            <div className="h-8.5 w-8.5 rounded bg-[#0D3B66] flex items-center justify-center shadow-md shadow-[#0D3B66]/20">
              <Shield className="h-4.5 w-4.5 text-cyan-405 stroke-[2.5]" />
            </div>
            <span className="font-display text-lg font-black tracking-tight text-[#0D3B66] uppercase">
              BUILD<span className="text-cyan-500 font-extrabold">IN</span>
            </span>
            <Sparkles className="h-4 w-4 text-amber-500 shrink-0" />
          </div>
          <div>
            <h2 className="font-display text-xl font-black tracking-tight text-[#0D3B66] uppercase">Identity Verification</h2>
            <p className="text-xs text-slate-500 mt-1 max-w-xs font-light">
              Build-In secure portal connection. Connect an authorized provider session.
            </p>
          </div>
        </div>

        {error && (
          <div className="mb-5 p-3 px-4 bg-red-50 border border-red-200 rounded-lg flex items-start space-x-2 text-xs text-red-650">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-red-500" />
            <span className="font-medium">{error}</span>
          </div>
        )}

        <AnimatePresence mode="wait">
          {loading ? (
            /* SECURE LOADING SEQUENCER */
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-12 flex flex-col items-center justify-center space-y-4"
            >
              <div className="relative">
                <svg className="animate-spin h-10 w-10 text-cyan-500" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="#0D3B66" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <Lock className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-4 w-4 text-[#0D3B66]" />
              </div>
              <div className="text-center space-y-1">
                <span className="text-[9px] font-mono uppercase font-bold text-slate-400 tracking-widest block">authorizing token</span>
                <span className="text-xs font-black text-cyan-600 block animate-pulse">RESTORING PROFILE PROTOCOLS...</span>
              </div>
            </motion.div>
          ) : authMethod === null ? (
            /* MODERN LOGIN ENTRY (NEXTAUTH.JS FEEL) */
            <motion.div
              key="method-selectors"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4 py-2"
            >
              {/* Continue with Google */}
              <button
                type="button"
                onClick={() => setAuthMethod('google')}
                className="w-full py-3.5 bg-white border border-slate-200 hover:border-cyan-500 hover:bg-slate-50 text-slate-800 font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center space-x-3 shadow-sm hover:shadow-md group active:scale-[0.98]"
              >
                <Chrome className="h-5 w-5 text-red-500 group-hover:animate-bounce" />
                <span className="text-xs font-black uppercase tracking-wider text-[#0D3B66]">Continue with Google</span>
              </button>

              {/* Continue with Email */}
              <button
                type="button"
                onClick={() => setAuthMethod('email')}
                className="w-full py-3.5 bg-[#0D3B66] hover:bg-slate-800 text-white font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center space-x-3 shadow hover:shadow-lg active:scale-[0.98]"
              >
                <Mail className="h-5 w-5 text-cyan-400" />
                <span className="text-xs font-black uppercase tracking-wider text-slate-100">Continue with Email</span>
              </button>

              <div className="pt-4 text-center">
                <span className="text-[10px] font-mono text-slate-400 block tracking-tight">
                  OAuth development mode enabled. Choose Google for direct account pre-seeds!
                </span>
              </div>
            </motion.div>
          ) : authMethod === 'google' ? (
            /* DETAILED GOOGLE PROTOCOL WIDGET */
            <motion.div
              key="google-flow"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              {!isAddingCustomGoogle ? (
                <div className="space-y-3">
                  <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-lg border border-slate-100 mb-2">
                    <span className="text-[9px] font-black uppercase text-slate-505 font-mono tracking-wider">Simulated Google SSO Accounts</span>
                    <button
                      onClick={() => setAuthMethod(null)}
                      className="text-[9px] font-bold text-cyan-600 hover:underline uppercase"
                    >
                      Change Mode
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {/* Presaved simulator accounts */}
                    <button
                      type="button"
                      onClick={() => handleGoogleSelect('Shafeev', 'shafeev608@gmail.com', '1')}
                      className="w-full text-left p-3.5 rounded-xl bg-slate-50 hover:bg-cyan-50/50 border border-slate-250/70 hover:border-cyan-400 transition-all flex items-center justify-between cursor-pointer group"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="h-8 w-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-sm shadow-sm">
                          💻
                        </div>
                        <div>
                          <span className="text-xs font-black text-slate-800 block group-hover:text-cyan-600 transition-colors">Shafeev</span>
                          <span className="text-[10px] text-slate-500 font-mono">shafeev608@gmail.com</span>
                        </div>
                      </div>
                      <span className="text-[8px] bg-cyan-100 text-cyan-705 px-2 py-0.5 rounded font-black uppercase tracking-wider font-mono">
                        Active Account
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleGoogleSelect('Sarah Chen', 'sarah.chen@ai-studio.net', '2')}
                      className="w-full text-left p-3.5 rounded-xl bg-slate-50 hover:bg-cyan-50/50 border border-slate-250/70 hover:border-cyan-400 transition-all flex items-center justify-between cursor-pointer group"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="h-8 w-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-sm shadow-sm">
                          🤖
                        </div>
                        <div>
                          <span className="text-xs font-black text-slate-800 block group-hover:text-cyan-600 transition-colors">Sarah Chen</span>
                          <span className="text-[10px] text-slate-500 font-mono">sarah.chen@ai-studio.net</span>
                        </div>
                      </div>
                      <span className="text-[8px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded font-bold uppercase tracking-wider font-mono">
                        SSO Linked
                      </span>
                    </button>
                  </div>

                  <div className="pt-3 text-center flex flex-col space-y-1">
                    <button
                      type="button"
                      onClick={() => setIsAddingCustomGoogle(true)}
                      className="text-[10px] font-black text-cyan-600 hover:text-cyan-500 uppercase tracking-widest cursor-pointer hover:underline"
                    >
                      Connect alternative Google user account
                    </button>
                  </div>
                </div>
              ) : (
                /* Custom Google Detail Form */
                <form onSubmit={handleCustomGoogleSubmit} className="space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <span className="text-[9px] font-black uppercase tracking-wider text-slate-400 font-mono">Custom SSO parameters:</span>
                    <button
                      type="button"
                      onClick={() => setIsAddingCustomGoogle(false)}
                      className="text-[9px] font-black text-cyan-600 hover:underline uppercase"
                    >
                      &lt; Back to list
                    </button>
                  </div>

                  <div className="space-y-1.5 text-left">
                    <label className="block text-[9px] font-bold uppercase text-[#0D3B66] tracking-wider">Google Profile Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                      <input
                        type="text"
                        placeholder="e.g. Liam Johnson"
                        value={customGoogleName}
                        onChange={(e) => setCustomGoogleName(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-250 focus:border-cyan-500 rounded-lg text-xs text-slate-800 outline-none font-medium placeholder-slate-400"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5 text-left">
                    <label className="block text-[9px] font-bold uppercase text-[#0D3B66] tracking-wider">Google Member Email</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                      <input
                        type="email"
                        placeholder="liam.j@gmail.com"
                        value={customGoogleEmail}
                        onChange={(e) => setCustomGoogleEmail(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-250 focus:border-cyan-500 rounded-lg text-xs text-slate-800 outline-none font-mono placeholder-slate-400"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-[#0D3B66] hover:bg-slate-800 text-white font-black rounded-lg text-[10px] uppercase tracking-widest flex items-center justify-center space-x-2 cursor-pointer shadow active:scale-95 transition-all"
                  >
                    <Chrome className="h-4 w-4 text-cyan-400" />
                    <span>Authorize Custom Google Connection</span>
                  </button>
                </form>
              )}
            </motion.div>
          ) : (
            /* EMAIL SIGN IN SCREEN */
            <motion.div
              key="email-flow"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <form onSubmit={handleEmailSubmit} className="space-y-3.5 text-left">
                <div className="flex justify-between items-center bg-slate-50 p-2 rounded-lg border border-slate-100 mb-2">
                  <span className="text-[9px] font-black uppercase text-slate-505 font-mono tracking-wider">Connect with standard Email</span>
                  <button
                    type="button"
                    onClick={() => setAuthMethod(null)}
                    className="text-[9px] font-bold text-cyan-600 hover:underline uppercase"
                  >
                    Change Mode
                  </button>
                </div>

                <div className="space-y-1">
                  <label className="block text-[9px] font-black uppercase text-[#0D3B66] tracking-widest">
                    Your Name Coordinate
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input
                      id="auth-name-input"
                      type="text"
                      placeholder="Your Name"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        setError('');
                      }}
                      className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-250 focus:border-[#14B8C7] focus:ring-1 focus:ring-[#14B8C7]/20 rounded-lg text-xs text-slate-805 outline-none font-sans font-medium"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-[9px] font-black uppercase text-[#0D3B66] tracking-widest">
                    Email Identifier Contact
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input
                      id="auth-email-input"
                      type="email"
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setError('');
                      }}
                      className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-250 focus:border-[#14B8C7] focus:ring-1 focus:ring-[#14B8C7]/20 rounded-lg text-xs text-slate-805 outline-none font-mono"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-[9px] font-black uppercase text-[#0D3B66] tracking-widest">
                    Security Biometric Key/Passphrase
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input
                      id="auth-password-input"
                      type="password"
                      placeholder="Security Credentials"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-250 focus:border-[#14B8C7] focus:ring-1 focus:ring-[#14B8C7]/20 rounded-lg text-xs text-slate-805 outline-none font-mono"
                    />
                  </div>
                </div>

                <div className="pt-3">
                  <button
                    id="auth-submit-btn"
                    type="submit"
                    className="w-full py-3.5 bg-[#0D3B66] hover:bg-slate-800 text-white font-black text-[10px] uppercase tracking-widest rounded-lg flex items-center justify-center space-x-1.5 transition-all cursor-pointer shadow"
                  >
                    <span>Connect Profile Session</span>
                    <ChevronRight className="h-4 w-4 text-cyan-405" />
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Secure connection details */}
        <div className="mt-8 pt-4 border-t border-slate-100 text-center">
          <span className="text-[9px] font-mono text-slate-400 flex items-center justify-center space-x-1 select-none">
            <Lock className="h-3 w-3 text-cyan-505" />
            <span>SECURED WITH ADVANCED VERIFICATION STANDARDS</span>
          </span>
        </div>

      </motion.div>

    </div>
  );
}
