/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { supabase } from './lib/supabase';
import { AuthView, UserProfile } from './types';
import LoginCard from './components/LoginCard';
import Dashboard from './components/Dashboard';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [currentView, setCurrentView] = useState<AuthView>(AuthView.SIGN_IN);
  const [isLoading, setIsLoading] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [sessionChecked, setSessionChecked] = useState(false);
  
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleViewChange = (view: AuthView) => {
    setError(null);
    setSuccessMessage(null);
    setCurrentView(view);
  };

  useEffect(() => {
    // 1. Recover active credentials on launch
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUser({
          id: session.user.id,
          email: session.user.email,
          fullName: session.user.user_metadata?.full_name || session.user.user_metadata?.name || '',
          createdAt: session.user.created_at,
          lastSignInAt: session.user.last_sign_in_at,
        });
      } else {
        setUser(null);
      }
      setSessionChecked(true);
    });

    // 2. Setup subscription to track live state adjustments
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUser({
          id: session.user.id,
          email: session.user.email,
          fullName: session.user.user_metadata?.full_name || session.user.user_metadata?.name || '',
          createdAt: session.user.created_at,
          lastSignInAt: session.user.last_sign_in_at,
        });
      } else {
        setUser(null);
      }
      setSessionChecked(true);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  // Action: Sign In
  const handleSignIn = async (email: string, password: string) => {
    setIsLoading(true);
    setError(null);
    setSuccessMessage(null);
    try {
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (signInError) {
        setError(signInError.message);
      } else {
        setSuccessMessage('Successfully signed in.');
      }
    } catch (err: any) {
      setError(err?.message || 'Failed to authenticate profile.');
    } finally {
      setIsLoading(false);
    }
  };

  // Action: Sign Up
  const handleSignUp = async (email: string, password: string, fullName: string) => {
    setIsLoading(true);
    setError(null);
    setSuccessMessage(null);
    try {
      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
            name: fullName,
          },
        },
      });
      
      if (signUpError) {
        setError(signUpError.message);
      } else {
        if (data?.session) {
          setSuccessMessage('Account created and logged in automatically!');
        } else {
          setSuccessMessage('Account created. Please check your email to verify your registration.');
        }
      }
    } catch (err: any) {
      setError(err?.message || 'Failed to create account.');
    } finally {
      setIsLoading(false);
    }
  };

  // Action: Password Recovery Trigger
  const handleResetPassword = async (email: string) => {
    setIsLoading(true);
    setError(null);
    setSuccessMessage(null);
    try {
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: window.location.origin,
      });
      if (resetError) {
        setError(resetError.message);
      } else {
        setSuccessMessage('Recovery link has been sent to your inbox.');
      }
    } catch (err: any) {
      setError(err?.message || 'Failed to request recovery link.');
    } finally {
      setIsLoading(false);
    }
  };

  // Action: Terminate Session
  const handleSignOut = async () => {
    setIsSigningOut(true);
    setError(null);
    setSuccessMessage(null);
    try {
      const { error: signOutError } = await supabase.auth.signOut();
      if (signOutError) {
        setError(signOutError.message);
      } else {
        setUser(null);
        setSuccessMessage('Signed out successfully.');
      }
    } catch (err: any) {
      setError(err?.message || 'An error occurred during sign out.');
    } finally {
      setIsSigningOut(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-between bg-black px-4 py-12 select-none font-sans text-neutral-200">
      <div /> {/* Spacer helper to push content-box to center vertically */}

      {/* Centered card controller */}
      <main className="w-full flex items-center justify-center py-8">
        <AnimatePresence mode="wait">
          {!sessionChecked ? (
            <motion.div
              key="loader"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center gap-3 text-neutral-500 text-sm font-sans"
            >
              <div className="w-5 h-5 border-2 border-neutral-600 border-t-transparent rounded-full animate-spin" />
              <span>Checking active session...</span>
            </motion.div>
          ) : user ? (
            <Dashboard 
              key="dashboard"
              user={user} 
              onSignOut={handleSignOut} 
              isSigningOut={isSigningOut} 
            />
          ) : (
            <LoginCard
              key="login"
              currentView={currentView}
              onChangeView={handleViewChange}
              onSubmitSignIn={handleSignIn}
              onSubmitSignUp={handleSignUp}
              onSubmitResetPassword={handleResetPassword}
              isLoading={isLoading}
              error={error}
              successMessage={successMessage}
            />
          )}
        </AnimatePresence>
      </main>

      {/* Super minimal simple footer */}
      <footer className="text-center text-[10px] tracking-wide text-neutral-600 font-sans uppercase">
        © {new Date().getFullYear()} luro.
      </footer>
    </div>
  );
}
