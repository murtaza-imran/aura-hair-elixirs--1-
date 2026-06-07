/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Mail, Lock, User as UserIcon, ShieldCheck, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Auth() {
  const { loginUser, registerUser } = useApp();
  const [isLogin, setIsLogin] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validateForm = () => {
    const tempErrors: { [key: string]: string } = {};

    if (!email) {
      tempErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      tempErrors.email = 'Please provide a valid email format';
    }

    if (!password) {
      tempErrors.password = 'Password is required';
    } else if (password.length < 6) {
      tempErrors.password = 'Password must exceed 6 characters';
    }

    if (!isLogin) {
      if (!fullName.trim()) {
        tempErrors.fullName = 'Full Name is required';
      }
      if (password !== confirmPassword) {
        tempErrors.confirmPassword = 'Passwords do not match';
      }
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm() || isSubmitting) return;

    setIsSubmitting(true);
    try {
      if (isLogin) {
        await loginUser(email, password);
      } else {
        await registerUser(email, fullName, password);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setErrors({});
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    setFullName('');
  };

  return (
    <motion.div
      id="auth-root"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 15 }}
      className="max-w-md mx-auto px-4 py-16 text-stone-100"
    >
      <div className="bg-stone-900 border border-amber-950/20 px-6 py-8 rounded-lg shadow-2xl relative overflow-hidden">
        
        <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />

        <div className="text-center mb-8 space-y-2">
          <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-amber-500 font-bold">Aurelia Private Ledger</span>
          <h1 className="font-serif text-2xl tracking-widest text-stone-100 uppercase">
            {isLogin ? 'Sign In' : 'Create Account'}
          </h1>
          <p className="text-stone-500 text-[10px] leading-relaxed">
            {isLogin ? 'Unlock your private catalog and privilege benefits' : 'Join our private botanical circle & unlock premium tier access'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          
          {!isLogin && (
            <div className="space-y-1">
              <label className="text-[10px] uppercase tracking-wider font-mono text-stone-400">Full Name</label>
              <div className="relative">
                <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-500" />
                <input
                  id="auth-name-input"
                  type="text"
                  placeholder="e.g., Lady Victoria"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className={`w-full bg-stone-950 text-stone-200 text-xs border rounded pl-10 pr-4 py-2.5 focus:outline-none placeholder-stone-700 ${
                    errors.fullName ? 'border-red-500/50 focus:border-red-500' : 'border-amber-950/30 focus:border-amber-500'
                  }`}
                />
              </div>
              {errors.fullName && <p className="text-[10px] text-red-400 font-mono">{errors.fullName}</p>}
            </div>
          )}

          <div className="space-y-1">
            <label className="text-[10px] uppercase tracking-wider font-mono text-stone-400">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-500" />
              <input
                id="auth-email-input"
                type="email"
                placeholder="e.g., victoria@aurelia.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full bg-stone-950 text-stone-200 text-xs border rounded pl-10 pr-4 py-2.5 focus:outline-none placeholder-stone-700 ${
                  errors.email ? 'border-red-500/50 focus:border-red-500' : 'border-amber-950/30 focus:border-amber-500'
                }`}
              />
            </div>
            {errors.email && <p className="text-[10px] text-red-400 font-mono">{errors.email}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-[10px] uppercase tracking-wider font-mono text-stone-400">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-500" />
              <input
                id="auth-password-input"
                type={showPassword ? 'text' : 'password'}
                placeholder="············"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full bg-stone-950 text-stone-200 text-xs border rounded pl-10 pr-10 py-2.5 focus:outline-none placeholder-stone-700 ${
                  errors.password ? 'border-red-500/50 focus:border-red-500' : 'border-amber-950/30 focus:border-amber-500'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-500 hover:text-stone-300 focus:outline-none pl-1"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {errors.password && <p className="text-[10px] text-red-400 font-mono">{errors.password}</p>}
          </div>

          {!isLogin && (
            <div className="space-y-1">
              <label className="text-[10px] uppercase tracking-wider font-mono text-stone-400">Confirm Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-500" />
                <input
                  id="auth-confirm-password-input"
                  type="password"
                  placeholder="············"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className={`w-full bg-stone-950 text-stone-200 text-xs border rounded pl-10 pr-4 py-2.5 focus:outline-none placeholder-stone-700 ${
                    errors.confirmPassword ? 'border-red-500/50 focus:border-red-500' : 'border-amber-950/30 focus:border-amber-500'
                  }`}
                />
              </div>
              {errors.confirmPassword && <p className="text-[10px] text-red-400 font-mono">{errors.confirmPassword}</p>}
            </div>
          )}

          <button
            id="auth-submit-btn"
            type="submit"
            disabled={isSubmitting}
            className={`w-full h-11 rounded bg-gradient-to-r from-amber-600 to-amber-400 hover:from-amber-500 hover:to-amber-300 text-stone-950 font-bold uppercase tracking-widest text-[10px] shadow-[0_4px_25px_rgba(245,158,11,0.2)] hover:shadow-[0_8px_30px_rgba(245,158,11,0.3)] active:scale-98 transition-all flex items-center justify-center space-x-1 cursor-pointer ${
              isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            <span>
              {isSubmitting
                ? 'Requesting Audit...'
                : isLogin
                ? 'Grant Access'
                : 'Create Exclusive Seat'}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>

        </form>

        <div className="mt-6 text-center">
          <button
            id="auth-toggle-mode-btn"
            onClick={toggleMode}
            className="text-[10px] text-amber-500 hover:text-amber-400 font-mono uppercase tracking-wider transition-colors font-medium cursor-pointer underline underline-offset-4"
          >
            {isLogin ? 'New to Aurelia? Register here' : 'Already registered? Sign In'}
          </button>
        </div>

        <div className="mt-6 pt-4 border-t border-amber-950/10 flex items-center justify-center space-x-2 text-[9px] text-stone-600 font-mono uppercase tracking-widest">
          <ShieldCheck className="w-4 h-4 text-amber-500/40" />
          <span>Sovereign Security Protocol Secured</span>
        </div>

      </div>
    </motion.div>
  );
}