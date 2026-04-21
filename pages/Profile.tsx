
import React from 'react';

export const Profile: React.FC = () => {
  const clearDraft = () => {
    localStorage.removeItem('ielts_writing_draft');
    alert('Bản nháp đã được xóa.');
  };

  return (
    <div className="flex flex-col gap-6 p-4 animate-in fade-in duration-500">
      <header className="flex flex-col items-center pt-8 gap-4">
        <div className="relative">
          <div className="size-24 rounded-full border-4 border-primary/20 p-1">
             <img src="https://picsum.photos/seed/alex/200" className="w-full h-full rounded-full object-cover" />
          </div>
          <div className="absolute bottom-0 right-0 bg-primary text-white p-1.5 rounded-full border-2 border-background-light dark:border-background-dark">
            <span className="material-symbols-outlined text-sm filled">edit</span>
          </div>
        </div>
        <div className="text-center">
          <h1 className="text-2xl font-bold dark:text-white">Alex Chen</h1>
          <p className="text-slate-500 font-medium">IELTS Academic Candidate</p>
        </div>
      </header>

      {/* Settings Sections */}
      <div className="space-y-6">
        <section>
          <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-2 mb-2">Offline & Storage</h3>
          <div className="bg-white dark:bg-surface-dark rounded-xl border border-slate-100 dark:border-slate-800 p-4 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 p-2 rounded-lg text-primary">
                  <span className="material-symbols-outlined filled">cloud_sync</span>
                </div>
                <div>
                  <h4 className="text-sm font-bold dark:text-white">Offline Cache</h4>
                  <p className="text-[10px] text-green-500 font-bold flex items-center gap-1">
                    <span className="size-1 bg-green-500 rounded-full" /> 42MB cached
                  </p>
                </div>
              </div>
              <button className="text-xs font-bold text-primary">Manage</button>
            </div>
            
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-orange-100 dark:bg-orange-900/30 p-2 rounded-lg text-orange-600">
                  <span className="material-symbols-outlined filled">auto_save</span>
                </div>
                <div>
                  <h4 className="text-sm font-bold dark:text-white">Auto-saved Drafts</h4>
                  <p className="text-[10px] text-slate-400 font-bold">Writing: Environment Essay</p>
                </div>
              </div>
              <button onClick={clearDraft} className="text-xs font-bold text-red-500">Delete</button>
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-2 mb-2">Study Habits</h3>
          <div className="bg-white dark:bg-surface-dark rounded-xl border border-slate-100 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800">
            <button className="w-full flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="size-8 rounded bg-orange-100 dark:bg-orange-900/20 text-orange-600 flex items-center justify-center">
                  <span className="material-symbols-outlined text-base filled">flag</span>
                </div>
                <span className="text-sm font-bold dark:text-slate-200">Daily Goal</span>
              </div>
              <div className="flex items-center gap-1 text-slate-400">
                 <span className="text-xs font-medium">30 mins</span>
                 <span className="material-symbols-outlined text-lg">chevron_right</span>
              </div>
            </button>
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <div className="size-8 rounded bg-red-100 dark:bg-red-900/20 text-red-600 flex items-center justify-center">
                  <span className="material-symbols-outlined text-base filled">notifications</span>
                </div>
                <span className="text-sm font-bold dark:text-slate-200">Study Reminders</span>
              </div>
              <div className="w-11 h-6 bg-primary rounded-full relative p-0.5">
                <div className="absolute right-0.5 top-0.5 size-5 bg-white rounded-full shadow-sm" />
              </div>
            </div>
          </div>
        </section>

        <button className="w-full h-12 rounded-xl bg-red-50 text-red-600 dark:bg-red-900/10 dark:text-red-400 font-bold text-sm">
          Sign Out
        </button>
      </div>
      
      <div className="flex flex-col items-center justify-center py-4 opacity-40">
        <div className="flex items-center gap-1.5 mb-1">
          <span className="material-symbols-outlined text-lg text-primary filled">auto_awesome</span>
          <span className="text-sm font-semibold dark:text-white">Powered by Gemini</span>
        </div>
        <p className="text-[10px] text-slate-500 font-bold">Version 2.4.0 (Build 108)</p>
      </div>
    </div>
  );
};
