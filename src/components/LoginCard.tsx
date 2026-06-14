import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Eye, 
  EyeOff, 
  AlertCircle, 
  CheckCircle2, 
  Chrome, 
  Github 
} from 'lucide-react';
import { AuthView } from '../types';
import { supabase } from '../lib/supabase';
import LuroLogo from './LuroLogo';

interface LoginCardProps {
  currentView: AuthView;
  onChangeView: (view: AuthView) => void;
  onSubmitSignIn: (email: string, password: string) => Promise<void>;
  onSubmitSignUp: (email: string, password: string, fullName: string) => Promise<void>;
  onSubmitResetPassword: (email: string) => Promise<void>;
  isLoading: boolean;
  error: string | null;
  successMessage: string | null;
  key?: React.Key;
}

export default function LoginCard({
  currentView,
  onChangeView,
  onSubmitSignIn,
  onSubmitSignUp,
  onSubmitResetPassword,
  isLoading,
  error,
  successMessage,
}: LoginCardProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleLocalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    if (!email) {
      setValidationError('Please enter your email.');
      return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setValidationError('Please enter a valid email address.');
      return;
    }

    if (currentView !== AuthView.FORGOT_PASSWORD && !password) {
      setValidationError('Please enter your password.');
      return;
    }

    if (currentView === AuthView.SIGN_UP) {
      if (!fullName.trim()) {
        setValidationError('Please enter your name.');
        return;
      }
      if (password.length < 6) {
        setValidationError('Password must be at least 6 characters.');
        return;
      }
    }

    try {
      if (currentView === AuthView.SIGN_IN) {
        await onSubmitSignIn(email, password);
      } else if (currentView === AuthView.SIGN_UP) {
        await onSubmitSignUp(email, password, fullName);
      } else if (currentView === AuthView.FORGOT_PASSWORD) {
        await onSubmitResetPassword(email);
      }
    } catch (err: any) {
      console.error(err);
    }
  };

  const handleSocialLogin = async (provider: 'google' | 'github') => {
    setValidationError(null);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: window.location.origin,
        },
      });
      if (error) {
        setValidationError(error.message);
      }
    } catch (err: any) {
      setValidationError(err?.message || `Failed to sign in with ${provider}`);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="w-full max-w-[380px] bg-[#09090b] text-[#fafafa] border border-neutral-800 rounded-xl p-8 shadow-2xl"
      id="luro-auth-card"
    >
      {/* Brand logo header */}
      <div className="flex flex-col items-center justify-center mb-8">
        <LuroLogo />
      </div>

      {/* Notifications Banners */}
      <AnimatePresence mode="wait">
        {(error || validationError) && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-4 p-3.5 rounded-lg bg-neutral-900 border border-neutral-800 text-red-400 text-xs flex items-start gap-2"
            id="error-banner"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span className="font-sans leading-relaxed">
              {validationError || error}
            </span>
          </motion.div>
        )}

        {successMessage && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-4 p-3.5 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-300 text-xs flex items-start gap-2"
            id="success-banner"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-neutral-400" />
            <span className="font-sans leading-relaxed">
              {successMessage}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <form onSubmit={handleLocalSubmit} className="space-y-4" id="auth-form">
        {/* Full Name (Sign Up Only) */}
        {currentView === AuthView.SIGN_UP && (
          <div className="space-y-1">
            <label className="text-xs font-semibold uppercase tracking-wider text-neutral-400" htmlFor="fullName">
              Name
            </label>
            <input
              id="fullName"
              type="text"
              placeholder="Your name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              disabled={isLoading}
              className="w-full bg-[#030303] border border-neutral-800 focus:border-neutral-500 rounded-lg py-2.5 px-3.5 text-sm transition-all text-white outline-none disabled:opacity-50 placeholder:text-neutral-600 font-sans"
            />
          </div>
        )}

        {/* Email Address */}
        <div className="space-y-1">
          <label className="text-xs font-semibold uppercase tracking-wider text-neutral-400" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            type="text"
            inputMode="email"
            autoComplete="email"
            placeholder="name@domain.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isLoading}
            className="w-full bg-[#030303] border border-neutral-800 focus:border-neutral-500 rounded-lg py-2.5 px-3.5 text-sm transition-all text-white outline-none disabled:opacity-50 placeholder:text-neutral-600 font-sans"
          />
        </div>

        {/* Password (if not Forgot Password) */}
        {currentView !== AuthView.FORGOT_PASSWORD && (
          <div className="space-y-1">
            <div className="flex justify-between items-center">
              <label className="text-xs font-semibold uppercase tracking-wider text-neutral-400" htmlFor="password">
                Password
              </label>
              {currentView === AuthView.SIGN_IN && (
                <button
                  type="button"
                  onClick={() => onChangeView(AuthView.FORGOT_PASSWORD)}
                  className="text-xs text-neutral-400 hover:text-white transition-colors cursor-pointer font-sans"
                >
                  Forgot?
                </button>
              )}
            </div>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
                className="w-full bg-[#030303] border border-neutral-800 focus:border-neutral-500 rounded-lg py-2.5 pl-3.5 pr-10 text-sm transition-all text-white outline-none disabled:opacity-50 placeholder:text-neutral-600 font-sans"
              />
              <button
                type="button"
                tabIndex={-1}
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-neutral-500 hover:text-neutral-300 transition-colors cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>
        )}

        {/* Action Button */}
        <button
          type="submit"
          disabled={isLoading}
          id="auth-submit-btn"
          className="w-full flex items-center justify-center gap-2 bg-[#fafafa] hover:bg-neutral-200 text-[#09090b] font-medium py-2.5 px-4 rounded-lg cursor-pointer transition-all duration-150 disabled:opacity-40 disabled:pointer-events-none text-sm shadow-sm hover:shadow-md"
        >
          {isLoading ? (
            <div className="w-5 h-5 border-2 border-neutral-800 border-t-transparent rounded-full animate-spin" />
          ) : (
            <>
              {currentView === AuthView.SIGN_IN && 'Continue'}
              {currentView === AuthView.SIGN_UP && 'Sign Up'}
              {currentView === AuthView.FORGOT_PASSWORD && 'Reset Password'}
            </>
          )}
        </button>
      </form>

      {/* Social Providers */}
      {currentView !== AuthView.FORGOT_PASSWORD && (
        <div className="mt-6">
          <div className="relative w-full flex py-1 items-center">
            <div className="flex-grow border-t border-neutral-800"></div>
            <span className="flex-shrink mx-3 text-[10px] uppercase font-mono tracking-widest text-neutral-500">
              or
            </span>
            <div className="flex-grow border-t border-neutral-800"></div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 mt-4">
            <button
              onClick={() => handleSocialLogin('google')}
              disabled={isLoading}
              className="flex items-center justify-center gap-2 bg-[#050505] hover:bg-neutral-900 border border-neutral-800 text-neutral-300 rounded-lg py-2 px-3 text-xs font-sans transition-all cursor-pointer disabled:opacity-50 hover:text-white"
            >
              <Chrome className="w-3.5 h-3.5" />
              <span>Google</span>
            </button>
            <button
              onClick={() => handleSocialLogin('github')}
              disabled={isLoading}
              className="flex items-center justify-center gap-2 bg-[#050505] hover:bg-neutral-900 border border-neutral-800 text-neutral-300 rounded-lg py-2 px-3 text-xs font-sans transition-all cursor-pointer disabled:opacity-50 hover:text-white"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </button>
          </div>
        </div>
      )}

      {/* Footer Switch View Links */}
      <div className="mt-6 pt-4 border-t border-neutral-800 text-center">
        {currentView === AuthView.SIGN_IN && (
          <p className="text-xs text-neutral-400 font-sans">
            Need an account?{' '}
            <button
              type="button"
              onClick={() => onChangeView(AuthView.SIGN_UP)}
              className="text-[#fafafa] hover:underline font-medium cursor-pointer transition-colors"
            >
              Create one
            </button>
          </p>
        )}

        {currentView === AuthView.SIGN_UP && (
          <p className="text-xs text-neutral-400 font-sans">
            Have an account?{' '}
            <button
              type="button"
              onClick={() => onChangeView(AuthView.SIGN_IN)}
              className="text-[#fafafa] hover:underline font-medium cursor-pointer transition-colors"
            >
              Sign In
            </button>
          </p>
        )}

        {currentView === AuthView.FORGOT_PASSWORD && (
          <p className="text-xs text-neutral-400 font-sans">
            Go back to{' '}
            <button
              type="button"
              onClick={() => onChangeView(AuthView.SIGN_IN)}
              className="text-[#fafafa] hover:underline font-medium cursor-pointer transition-colors"
            >
              Sign In
            </button>
          </p>
        )}
      </div>
    </motion.div>
  );
}
