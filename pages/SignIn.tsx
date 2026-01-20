
import React, { useState } from 'react';
import { authService } from '../services/authService';
import { UserProfile } from '../types';

interface SignInProps {
  onSuccess: (user: UserProfile) => void;
  onNavigate: (view: any) => void;
}

export const SignIn: React.FC<SignInProps> = ({ onSuccess, onNavigate }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const user = await authService.signIn(email, password);
      onSuccess(user);
    } catch (err: any) {
      setError(err.message || 'Identity verification failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setGoogleLoading(true);
    setError('');
    try {
      const user = await authService.signInWithGoogle();
      onSuccess(user);
    } catch (err: any) {
      setError(err.message || 'Google Auth failed.');
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[70vh]">
      <div className="glass-card w-full max-w-lg rounded-[2.5rem] p-10 md:p-14 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-indigo-500 to-violet-500"></div>
        
        <div className="text-center mb-10">
          <h2 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">Sign In</h2>
          <p className="text-slate-400 dark:text-slate-500 mt-2 font-bold uppercase tracking-[0.2em] text-[10px]">Verify Your Identity</p>
        </div>

        <div className="space-y-4 mb-10">
          <button
            onClick={handleGoogleSignIn}
            disabled={googleLoading || loading}
            className="w-full flex items-center justify-center gap-4 py-4 glass-input rounded-2xl hover:bg-white/40 dark:hover:bg-white/5 transition-all font-bold text-slate-800 dark:text-slate-200 disabled:opacity-50"
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            {googleLoading ? 'Connecting...' : 'Continue with Google'}
          </button>

          <div className="relative flex items-center gap-4 py-2">
            <div className="flex-grow border-t border-slate-200 dark:border-white/10"></div>
            <span className="text-[9px] font-black text-slate-400 dark:text-slate-600 uppercase tracking-widest">or email authentication</span>
            <div className="flex-grow border-t border-slate-200 dark:border-white/10"></div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-500 rounded-2xl text-xs font-bold text-center">
              {error}
            </div>
          )}

          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1">Email</label>
            <input
              type="email"
              required
              className="w-full px-6 py-4 rounded-2xl glass-input outline-none focus:ring-2 focus:ring-indigo-500/30 text-slate-900 dark:text-white font-medium"
              placeholder="name@corp.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center ml-1">
              <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Password</label>
              <button type="button" className="text-[9px] font-black text-indigo-500 uppercase tracking-widest hover:underline">Forgot?</button>
            </div>
            <input
              type="password"
              required
              className="w-full px-6 py-4 rounded-2xl glass-input outline-none focus:ring-2 focus:ring-indigo-500/30 text-slate-900 dark:text-white font-medium"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            disabled={loading || googleLoading}
            className="w-full py-5 bg-slate-900 dark:bg-indigo-600 text-white rounded-2xl font-black text-lg hover:bg-slate-800 dark:hover:bg-indigo-700 shadow-2xl transition-all active:scale-95 disabled:opacity-50"
          >
            {loading ? 'Authenticating...' : 'Sign In to Portal'}
          </button>

          <p className="text-center text-slate-500 dark:text-slate-400 font-bold text-sm">
            Don't have access? <button type="button" onClick={() => onNavigate('signup')} className="text-indigo-600 dark:text-indigo-400 hover:underline">Request Account</button>
          </p>
        </form>
      </div>
    </div>
  );
};
