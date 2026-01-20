
import React, { useState, useEffect } from 'react';
import { getAiInsights } from '../services/geminiService';
import { UserRole, UserProfile } from '../types';

interface UserDashboardProps {
  user: UserProfile;
}

export const UserDashboard: React.FC<UserDashboardProps> = ({ user }) => {
  const [insight, setInsight] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInsight = async () => {
      const context = `User ${user.fullName} just logged in. Role: USER. Status: ACTIVE.`;
      const res = await getAiInsights(UserRole.USER, context);
      setInsight(res || "Welcome back to your secure dashboard.");
      setLoading(false);
    };
    fetchInsight();
  }, [user]);

  return (
    <div className="max-w-7xl mx-auto space-y-10">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h2 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">Member Portal</h2>
          <p className="text-slate-500 dark:text-slate-400 font-medium text-lg mt-1">Unified access for {user.fullName}</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-4 py-2 glass-card rounded-xl text-xs font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-widest border-indigo-500/20">
            {user.role} Account
          </div>
          <div className="px-4 py-2 glass-card rounded-xl text-xs font-black text-emerald-500 uppercase tracking-widest border-emerald-500/20">
            Live Status
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-8">
          <div className="glass-card p-10 rounded-[3rem] border-white/40 shadow-xl">
            <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-6">Overview</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { label: 'Cloud Resources', val: 'Connected', icon: 'M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z' },
                { label: 'Security Level', val: 'Identity Verified', icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z' }
              ].map((stat, i) => (
                <div key={i} className="glass-input p-6 rounded-3xl flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/10 dark:bg-white/5 rounded-2xl flex items-center justify-center text-indigo-500">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={stat.icon} /></svg>
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1">{stat.label}</p>
                    <p className="text-lg font-bold text-slate-800 dark:text-white">{stat.val}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-10 rounded-[3rem] text-center py-20">
            <div className="w-20 h-20 glass-input rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300 dark:text-slate-600">
              <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 19a2 2 0 01-2-2V7a2 2 0 012-2h4l2 2h4a2 2 0 012 2v1M5 19h14a2 2 0 002-2v-5a2 2 0 00-2-2H9l-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
            </div>
            <h4 className="text-xl font-bold text-slate-400 dark:text-slate-600 italic">No cloud assets to display at this time.</h4>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-indigo-600 rounded-[3rem] p-10 text-white shadow-2xl shadow-indigo-500/30">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
              <div>
                <h3 className="font-black text-lg">AI Assistant</h3>
                <p className="text-[9px] font-black text-indigo-300 uppercase tracking-widest">Gemini 3 Flash</p>
              </div>
            </div>
            {loading ? (
              <div className="space-y-3 opacity-50">
                <div className="h-4 bg-white/20 rounded w-full"></div>
                <div className="h-4 bg-white/20 rounded w-5/6"></div>
              </div>
            ) : (
              <p className="text-indigo-50 font-medium leading-relaxed italic">
                "{insight}"
              </p>
            )}
          </div>

          <div className="glass-card p-10 rounded-[3rem] space-y-6">
            <h3 className="text-xl font-black text-slate-900 dark:text-white">Profile</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-3 border-b border-slate-200/40 dark:border-white/5">
                <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Email</span>
                <span className="text-sm font-bold text-slate-700 dark:text-slate-200">{user.email}</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-slate-200/40 dark:border-white/5">
                <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Member Since</span>
                <span className="text-sm font-bold text-slate-700 dark:text-slate-200">{new Date(user.createdAt).toLocaleDateString()}</span>
              </div>
              <div className="pt-4 overflow-hidden">
                <span className="text-[9px] font-black text-slate-300 dark:text-slate-700 uppercase tracking-[0.3em] block mb-2">Internal UUID</span>
                <span className="text-[9px] font-mono text-slate-400 truncate block">{user.uid}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
