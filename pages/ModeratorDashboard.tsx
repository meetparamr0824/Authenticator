
import React, { useState, useEffect } from 'react';
import { getAiInsights } from '../services/geminiService';
import { UserRole } from '../types';

export const ModeratorDashboard: React.FC = () => {
  const [aiVerdict, setAiVerdict] = useState('');
  const [loading, setLoading] = useState(false);

  const mockReports = [
    { id: 1, user: "AlexP", comment: "This system is absolutely terrible!", type: "Sentiment" },
    { id: 2, user: "BotX", comment: "Click here to win free money: http://scam.me", type: "Spam" },
    { id: 3, user: "QuietGuy", comment: "Can someone help me with the API docs?", type: "Support" },
  ];

  const handleReview = async () => {
    setLoading(true);
    const contentToAudit = mockReports.map(r => `${r.user}: ${r.comment}`).join('\n');
    const res = await getAiInsights(UserRole.MODERATOR, contentToAudit);
    setAiVerdict(res || "No concerns found.");
    setLoading(false);
  };

  useEffect(() => {
    handleReview();
  }, []);

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Moderation Queue</h2>
          <p className="text-slate-500 font-medium">Review reported content and maintain community standards</p>
        </div>
        <button className="px-6 py-2 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all text-sm">
          Bulk Actions
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {mockReports.map(report => (
            <div key={report.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                report.type === 'Spam' ? 'bg-orange-100 text-orange-600' : 
                report.type === 'Sentiment' ? 'bg-red-100 text-red-600' : 'bg-slate-100 text-slate-600'
              }`}>
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-bold text-slate-800">{report.user}</h4>
                  <span className="text-[10px] font-black uppercase bg-slate-100 text-slate-500 px-2 py-1 rounded">{report.type}</span>
                </div>
                <p className="text-slate-600 italic">"{report.comment}"</p>
                <div className="mt-4 flex gap-3">
                  <button className="text-xs font-bold px-4 py-2 bg-emerald-100 text-emerald-700 rounded-lg hover:bg-emerald-200">Approve</button>
                  <button className="text-xs font-bold px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200">Remove</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl border-2 border-slate-100 p-6 flex flex-col h-fit sticky top-24">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.674a1 1 0 00.922-.617l2.108-4.742A1 1 0 0016.446 10h-2.11l.342-3.076a1 1 0 00-1.938-.384l-2.108 4.742A1 1 0 0011.554 12h2.11l-.342 3.076a1 1 0 001.938.384l-2.108-4.742a1 1 0 00-.922-.617H9.663" />
              </svg>
            </div>
            <h3 className="font-bold text-slate-800">AI Audit Helper</h3>
          </div>
          
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 flex-1">
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <div className="w-6 h-6 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
              </div>
            ) : (
              <p className="text-sm text-slate-600 leading-relaxed font-medium">
                {aiVerdict || "Run analysis to get AI suggestions for these reports."}
              </p>
            )}
          </div>
          
          <button 
            onClick={handleReview}
            disabled={loading}
            className="mt-6 w-full py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all disabled:opacity-50"
          >
            Refresh AI Audit
          </button>
        </div>
      </div>
    </div>
  );
};
