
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
            Target Band <span className="text-primary font-bold">6.5 - 7.0</span> in <span className="text-primary font-bold">6 months</span>
          </p>
        </div>
      </div>

      {/* Timeline */}
      <div className="relative px-2 pb-10">
        <div className="absolute left-[29px] top-4 bottom-0 w-[2px] bg-slate-200 dark:bg-slate-800" />
        
        <div className="space-y-12">
          {/* Phase 1: Foundation */}
          <div className="relative flex gap-6">
            <div className="size-8 rounded-full bg-background-light dark:bg-background-dark border-4 border-primary flex items-center justify-center z-10 shadow-[0_0_15px_rgba(13,92,99,0.3)]">
              <span className="material-symbols-outlined text-primary text-[20px] filled">school</span>
            </div>
            <div className="flex-1">
              <div className="bg-white dark:bg-surface-dark rounded-2xl border-2 border-primary/20 shadow-xl overflow-hidden">
                <div className="bg-primary/5 p-4 border-b border-primary/10 flex justify-between items-center">
                  <div>
                    <h4 className="text-primary font-black text-lg">GIAI ĐOẠN 1: FOUNDATION</h4>
                    <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">Tuần 1 - 4 • Xây nền B1→B2</p>
                  </div>
                  <span className="px-2 py-1 bg-primary text-white text-[10px] font-bold rounded-lg">LIVE</span>
                </div>
                <div className="p-4 space-y-4">
                   <div className="grid grid-cols-2 gap-3">
                      <div className="bg-slate-50 dark:bg-slate-900/50 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                         <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Listening</p>
                         <p className="text-xs font-medium dark:text-slate-200">Section 1-2 + Transcript</p>
                      </div>
                      <div className="bg-slate-50 dark:bg-slate-900/50 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                         <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Reading</p>
                         <p className="text-xs font-medium dark:text-slate-200">Skimming & Scanning</p>
                      </div>
                   </div>
                   <div className="space-y-2">
                      <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                         <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                         <span>Cấu trúc Writing Task 2</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                         <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                         <span>Speaking Part 1 cơ bản</span>
                      </div>
                   </div>
                   <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                      <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 mb-2">
                        <span>Tiến độ giai đoạn</span>
                        <span>15%</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-primary w-[15%]" />
                      </div>
                   </div>
                </div>
              </div>
            </div>
          </div>

          {/* Phase 2: Skill Building */}
          <div className="relative flex gap-6 opacity-60">
            <div className="size-8 rounded-full bg-slate-200 dark:bg-slate-800 border-4 border-slate-100 dark:border-slate-900 flex items-center justify-center z-10">
              <span className="material-symbols-outlined text-slate-400 text-[18px]">construction</span>
            </div>
            <div className="flex-1">
              <div className="bg-white dark:bg-surface-dark p-5 rounded-2xl border border-slate-100 dark:border-slate-800">
                <div className="flex justify-between items-start mb-3">
                   <div>
                      <h4 className="text-base font-bold dark:text-white uppercase">GIAI ĐOẠN 2: SKILL BUILDING</h4>
                      <p className="text-[10px] font-bold text-slate-400">Tuần 5 - 12 • Target Band 5.5-6.0</p>
                   </div>
                   <span className="material-symbols-outlined text-slate-300 text-xl">lock</span>
                </div>
                <ul className="space-y-2">
                   <li className="text-xs text-slate-500 flex items-center gap-2">
                      <span className="size-1 bg-slate-300 rounded-full" />
                      Full Section 1-4 & TFNG/Headings
                   </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Phase 3: Intensive */}
          <div className="relative flex gap-6 opacity-40">
            <div className="size-8 rounded-full bg-slate-200 dark:bg-slate-800 border-4 border-slate-100 dark:border-slate-900 flex items-center justify-center z-10">
              <span className="material-symbols-outlined text-slate-400 text-[18px]">bolt</span>
            </div>
            <div className="flex-1">
              <div className="bg-white dark:bg-surface-dark p-5 rounded-2xl border border-slate-100 dark:border-slate-800">
                <h4 className="text-base font-bold dark:text-white uppercase">GIAI ĐOẠN 3: INTENSIVE</h4>
                <p className="text-[10px] font-bold text-slate-400">Tuần 13 - 20 • Target Band 6.0-6.5</p>
              </div>
            </div>
          </div>

          {/* Phase 4: Exam Mode */}
          <div className="relative flex gap-6 opacity-40">
            <div className="size-8 rounded-full bg-slate-200 dark:bg-slate-800 border-4 border-slate-100 dark:border-slate-900 flex items-center justify-center z-10">
              <span className="material-symbols-outlined text-slate-400 text-[18px]">military_tech</span>
            </div>
            <div className="flex-1">
              <div className="bg-white dark:bg-surface-dark p-5 rounded-2xl border border-slate-100 dark:border-slate-800">
                <h4 className="text-base font-bold dark:text-white uppercase">GIAI ĐOẠN 4: EXAM MODE</h4>
                <p className="text-[10px] font-bold text-slate-400">Tuần 21 - 24 • Target Band 6.5-7.0</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
