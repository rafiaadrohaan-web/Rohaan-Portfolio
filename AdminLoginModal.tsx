import React, { useState } from 'react';
import { X, Lock, Key, AlertCircle, ArrowRight } from 'lucide-react';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: () => void;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({ isOpen, onClose, onLoginSuccess }) => {
  const [passcode, setPasscode] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  // Secret passcode for instant login
  const ADMIN_PASSCODE = 'rohaan2026';

  const handlePasscodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode.trim() === ADMIN_PASSCODE || passcode.trim().toLowerCase() === 'rohaan') {
      localStorage.setItem('rohaan_admin_logged_in', 'true');
      onLoginSuccess();
      onClose();
    } else {
      setErrorMsg('Invalid passcode. Please enter the correct admin passcode.');
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-fade-in font-mono">
      <div className="bg-zinc-950 border border-zinc-800 w-full max-w-md p-6 sm:p-8 shadow-2xl relative space-y-6">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-zinc-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Icon & Title */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 bg-red-950/60 border border-red-800/80 text-red-400 flex items-center justify-center mx-auto rounded-none">
            <Lock className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-black text-zinc-100 uppercase tracking-wide">
            ADMIN ACCESS LOGIN
          </h2>
          <p className="text-xs text-zinc-400 font-sans font-light">
            Authorized portal for Rafiaad Ahmed Rohaan to view direct client inquiries and manage Google Sheets sync.
          </p>
        </div>

        {errorMsg && (
          <div className="p-3 bg-red-950/50 border border-red-800 text-red-300 text-xs flex items-center gap-2 font-mono">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Passcode Form */}
        <form onSubmit={handlePasscodeSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest">
              ADMIN PASSCODE
            </label>
            <div className="relative">
              <Key className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter passcode"
                className="w-full bg-zinc-900 border border-zinc-800 pl-9 pr-3 py-2 text-xs text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-red-500"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-red-950/80 hover:bg-red-900 border border-red-700 text-red-200 text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-all"
          >
            <span>Unlock Inquiries Hub</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="text-[10px] text-zinc-500 text-center font-sans border-t border-zinc-900 pt-3">
          Protected Cloud Database Connection
        </div>

      </div>
    </div>
  );
};
