/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Language, TRANSLATIONS } from '../types';
import { Lock, ShieldAlert, X, Eye, EyeOff } from 'lucide-react';
import { signInWithPopup } from 'firebase/auth';
import { auth, googleProvider, isFirebaseActive } from '../firebase';
import { motion, AnimatePresence } from 'motion/react';

interface AdminLoginModalProps {
  language: Language;
  isOpen: boolean;
  onClose: () => void;
  onSuccessLogin: () => void;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({
  language,
  isOpen,
  onClose,
  onSuccessLogin
}) => {
  const t = TRANSLATIONS[language];
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(false);
  const [loadingGoogle, setLoadingGoogle] = useState(false);

  if (!isOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'LaksSukir@123') {
      if (isFirebaseActive && auth) {
        alert('Offline Admin credentials granted! Real-time Cloud Firestore accesses require Google Authentication as agencyhimalayan18@gmail.com.');
      }
      onSuccessLogin();
      setPassword('');
      setError(false);
      onClose();
    } else {
      setError(true);
      alert('Invalid admin password. Please try again!');
    }
  };

  const handleGoogleLogin = async () => {
    if (!isFirebaseActive || !auth) {
      alert('Firebase Cloud Integration is offline. Please authenticate using the Administrator Password.');
      return;
    }

    setLoadingGoogle(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      if (user && user.email === 'agencyhimalayan18@gmail.com') {
        onSuccessLogin();
        setError(false);
        onClose();
      } else {
        alert('Unauthorized email account! You must authenticate using agencyhimalayan18@gmail.com to proceed.');
        await auth.signOut();
      }
    } catch (err: any) {
      console.error("Google sign in failed", err);
      alert("Authentication error: " + err.message);
    } finally {
      setLoadingGoogle(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 350, damping: 25 }}
        id="admin_login_card" 
        className="bg-white rounded-3xl w-full max-w-md shadow-2xl border border-slate-100 overflow-hidden transform scale-100 transition-transform"
      >
        
        {/* Banner header red */}
        <div className="bg-slate-900 px-6 py-6 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <Lock className="w-6 h-6 text-red-500 animate-pulse shrink-0" />
            <div>
              <h3 className="font-sans font-black text-base leading-none">Admin Portal Gateway</h3>
              <span className="text-[9px] font-mono text-slate-400 mt-1 uppercase tracking-wider block">Security Terminal</span>
            </div>
          </div>
          <button
            id="close_login_modal_btn"
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-white border border-slate-700 hover:border-slate-500 rounded-full cursor-pointer"
          >
            <X className="w-4.5 h-4.5" />
          </button>
        </div>

        {/* Input/Authentication parameters panel */}
        <div className="p-6 space-y-6">
          
          {isFirebaseActive && (
            <div className="space-y-4">
              <button
                id="google_signin_admin_btn"
                type="button"
                onClick={handleGoogleLogin}
                disabled={loadingGoogle}
                className="w-full py-4 bg-slate-900 hover:bg-black text-white rounded-2xl text-xs font-black uppercase flex items-center justify-center gap-3 transition-colors shrink-0 border border-slate-800 disabled:opacity-50 cursor-pointer"
              >
                {/* Google Multi-Colored Vector Web Logo */}
                <svg className="w-4.5 h-4.5 shrink-0" viewBox="0 0 24 24" fill="none">
                  <path fill="#EA4335" d="M12 5.04c1.64 0 3.12.56 4.28 1.67l3.2-3.2C17.52 1.58 14.94 1 12 1 7.35 1 3.42 3.68 1.53 7.58l3.77 2.92C6.22 7.03 8.87 5.04 12 5.04z" />
                  <path fill="#4285F4" d="M23.49 12.27c0-.81-.07-1.59-.2-2.34H12v4.44h6.44c-.28 1.48-1.12 2.73-2.38 3.58v2.98h3.84c2.25-2.07 3.59-5.12 3.59-8.66z" />
                  <path fill="#FBBC05" d="M5.3 14.5c-.24-.71-.38-1.47-.38-2.25s.14-1.54.38-2.25L1.53 7.08C.55 9.06 0 11.27 0 12.5s.55 3.44 1.53 5.42l3.77-2.92z" />
                  <path fill="#34A853" d="M12 23c3.24 0 5.97-1.07 7.96-2.92l-3.84-2.98c-1.09.73-2.49 1.16-4.12 1.16-3.13 0-5.78-1.99-6.73-4.96l-3.77 2.92C3.42 20.32 7.35 23 12 23z" />
                </svg>
                {loadingGoogle ? 'Authenticating...' : 'Sign in with Google'}
              </button>

              <div className="flex items-center gap-3">
                <div className="h-[1px] bg-slate-100 flex-1"></div>
                <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest">OR PASSWORD</span>
                <div className="h-[1px] bg-slate-100 flex-1"></div>
              </div>
            </div>
          )}

          <form onSubmit={handleLoginSubmit} className="space-y-6">
            
            <div className="text-center pb-2">
              <p className="text-slate-600 text-xs font-sans leading-relaxed">
                Enter Administrator Access Password below to login:
              </p>
            </div>

            <div className="relative">
              <label className="text-[10px] uppercase font-bold font-mono text-slate-400 block mb-1.5">
                Admin Password
              </label>
              <div className="relative inline-flex items-center w-full">
                <input
                  id="admin_password_field"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError(false);
                  }}
                  placeholder="••••••••••••"
                  className={`w-full pl-4 pr-11 py-3.5 text-xs border rounded-xl focus:outline-none focus:border-red-400 font-mono tracking-widest ${
                    error ? 'border-red-500 bg-red-50/50' : 'border-slate-200 bg-slate-50/30'
                  }`}
                  autoFocus
                />

                {/* Toggle visibility */}
                <button
                  id="toggle_password_visible"
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 text-slate-400 hover:text-black hover:bg-slate-100 p-1.5 rounded-full transition-colors shrink-0 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="flex items-start gap-2 text-xs bg-red-50 border border-red-100 text-red-650 p-3 rounded-xl">
                <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                <span>Incorrect password! Please try again.</span>
              </div>
            )}

            {/* Guidelines notes */}
            <div className="rounded-xl bg-slate-50/80 p-3.5 border border-slate-100 text-[10px] font-mono leading-normal text-slate-500">
              <p className="font-bold uppercase mb-0.5">Authorization Note:</p>
              <p>Accessing the ZYLO system log terminal unlocks operational pricing metrics, product CRUD vectors, and customer data boards under GDPR policy.</p>
            </div>

            <button
              id="admin_login_submit_btn"
              type="submit"
              className="w-full py-4 bg-red-600 hover:bg-red-700 text-white rounded-2xl text-xs font-black uppercase transition-all duration-300 active:scale-98 shadow-md shadow-red-500/10 cursor-pointer"
            >
              Log In Securely
            </button>

          </form>

        </div>
      </motion.div>
    </div>
  );
};
