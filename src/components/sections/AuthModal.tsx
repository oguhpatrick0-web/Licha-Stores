/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useStore } from '../../store';
import { X, Lock, Mail, User, ShieldCheck, MailCheck } from 'lucide-react';

export default function AuthModal() {
  const { isAuthModalOpen, authMode, setAuthModalOpen, login } = useStore();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [mode, setMode] = useState<'login' | 'register'>(authMode);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [registeredSuccess, setRegisteredSuccess] = useState(false);

  // Sync mode with store when modals opened
  React.useEffect(() => {
    setMode(authMode);
    setErrorMsg(null);
    setRegisteredSuccess(false);
  }, [authMode, isAuthModalOpen]);

  if (!isAuthModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!email.includes('@')) {
      setErrorMsg('Please enter a valid email address');
      return;
    }

    if (password.length < 6) {
      setErrorMsg('Password must be at least 6 characters long');
      return;
    }

    if (mode === 'register') {
      if (!firstName || !lastName) {
        setErrorMsg('Please specify both First and Last names');
        return;
      }
      if (password !== confirmPassword) {
        setErrorMsg('Passwords do not match');
        return;
      }

      // Simulate register
      setRegisteredSuccess(true);
      setTimeout(() => {
        // Automatically transition or log in
        const isAdmin = email.toLowerCase() === 'oguhpatrick0@gmail.com' || email.toLowerCase().includes('admin');
        login({
          id: `usr-${Math.floor(Math.random() * 899) + 100}`,
          email,
          firstName,
          lastName,
          role: isAdmin ? 'admin' : 'customer'
        });
      }, 1500);

    } else {
      // Simulate Login
      const isAdmin = email.toLowerCase() === 'oguhpatrick0@gmail.com' || email.toLowerCase().includes('admin');
      login({
        id: 'usr-804',
        email,
        firstName: firstName || (isAdmin ? 'Patrick' : 'Jane'),
        lastName: lastName || (isAdmin ? 'Oguh' : 'Doe'),
        role: isAdmin ? 'admin' : 'customer'
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" aria-modal="true" role="dialog">
      
      {/* Dark background dim */}
      <div
        id="auth-overlay-backdrop"
        onClick={() => setAuthModalOpen(false)}
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity duration-300 animate-fade-in"
      ></div>

      {/* Styled Centered Dialog */}
      <div className="relative z-10 w-full max-w-md transform rounded-xl border border-slate-100 bg-white/95 backdrop-blur-md p-6 sm:p-8 shadow-2xl transition-all duration-300 animate-scale-in">
        
        {/* Floating Close Button */}
        <button
          id="auth-modal-close-btn"
          onClick={() => setAuthModalOpen(false)}
          className="absolute top-4 right-4 rounded-full p-1 text-slate-400 hover:bg-slate-50 hover:text-slate-700 transition"
        >
          <X size={18} />
        </button>

        {/* LOGO Header */}
        <div className="text-center mb-6">
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-lg bg-[#1A1A18] text-white">
            <span className="font-sans text-xl font-black text-[#C9956A]">L</span>
          </div>
          <h2 className="mt-3 font-sans text-xl font-extrabold tracking-tight text-[#1A1A18]">
            {mode === 'login' ? 'Welcome back to Licha Stores' : 'Create your Licha Stores profile'}
          </h2>
          <p className="font-sans text-xs text-slate-400 mt-1">
            {mode === 'login' ? 'Access your private drops and checkout settings' : 'Sign up to register your delivery address'}
          </p>
        </div>

        {/* Modes Navigation Tabs */}
        {!registeredSuccess && (
          <div className="flex rounded-lg bg-slate-100/80 p-1 mb-6 border border-slate-205">
            <button
              id="auth-tab-login"
              onClick={() => { setMode('login'); setErrorMsg(null); }}
              className={`flex-1 py-1.5 text-center font-sans text-xs font-semibold rounded-md transition cursor-pointer ${
                mode === 'login' ? 'bg-white text-[#1A1A18] shadow-sm' : 'text-slate-550 hover:text-[#1A1A18]'
              }`}
            >
              Sign In
            </button>
            <button
              id="auth-tab-register"
              onClick={() => { setMode('register'); setErrorMsg(null); }}
              className={`flex-1 py-1.5 text-center font-sans text-xs font-semibold rounded-md transition cursor-pointer ${
                mode === 'register' ? 'bg-white text-[#1A1A18] shadow-sm' : 'text-slate-550 hover:text-[#1A1A18]'
              }`}
            >
              Register
            </button>
          </div>
        )}

        {/* Registration Success Simulation Alert */}
        {registeredSuccess ? (
          <div className="flex flex-col items-center justify-center py-8 text-center space-y-3">
            <div className="rounded-full bg-emerald-50 p-4 text-emerald-500 animate-bounce">
              <MailCheck size={32} />
            </div>
            <div>
              <p className="font-sans text-sm font-bold text-emerald-800">Your profile is registered!</p>
              <p className="font-sans text-xs text-slate-400 mt-1">
                Creating secure session token for email: <span className="font-mono text-slate-600">{email}</span>.
              </p>
            </div>
          </div>
        ) : (
          /* Actual Interactive Form */
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Display validation error block */}
            {errorMsg && (
              <div className="rounded-lg bg-rose-50 border border-rose-100 p-3 text-rose-800 text-xs flex items-center gap-2">
                <span className="text-rose-500 text-sm">!</span>
                <p>{errorMsg}</p>
              </div>
            )}

            {/* Split field for Register mode */}
            {mode === 'register' && (
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-mono text-[10px] font-bold text-slate-500 uppercase">First Name</label>
                  <input
                    id="register-input-firstname"
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    required
                    placeholder="Jane"
                    className="w-full rounded-md border border-slate-205 bg-white px-3 py-1.5 font-sans text-xs focus:border-[#C9956A] focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-mono text-[10px] font-bold text-slate-500 uppercase">Last Name</label>
                  <input
                    id="register-input-lastname"
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    required
                    placeholder="Doe"
                    className="w-full rounded-md border border-slate-205 bg-white px-3 py-1.5 font-sans text-xs focus:border-[#C9956A] focus:outline-none"
                  />
                </div>
              </div>
            )}

            {/* Email Address */}
            <div className="space-y-1">
              <label className="font-mono text-[10px] font-bold text-slate-500 uppercase">Email Address</label>
              <div className="relative flex items-center">
                <span className="absolute left-3 text-slate-405"><Mail size={14} /></span>
                <input
                  id="auth-input-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="jane.doe@example.com"
                  className="w-full rounded-md border border-slate-205 bg-white py-1.5 pl-10 pr-3 font-sans text-xs focus:border-[#C9956A] focus:outline-none"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-1">
              <div className="flex justify-between items-baseline">
                <label className="font-mono text-[10px] font-bold text-slate-500 uppercase">Password</label>
                {mode === 'login' && (
                  <a href="#" className="font-mono text-[10px] text-slate-400 hover:text-[#C9956A]">Forgot?</a>
                )}
              </div>
              <div className="relative flex items-center">
                <span className="absolute left-3 text-slate-405"><Lock size={14} /></span>
                <input
                  id="auth-input-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  className="w-full rounded-md border border-slate-205 bg-white py-1.5 pl-10 pr-3 font-mono text-xs focus:border-[#C9956A] focus:outline-none"
                />
              </div>
            </div>

            {/* Confirm Password (Register-only) */}
            {mode === 'register' && (
              <div className="space-y-1">
                <label className="font-mono text-[10px] font-bold text-slate-500 uppercase">Confirm Password</label>
                <div className="relative flex items-center">
                  <span className="absolute left-3 text-slate-405"><Lock size={14} /></span>
                  <input
                    id="register-input-confirm-password"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    placeholder="••••••••"
                    className="w-full rounded-md border border-slate-205 bg-white py-1.5 pl-10 pr-3 font-mono text-xs focus:border-[#C9956A] focus:outline-none"
                  />
                </div>
              </div>
            )}

            {/* Simulated OAuth Integrations */}
            {mode === 'login' && (
              <div className="pt-2">
                <div className="relative flex items-center justify-center my-4">
                  <div className="absolute inset-0 border-t border-slate-100"></div>
                  <span className="relative bg-white px-3 font-mono text-[9px] text-slate-400 uppercase tracking-widest">or login with</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    id="oauth-login-google"
                    type="button"
                    onClick={() => {
                      setEmail('janesmith@gmail.com');
                      setFirstName('Jane');
                      setLastName('Smith');
                      setPassword('secured123');
                    }}
                    className="flex items-center justify-center gap-1.5 rounded-md border border-slate-200 py-1.5 text-xs text-slate-600 hover:bg-slate-50 transition"
                  >
                    <span className="text-red-500 font-bold font-mono">G</span> Google
                  </button>
                  <button
                    id="oauth-login-apple"
                    type="button"
                    onClick={() => {
                      setEmail('appleuser@icloud.com');
                      setFirstName('Alex');
                      setLastName('Apple');
                      setPassword('secured123');
                    }}
                    className="flex items-center justify-center gap-1.5 rounded-md border border-slate-200 py-1.5 text-xs text-slate-600 hover:bg-slate-50 transition"
                  >
                    <span className="text-black font-bold font-mono"></span> Apple
                  </button>
                </div>
              </div>
            )}

            {/* Primary Action Button */}
            <button
              id="auth-submit-btn"
              type="submit"
              className="mt-6 flex w-full items-center justify-center rounded-lg bg-[#1A1A18] hover:bg-[#C9956A] py-2.5 text-center font-sans text-xs font-bold uppercase tracking-wider text-white shadow-lg transition duration-200 cursor-pointer"
            >
              {mode === 'login' ? 'Authorize Session' : 'Generate Profile'}
            </button>

            <div className="pt-2 flex items-center justify-center gap-1.5 font-mono text-[9px] text-slate-400">
              <ShieldCheck size={11} className="text-[#C9956A]" />
              <span>TLS 1.3 Certified Encrypted Transport Layer.</span>
            </div>

          </form>
        )}

      </div>
    </div>
  );
}
