
import React from 'react';

export const Roadmap: React.FC = () => {
  return (
    <div className="flex flex-col gap-6 p-4 animate-in fade-in duration-500">
      <header className="flex flex-col items-center pt-4">
        <h1 className="text-xl font-bold dark:text-white">Your AI Roadmap</h1>
        <div className="flex items-center gap-1 mt-1">
          <span className="material-symbols-outlined text-[14px] text-primary filled">spark</span>
          <span className="text-[10px] font-bold uppercase tracking-widest text-primary">Gemini Generated</span>
        </div>
      </header>

      {/* Daily Commitment */}
      <div className="bg-white dark:bg-surface-dark rounded-2xl p-5 shadow-lg border border-slate-100 dark:border-slate-800 relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex justify-between items-start mb-4">
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-widest mb-1">Daily Commitment</p>
            <h2 className="text-lg font-bold leading-tight dark:text-white">How much time can you commit?</h2>
          </div>
          <span className="material-symbols-outlined text-primary bg-primary/10 p-2 rounded-lg filled">timer</span>
        </div>
        <div className="grid grid-cols-4 gap-2 mb-4 bg-slate-100 dark:bg-slate-900 p-1 rounded-xl">
          {['30m', '1h', '2h', '3h+'].map((t, i) => (
            <button 
              key={t}
              className={`h-9 rounded-lg text-sm font-bold transition-all ${i === 1 ? 'bg-white dark:bg-primary shadow-sm text-primary dark:text-white' : 'text-slate-500'}`}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span className="material-symbols-outlined text-accent-gold text-lg filled">bolt</span>
          <p className="font-medium text-slate-700 dark:text-gray-200">
            Target Band 7.0 in <span className="text-primary font-bold">3 months</span>
          </p>
        </div>
      </div>

      {/* Timeline */}
      <div className="relative px-2">
        <div className="absolute left-[29px] top-4 bottom-0 w-[2px] bg-slate-200 dark:bg-slate-800" />
        
        <div className="space-y-10">
          {/* Node 1: Completed */}
          <div className="relative flex gap-6">
            <div className="size-8 rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/30 z-10 border-4 border-background-light dark:border-background-dark">
              <span className="material-symbols-outlined text-white text-[18px] font-bold">check</span>
            </div>
            <div className="flex-1 opacity-60">
              <div className="bg-white dark:bg-surface-dark p-4 rounded-xl border border-slate-100 dark:border-slate-800">
                <div className="flex justify-between items-start mb-1">
                  <span className="text-[10px] font-bold text-primary uppercase bg-primary/10 px-2 py-0.5 rounded-full">Completed</span>
                  <span className="text-xs text-slate-400">Oct 01</span>
                </div>
                <h3 className="text-base font-bold dark:text-white">Diagnostic Test</h3>
                <p className="text-sm text-slate-500">Result: Band 6.0 (Foundation required)</p>
              </div>
            </div>
          </div>

          {/* Node 2: Current Focus */}
          <div className="relative flex gap-6">
            <div className="size-8 rounded-full bg-background-light dark:bg-background-dark border-4 border-primary flex items-center justify-center z-10 shadow-[0_0_15px_rgba(13,92,99,0.3)]">
              <span className="material-symbols-outlined text-primary text-[20px] filled">menu_book</span>
            </div>
            <div className="flex-1">
              <div className="bg-white dark:bg-surface-dark rounded-xl border-2 border-primary/20 shadow-xl overflow-hidden">
                <div 
                  className="h-24 bg-cover bg-center flex items-end p-4 bg-gradient-to-t from-black/80"
                  style={{ backgroundImage: `url('https://picsum.photos/seed/foundation/400/200')` }}
                >
                  <div>
                    <h4 className="text-white font-bold text-lg leading-tight">Phase 1: Foundation</h4>
                    <p className="text-gray-300 text-[10px] font-medium uppercase tracking-wider">Weeks 1-2 • Vocab & Listening</p>
                  </div>
                </div>
                <div className="p-4 space-y-3">
                   <div className="flex items-start gap-3">
                      <div className="size-4 mt-1 rounded border border-slate-300 flex items-center justify-center shrink-0">
                         <div className="size-2 bg-primary/20 rounded-sm" />
                      </div>
                      <span className="text-sm text-slate-600 dark:text-slate-300 leading-tight">High-frequency Vocabulary Expansion (500 words)</span>
                   </div>
                   <div className="flex items-start gap-3">
                      <div className="size-4 mt-1 rounded border border-slate-300 flex items-center justify-center shrink-0">
                         <div className="size-2 bg-primary/20 rounded-sm" />
                      </div>
                      <span className="text-sm text-slate-600 dark:text-slate-300 leading-tight">Listening Part 1: Drill numbers & spelling</span>
                   </div>
                   <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
                      <span className="text-[10px] font-bold text-slate-400">24% Complete</span>
                      <button className="text-primary text-xs font-bold flex items-center gap-1">
                        Resume <span className="material-symbols-outlined text-sm">arrow_forward</span>
                      </button>
                   </div>
                </div>
              </div>
            </div>
          </div>

          {/* Node 3: Future */}
          <div className="relative flex gap-6 opacity-40">
            <div className="size-8 rounded-full bg-slate-200 dark:bg-slate-800 border-4 border-slate-100 dark:border-slate-900 flex items-center justify-center z-10">
              <span className="material-symbols-outlined text-slate-400 text-[18px]">lock</span>
            </div>
            <div className="flex-1">
              <div className="bg-white dark:bg-surface-dark p-4 rounded-xl border border-slate-100 dark:border-slate-800">
                <h4 className="text-base font-bold dark:text-white">Phase 2: Deep Dive</h4>
                <p className="text-xs text-slate-500 uppercase tracking-widest mt-1">Weeks 3-4</p>
                <div className="mt-2 flex gap-2">
                   <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-900 text-[10px] font-bold text-slate-500">Writing Task 2</span>
                   <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-900 text-[10px] font-bold text-slate-500">Speaking Fluency</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
