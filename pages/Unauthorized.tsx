
import React from 'react';

interface UnauthorizedProps {
  onNavigate: (view: any) => void;
}

export const Unauthorized: React.FC<UnauthorizedProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-[calc(100vh-80px)] flex flex-col items-center justify-center p-6 text-center">
      <div className="w-24 h-24 bg-red-100 text-red-600 rounded-[2rem] flex items-center justify-center mb-8 shadow-xl shadow-red-50">
        <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      </div>
      <h2 className="text-5xl font-black text-slate-900 mb-4 tracking-tight">Restricted Area</h2>
      <p className="text-slate-500 max-w-md mx-auto mb-10 text-lg font-medium leading-relaxed">Your account role does not possess the permissions required to view this segment of the infrastructure.</p>
      <button 
        onClick={() => onNavigate('landing')}
        className="px-10 py-5 bg-slate-900 text-white rounded-2xl font-bold text-lg hover:bg-slate-800 transition-all shadow-2xl"
      >
        Return to Portal
      </button>
    </div>
  );
};
