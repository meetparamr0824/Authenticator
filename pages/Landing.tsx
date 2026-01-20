
import React from 'react';

interface LandingProps {
  onNavigate: (view: any) => void;
}

export const Landing: React.FC<LandingProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col items-center">
      <section className="relative w-full max-w-7xl mx-auto py-20 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 glass-card rounded-full mb-10 border-white/40 shadow-sm">
          <span className="flex h-2 w-2 rounded-full bg-indigo-500 animate-pulse"></span>
          <span className="text-[10px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">v2.4 Identity System</span>
        </div>
        
        <h1 className="text-6xl md:text-8xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.05] mb-8">
          Secure Identity. <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-400 dark:to-violet-400 italic">Intelligent Access.</span>
        </h1>
        
        <p className="max-w-2xl text-xl text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-12">
          Experience industrial-grade Role Based Access Control unified with Gemini AI. 
          The ultimate portal for modern enterprise security and user governance.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6">
          <button
            onClick={() => onNavigate('signup')}
            className="px-10 py-5 bg-indigo-600 text-white rounded-[2rem] text-xl font-black shadow-2xl shadow-indigo-500/40 hover:bg-indigo-700 hover:-translate-y-1 transition-all active:scale-95"
          >
            Create Your Portal
          </button>
          <button 
            onClick={() => onNavigate('signin')}
            className="px-10 py-5 glass-card rounded-[2rem] text-xl font-bold text-slate-800 dark:text-white hover:bg-white/50 dark:hover:bg-black/50 transition-all border-white/50"
          >
            Sign In
          </button>
        </div>
      </section>

      <section className="w-full max-w-7xl grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
        {[
          { title: 'Zero Trust RBAC', desc: 'Granular permissions mapped directly to your organizational hierarchy.', icon: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z' },
          { title: 'AI Governance', desc: 'Gemini 3 Flash analyzes logs and reports for real-time security insights.', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
          { title: 'Unified Identity', desc: 'Single sign-on with Google Cloud Identity and standard email auth.', icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z' }
        ].map((f, i) => (
          <div key={i} className="glass-card p-10 rounded-[3rem] animate-float transition-all hover:scale-[1.02]" style={{ animationDelay: `${i * 0.5}s` }}>
            <div className="w-14 h-14 bg-indigo-600/10 dark:bg-indigo-400/10 rounded-2xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-8">
              <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={f.icon} /></svg>
            </div>
            <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-4 tracking-tight">{f.title}</h3>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed font-medium">{f.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
};
