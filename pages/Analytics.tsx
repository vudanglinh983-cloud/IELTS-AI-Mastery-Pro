
import React from 'react';

export const Analytics: React.FC = () => {
  return (
    <div className="flex flex-col gap-6 p-4 animate-in fade-in duration-500">
      <header className="flex items-center justify-between">
        <h1 className="text-xl font-bold dark:text-white">Performance Analytics</h1>
        <div className="h-8 w-8 rounded-full bg-surface-dark border border-slate-700 overflow-hidden">
          <img src="https://picsum.photos/seed/alex/100" className="w-full h-full object-cover" />
        </div>
      </header>

      {/* Date Filter */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar">
        {['Last 7 Days', 'Month', 'All Time'].map((t, i) => (
          <button 
            key={t}
            className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${i === 0 ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 text-slate-600'}`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Gemini Insight */}
      <div className="relative overflow-hidden rounded-2xl bg-[#1A1B1D] border border-indigo-500/30 p-5">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-purple-500/10 to-primary/10 opacity-50 blur-xl" />
        <div className="relative z-10 space-y-3">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 text-[20px] filled">auto_awesome</span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-300">Gemini Insights</span>
          </div>
          <p className="text-slate-200 text-base leading-relaxed">
            Your <span className="font-bold text-white border-b-2 border-accent-teal/50">Speaking</span> fluency has increased by 15%, but <span className="font-bold text-white border-b-2 border-accent-amber/50">Writing</span> coherence needs attention.
          </p>
          <button className="flex items-center justify-center gap-2 h-9 px-4 rounded-lg bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-200 text-sm font-semibold border border-indigo-500/30 transition-all">
            Review 'Task 2 Structures' <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </div>
      </div>

      {/* Scores Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Overall Band */}
        <div className="bg-white dark:bg-surface-dark rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col justify-between h-[180px]">
           <div className="flex justify-between items-start">
              <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Overall Band</h3>
              <span className="inline-flex items-center gap-1 rounded-md bg-green-500/10 px-2 py-1 text-xs font-bold text-green-600">+0.5</span>
           </div>
           <div className="flex items-baseline gap-2">
              <span className="text-5xl font-extrabold dark:text-white tracking-tighter">7.5</span>
              <span className="text-slate-400 text-lg font-medium">/ 9.0</span>
           </div>
           <div className="space-y-1">
              <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-primary w-[83%]" />
              </div>
              <div className="flex justify-between text-[10px] font-bold text-slate-400">
                <span>BASIC</span>
                <span>COMPETENT</span>
                <span>EXPERT</span>
              </div>
           </div>
        </div>

        {/* Chart Card Placeholder */}
        <div className="bg-white dark:bg-surface-dark rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800 h-[180px]">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-bold dark:text-white">Score Projection</h3>
            <div className="flex gap-2">
               <div className="flex items-center gap-1"><span className="size-2 rounded-full bg-primary" /><span className="text-[8px] font-bold text-slate-400 uppercase">You</span></div>
               <div className="flex items-center gap-1"><span className="size-2 rounded-full bg-slate-300" /><span className="text-[8px] font-bold text-slate-400 uppercase">Avg</span></div>
            </div>
          </div>
          <div className="h-20 w-full relative flex items-end justify-between px-2">
             {[30, 45, 40, 60, 80, 75].map((h, i) => (
               <div key={i} className="w-4 bg-primary/20 rounded-t-sm relative" style={{ height: `${h}%` }}>
                 <div className="absolute bottom-0 w-full bg-primary rounded-t-sm" style={{ height: '40%' }} />
               </div>
             ))}
             <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-slate-200 dark:bg-slate-800" />
          </div>
          <div className="flex justify-between mt-2 text-[8px] font-bold text-slate-400 px-1">
             <span>Wk 1</span><span>Wk 2</span><span>Wk 3</span><span>Wk 4</span><span>NOW</span>
          </div>
        </div>
      </div>
    </div>
  );
};
