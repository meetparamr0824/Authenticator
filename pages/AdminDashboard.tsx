
import React, { useState, useEffect } from 'react';
import { getAiInsights } from '../services/geminiService';
import { UserRole, UserProfile } from '../types';
import { authService } from '../services/authService';

export const AdminDashboard: React.FC = () => {
  const [insight, setInsight] = useState('Initiating global scan...');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [users, setUsers] = useState<UserProfile[]>([]);

  const fetchAdminData = async () => {
    try {
      setRefreshing(true);
      const fetchedUsers = await authService.getUsers();
      setUsers(fetchedUsers);
      const mockLogs = `Total verified nodes: ${fetchedUsers.length}. Firestore clusters nominal.`;
      const aiResponse = await getAiInsights(UserRole.ADMIN, mockLogs);
      setInsight(aiResponse || "System report generated.");
    } catch (err) {
      setInsight("Cloud synchronization error.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  return (
    <div className="max-w-7xl mx-auto space-y-10">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">Admin Console</h2>
          <p className="text-slate-500 dark:text-slate-400 font-medium text-lg mt-1">Enterprise-wide security & user governance</p>
        </div>
        <div className="flex gap-4">
          <div className="glass-card px-5 py-3 rounded-2xl flex items-center gap-3">
             <div className="w-2 h-2 rounded-full bg-indigo-500 animate-ping"></div>
             <span className="text-[10px] font-black text-slate-600 dark:text-slate-300 uppercase tracking-widest">Active Nodes: {users.length}</span>
          </div>
          <button 
            onClick={fetchAdminData} 
            disabled={refreshing}
            className="px-6 py-3 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-indigo-600/20 active:scale-95 disabled:opacity-50"
          >
            {refreshing ? 'Syncing...' : 'Sync Cloud'}
          </button>
        </div>
      </header>

      <section className="grid grid-cols-1 lg:grid-cols-4 gap-10">
        <div className="lg:col-span-3 glass-card rounded-[3rem] overflow-hidden border-white/40 shadow-2xl">
          <div className="px-10 py-8 border-b border-slate-200/40 dark:border-white/5 flex items-center justify-between">
            <h3 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">User Directory</h3>
          </div>
          <div className="overflow-x-auto">
            {loading ? (
              <div className="flex items-center justify-center h-64">
                <div className="w-10 h-10 border-4 border-slate-100 border-t-indigo-600 rounded-full animate-spin"></div>
              </div>
            ) : (
              <table className="w-full text-left">
                <thead className="bg-slate-50/50 dark:bg-black/20 text-slate-400 dark:text-slate-500 text-[10px] uppercase font-black tracking-[0.2em]">
                  <tr>
                    <th className="px-10 py-6">Member Identity</th>
                    <th className="px-10 py-6">Role Mapping</th>
                    <th className="px-10 py-6">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                  {users.map(u => (
                    <tr key={u.uid} className="hover:bg-indigo-50/30 dark:hover:bg-white/5 transition-colors">
                      <td className="px-10 py-6">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-indigo-600/10 dark:bg-indigo-400/10 rounded-xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-black text-xs">
                            {u.fullName.charAt(0)}
                          </div>
                          <div>
                            <p className="font-bold text-slate-900 dark:text-white text-sm">{u.fullName}</p>
                            <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">{u.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-10 py-6">
                        <span className={`text-[9px] font-black uppercase px-3 py-1.5 rounded-lg tracking-widest ${
                          u.role === UserRole.ADMIN ? 'bg-purple-500/10 text-purple-600 border border-purple-500/20' :
                          u.role === UserRole.MODERATOR ? 'bg-blue-500/10 text-blue-600 border border-blue-500/20' :
                          'bg-slate-500/10 text-slate-500 border border-slate-500/20'
                        }`}>
                          {u.role}
                        </span>
                      </td>
                      <td className="px-10 py-6">
                        <div className="flex items-center gap-2">
                           <div className={`w-1.5 h-1.5 rounded-full ${u.accountStatus === 'active' ? 'bg-emerald-500' : 'bg-red-500'}`}></div>
                           <span className="text-xs font-bold text-slate-600 dark:text-slate-400 capitalize">{u.accountStatus}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        <div className="lg:col-span-1 space-y-8">
           <div className="glass-card bg-slate-900 dark:bg-black/60 p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden h-full">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-600/20 blur-[80px]"></div>
              <div className="relative z-10 flex flex-col h-full">
                <div className="flex items-center gap-4 mb-10">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center border border-white/10">
                    <svg className="w-6 h-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                  </div>
                  <div>
                    <h4 className="font-black text-lg">AI Intel</h4>
                    <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Gemini 3 Deep Scan</p>
                  </div>
                </div>
                
                <div className="flex-grow">
                  {refreshing ? (
                    <div className="space-y-4 opacity-30">
                      <div className="h-4 bg-white/20 rounded w-full"></div>
                      <div className="h-4 bg-white/20 rounded w-5/6"></div>
                      <div className="h-4 bg-white/20 rounded w-4/6"></div>
                    </div>
                  ) : (
                    <p className="text-slate-300 font-medium leading-relaxed italic text-sm">
                      "{insight}"
                    </p>
                  )}
                </div>
                
                <div className="mt-10 pt-10 border-t border-white/5 space-y-4">
                  <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-slate-500">
                    <span>Scan Confidence</span>
                    <span className="text-indigo-400">98.2%</span>
                  </div>
                  <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div className="w-[98%] h-full bg-indigo-600"></div>
                  </div>
                </div>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
};
