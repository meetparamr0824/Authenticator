
import React, { useState } from 'react';
import { authService } from '../services/authService';
import { UserRole } from '../types';

interface SignUpProps {
  onNavigate: (view: any) => void;
}

export const SignUp: React.FC<SignUpProps> = ({ onNavigate }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    role: UserRole.USER
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await authService.signUp(formData.fullName, formData.email, formData.password, formData.role);
      setSuccess(true);
    } catch (err: any) {
      setError(err.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="flex items-center justify-center min-h-[70vh]">
        <div className="glass-card w-full max-w-lg rounded-[3rem] shadow-2xl p-12 text-center">
          <div className="w-20 h-20 bg-emerald-500/20 text-emerald-500 rounded-3xl flex items-center justify-center mx-auto mb-8">
            <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
          </div>
          <h2 className="text-4xl font-black text-slate-900 dark:text-white mb-4">Account Provisioned</h2>
          <p className="text-slate-500 dark:text-slate-400 mb-10 text-lg font-medium">Your credentials have been successfully synced with our secure cloud servers.</p>
          <button onClick={() => onNavigate('signin')} className="w-full py-5 bg-indigo-600 text-white rounded-2xl font-black text-xl hover:bg-indigo-700 transition-all active:scale-95 shadow-xl shadow-indigo-500/20">Proceed to Sign In</button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-[80vh]">
      <div className="glass-card w-full max-w-2xl rounded-[3rem] p-10 md:p-14 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 blur-3xl -z-1"></div>
        
        <div className="text-center mb-12">
          <h2 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">Create Account</h2>
          <p className="text-slate-400 dark:text-slate-500 mt-2 font-bold uppercase tracking-[0.2em] text-[10px]">Secure Registration Flow</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {error && <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-500 rounded-2xl font-bold text-xs text-center">{error}</div>}
          
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1">Full Legal Name</label>
            <input
              type="text"
              required
              className="w-full px-6 py-4 rounded-2xl glass-input outline-none focus:ring-2 focus:ring-indigo-500/30 text-slate-900 dark:text-white font-medium"
              placeholder="Jane Doe"
              value={formData.fullName}
              onChange={(e) => setFormData({...formData, fullName: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1">Email</label>
              <input
                type="email"
                required
                className="w-full px-6 py-4 rounded-2xl glass-input outline-none focus:ring-2 focus:ring-indigo-500/30 text-slate-900 dark:text-white font-medium"
                placeholder="jane@work.com"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1">Password</label>
              <input
                type="password"
                required
                className="w-full px-6 py-4 rounded-2xl glass-input outline-none focus:ring-2 focus:ring-indigo-500/30 text-slate-900 dark:text-white font-medium"
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1 text-center block">Assigned Workspace Role</label>
            <div className="grid grid-cols-3 gap-3">
              {[UserRole.USER, UserRole.MODERATOR, UserRole.ADMIN].map((role) => (
                <button
                  key={role}
                  type="button"
                  onClick={() => setFormData({...formData, role})}
                  className={`py-4 rounded-2xl border-2 text-[9px] font-black uppercase tracking-[0.2em] transition-all ${
                    formData.role === role 
                    ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg' 
                    : 'glass-input border-transparent text-slate-400 hover:border-indigo-500/30'
                  }`}
                >
                  {role}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-5 bg-slate-900 dark:bg-indigo-600 text-white rounded-2xl font-black text-xl hover:bg-slate-800 dark:hover:bg-indigo-700 shadow-2xl transition-all active:scale-95 disabled:opacity-50"
            >
              {loading ? 'Processing...' : 'Provision Account'}
            </button>
          </div>

          <p className="text-center text-slate-500 dark:text-slate-400 font-bold text-sm">
            Part of the system? <button type="button" onClick={() => onNavigate('signin')} className="text-indigo-600 dark:text-indigo-400 hover:underline">Log In</button>
          </p>
        </form>
      </div>
    </div>
  );
};
