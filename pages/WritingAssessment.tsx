
import React, { useState, useEffect } from 'react';

interface WritingAssessmentProps {
  onBack: () => void;
}

export const WritingAssessment: React.FC<WritingAssessmentProps> = ({ onBack }) => {
  const [essay, setEssay] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<string | null>(null);
  const [isReviewing, setIsReviewing] = useState(false);

  // Load saved draft on mount
  useEffect(() => {
    const saved = localStorage.getItem('ielts_writing_draft');
    if (saved) {
      setEssay(saved);
      setLastSaved(new Date().toLocaleTimeString());
    }
  }, []);

  // Auto-save essay draft
  useEffect(() => {
    if (essay.length < 2 || isReviewing) return;
    
    setIsSaving(true);
    const timeout = setTimeout(() => {
      localStorage.setItem('ielts_writing_draft', essay);
      setLastSaved(new Date().toLocaleTimeString());
      setIsSaving(false);
    }, 1500);

    return () => clearTimeout(timeout);
  }, [essay, isReviewing]);

  if (isReviewing) {
    return (
      <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-background-dark animate-in fade-in slide-in-from-bottom-8 duration-500 overflow-y-auto pb-20">
        <header className="h-16 flex items-center justify-between px-8 bg-white dark:bg-surface-dark border-b border-gray-200 dark:border-gray-800 sticky top-0 z-50">
           <div className="flex items-center gap-4">
              <button onClick={() => setIsReviewing(false)} className="size-10 flex items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                <span className="material-symbols-outlined">edit</span>
              </button>
              <h2 className="font-extrabold text-lg dark:text-white">Phân tích bài viết chi tiết</h2>
           </div>
           <button onClick={onBack} className="px-6 py-2 rounded-xl bg-primary text-white font-bold text-sm shadow-lg shadow-primary/20">Xong</button>
        </header>

        <main className="max-w-5xl mx-auto w-full p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
           <div className="lg:col-span-2 space-y-8">
              <section className="bg-white dark:bg-surface-dark rounded-3xl p-8 border border-slate-100 dark:border-slate-800 shadow-sm">
                 <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-6">Your Essay</h3>
                 <div className="prose dark:prose-invert max-w-none text-lg leading-loose dark:text-slate-300 font-medium">
                    {essay.split('\n').map((para, i) => (
                      <p key={i} className="mb-4">
                         {para.split(' ').map((word, j) => {
                           // Mock highlight for some words
                           const highlight = word.toLowerCase().includes('believe') || word.toLowerCase().includes('increase');
                           return (
                             <span key={j} className={highlight ? 'bg-orange-100 dark:bg-orange-900/30 border-b-2 border-orange-400 px-0.5' : ''}>
                               {word}{' '}
                             </span>
                           );
                         })}
                      </p>
                    ))}
                 </div>
              </section>
           </div>

           <div className="space-y-6">
              <div className="bg-primary rounded-3xl p-6 text-white shadow-xl shadow-primary/20">
                 <p className="text-[10px] font-bold uppercase tracking-widest opacity-60 mb-2">Estimated Overal Band</p>
                 <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-black">6.0</span>
                    <span className="text-white/60 text-lg">/ 9.0</span>
                 </div>
                 <div className="mt-6 space-y-3">
                    {[
                      { label: 'Task Response', score: 6.0 },
                      { label: 'Coherence', score: 5.5 },
                      { label: 'Lexical Resource', score: 6.5 },
                      { label: 'Grammar', score: 6.0 },
                    ].map(m => (
                      <div key={m.label} className="bg-white/10 rounded-xl p-3 flex justify-between items-center">
                         <span className="text-xs font-bold">{m.label}</span>
                         <span className="text-sm font-black">{m.score.toFixed(1)}</span>
                      </div>
                    ))}
                 </div>
              </div>

              <div className="bg-white dark:bg-surface-dark rounded-3xl p-6 border border-slate-100 dark:border-slate-800 space-y-4">
                 <h3 className="text-sm font-bold dark:text-white flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-lg filled">auto_awesome</span>
                    Chi tiết sửa lỗi
                 </h3>
                 <div className="space-y-4">
                    <div className="p-3 bg-red-50 dark:bg-red-900/10 rounded-xl border border-red-100 dark:border-red-900/20">
                       <p className="text-[10px] font-bold text-red-600 uppercase mb-1">Grammar Error</p>
                       <p className="text-sm dark:text-slate-200">"Many people <strong>believes</strong>" → <strong>believe</strong></p>
                       <p className="text-[10px] text-slate-500 mt-1 italic">Subject-verb agreement error.</p>
                    </div>
                    <div className="p-3 bg-primary/5 rounded-xl border border-primary/10">
                       <p className="text-[10px] font-bold text-primary uppercase mb-1">Vocabulary Upgrade</p>
                       <p className="text-sm dark:text-slate-200">"A lot of problems" → <strong>Numerous challenges</strong></p>
                    </div>
                 </div>
              </div>
           </div>
        </main>
      </div>
    );
  }
  
  return (
    <div className="flex flex-col h-screen bg-slate-50 dark:bg-background-dark animate-in fade-in duration-500">
      <header className="h-16 flex items-center justify-between px-8 bg-white dark:bg-surface-dark border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="size-10 flex items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <div>
            <h2 className="font-extrabold text-lg leading-tight dark:text-white">Writing Task 2 Assistant</h2>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Environment & Globalization</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
           <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 text-xs font-bold">
              <span className="material-symbols-outlined text-sm">timer</span>
              <span>34:20 còn lại</span>
           </div>
           <button 
             onClick={() => setIsReviewing(true)}
             className="px-6 py-2 rounded-xl bg-primary text-white font-bold text-sm shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all"
           >
             Submit for Review
           </button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Essay Editor Area */}
        <div className="flex-1 p-8 overflow-y-auto bg-white dark:bg-[#15171b]">
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-surface-dark border border-slate-100 dark:border-slate-800">
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-sm font-extrabold text-slate-400 uppercase tracking-widest">The Prompt</h3>
                {lastSaved && (
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400">
                    <span className={`material-symbols-outlined text-sm ${isSaving ? 'animate-spin' : ''}`}>
                      {isSaving ? 'sync' : 'cloud_done'}
                    </span>
                    {isSaving ? 'Saving...' : `Last saved at ${lastSaved}`}
                  </div>
                )}
              </div>
              <p className="text-lg font-bold leading-relaxed dark:text-white">
                "Some people believe that the best way to solve environmental problems is to increase the price of fuel. To what extent do you agree or disagree?"
              </p>
            </div>
            
            <textarea
              value={essay}
              onChange={(e) => setEssay(e.target.value)}
              placeholder="Start typing your essay here... (Minimum 250 words)"
              className="w-full h-[600px] bg-transparent border-none focus:ring-0 text-lg leading-relaxed dark:text-slate-200 placeholder-slate-300 resize-none font-medium"
            />
            
            <div className="flex justify-between py-6 border-t border-slate-100 dark:border-slate-800 text-xs font-bold text-slate-400">
               <span>Từ đã viết: {essay.split(/\s+/).filter(Boolean).length} / 250</span>
               <span className="flex items-center gap-1"><span className="size-2 rounded-full bg-green-500" /> Auto-save active</span>
            </div>
          </div>
        </div>

        {/* AI Analysis Sidebar */}
        <div className="w-96 bg-slate-50 dark:bg-surface-dark border-l border-gray-200 dark:border-gray-800 overflow-y-auto p-6 space-y-6">
           <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold text-slate-400 uppercase tracking-widest">Live Analysis</h3>
              <span className="material-symbols-outlined text-primary filled">auto_awesome</span>
           </div>

           {/* Metrics */}
           <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Grammar', score: essay.length > 50 ? 6.5 : '...', status: essay.length > 50 ? 'good' : 'loading' },
                { label: 'Vocab', score: essay.length > 100 ? 5.5 : '...', status: essay.length > 100 ? 'warn' : 'loading' },
                { label: 'Task Response', score: '...', status: 'loading' },
                { label: 'Coherence', score: '...', status: 'loading' },
              ].map((m) => (
                <div key={m.label} className="bg-white dark:bg-[#15171b] p-4 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm">
                   <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{m.label}</p>
                   <p className={`text-xl font-extrabold ${m.status === 'good' ? 'text-primary' : m.status === 'warn' ? 'text-orange-500' : 'text-slate-300 animate-pulse'}`}>{m.score}</p>
                </div>
              ))}
           </div>

           {/* AI Suggestions */}
           <div className="space-y-4 pt-4">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Gemini Suggestions</p>
              
              <div className="bg-white dark:bg-[#15171b] p-4 rounded-2xl border border-orange-100 dark:border-orange-900/20 shadow-sm space-y-3">
                 <div className="flex items-center gap-2 text-orange-600">
                    <span className="material-symbols-outlined text-sm filled">lightbulb</span>
                    <span className="text-xs font-bold">Lexical Resource Upgrade</span>
                 </div>
                 <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed italic">"Increase the price" → "Implement a more stringent fuel taxation policy"</p>
                 <button className="text-[10px] font-extrabold text-primary hover:underline">Apply change (C1 Level)</button>
              </div>

              <div className="bg-white dark:bg-[#15171b] p-4 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-2">
                 <div className="flex items-center gap-2 text-blue-600">
                    <span className="material-symbols-outlined text-sm filled">spellcheck</span>
                    <span className="text-xs font-bold">Grammar Check</span>
                 </div>
                 <p className="text-sm text-slate-600 dark:text-slate-400">Bạn đang sử dụng quá nhiều câu đơn. Hãy thử ghép câu bằng các từ nối: <strong>Furthermore, Consequently</strong>.</p>
              </div>
           </div>

           <div className="p-4 bg-primary/5 border border-primary/10 rounded-2xl">
              <p className="text-xs font-bold text-primary mb-2">IELTS Examiner Tip</p>
              <p className="text-xs text-slate-500 leading-relaxed">Đảm bảo bạn đề cập đến cả mặt "agree" và "disagree" nếu đề bài hỏi "to what extent".</p>
           </div>
        </div>
      </div>
    </div>
  );
};
