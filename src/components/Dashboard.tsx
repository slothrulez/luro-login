import React from 'react';
import { motion } from 'motion/react';
import { UserProfile } from '../types';
import LuroLogo from './LuroLogo';

interface DashboardProps {
  user: UserProfile;
  onSignOut: () => Promise<void>;
  isSigningOut: boolean;
  key?: React.Key;
}

export default function Dashboard({ user, onSignOut, isSigningOut }: DashboardProps) {
  const formatDate = (dateStr?: string) => {
    if (!dateStr) return 'N/A';
    try {
      return new Date(dateStr).toLocaleString(undefined, {
        dateStyle: 'medium',
        timeStyle: 'short',
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="w-full max-w-[380px] bg-[#09090b] text-[#fafafa] border border-neutral-800 rounded-xl p-8 shadow-2xl"
      id="luro-dashboard-card"
    >
      {/* Brand Header */}
      <div className="flex flex-col items-center justify-center pb-6 border-b border-neutral-800 mb-6">
        <LuroLogo />
      </div>

      {/* User Information */}
      <div className="space-y-4 mb-8">
        <div>
          <span className="text-[10px] font-semibold uppercase tracking-widest text-neutral-500 block mb-1">
            Account Email
          </span>
          <span className="text-sm font-medium text-neutral-200 block truncate font-sans">
            {user.email || 'N/A'}
          </span>
        </div>

        {user.fullName && (
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-widest text-neutral-500 block mb-1">
              Account Name
            </span>
            <span className="text-sm font-medium text-neutral-200 block truncate font-sans">
              {user.fullName}
            </span>
          </div>
        )}

        <div>
          <span className="text-[10px] font-semibold uppercase tracking-widest text-neutral-500 block mb-1">
            Unique ID (UUID)
          </span>
          <span className="text-xs font-mono text-neutral-400 block truncate">
            {user.id}
          </span>
        </div>

        <div>
          <span className="text-[10px] font-semibold uppercase tracking-widest text-neutral-500 block mb-1">
            Last Sign In
          </span>
          <span className="text-sm font-medium text-neutral-300 block font-sans">
            {formatDate(user.lastSignInAt)}
          </span>
        </div>
      </div>

      {/* Secure Auth Indicator - clean, non-intrusive */}
      <div className="flex items-center gap-2 mb-6 py-1 px-1 text-xs text-neutral-400 font-sans border-t border-neutral-800/50 pt-4">
        <span className="w-1.5 h-1.5 rounded-full bg-white shrink-0" />
        <span>Secure connection active</span>
      </div>

      {/* Log Out CTA */}
      <button
        onClick={onSignOut}
        disabled={isSigningOut}
        id="sign-out-btn"
        className="w-full flex items-center justify-center gap-2 bg-[#050505] hover:bg-neutral-900 border border-neutral-800 hover:text-white text-neutral-300 font-medium py-2.5 px-4 rounded-lg cursor-pointer transition-all duration-150 disabled:opacity-50 disabled:pointer-events-none text-sm"
      >
        {isSigningOut ? (
          <div className="w-5 h-5 border-2 border-neutral-400 border-t-transparent rounded-full animate-spin" />
        ) : (
          'Sign Out'
        )}
      </button>
    </motion.div>
  );
}
