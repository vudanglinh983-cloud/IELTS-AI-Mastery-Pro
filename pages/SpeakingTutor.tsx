
import React, { useState, useEffect } from 'react';

interface SpeakingTutorProps {
  onBack: () => void;
}

export const SpeakingTutor: React.FC<SpeakingTutorProps> = ({ onBack }) => {
  const [isListening, setIsListening] = useState(false);
  const [timer, setTimer] = useState(105); // 01:45
  const [feedbackEnabled, setFeedbackEnabled] = useState(true);

  useEffect(() => {
    let interval: any;
    if (isListening && timer > 0) {
      interval = setInterval(() => setTimer(t => t - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [isListening, timer]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-background-light dark:bg-background-dark animate-in slide-in-from-right duration-500">
      <header className="flex items-center justify-between p-4 sticky top-0 z-20 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md">
        <button onClick={onBack} className="flex items-center justify-center size-10 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-500">
          <span className="material-symbols-outlined">close</span>
        </button>
        <div className="flex flex-col items-center">
          <h1 className="text-base font-bold dark:text-white">Part 2: Long Turn</h1>
          <span className="text-xs font-medium text-slate-400">IELTS Speaking</span>
        </div>
        <button onClick={onBack} className="px-3 py-1.5 rounded-full bg-red-50 text-red-600 text-xs font-bold dark:bg-red-900/20 dark:text-red-400">
          End
        </button>
      </header>

      <main className="flex-1 overflow-y-auto pb-40 no-scrollbar p-6 space-y-6">
        {/* Timer */}
        <div className="flex justify-center">
          <div className="flex items-center gap-2 bg-slate-900/5 dark:bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-slate-200/50 dark:border-slate-700/50">
            <span className={`material-symbols-outlined text-primary text-[20px] ${isListening ? 'animate-pulse' : ''} filled`}>timer</span>
            <span className="text-2xl font-bold font-mono tracking-wider dark:text-slate-200">{formatTime(timer)}</span>
          </div>
        </div>

        {/* Topic Card */}
        <div className="relative w-full rounded-2xl overflow-hidden bg-white dark:bg-surface-dark shadow-lg border border-slate-100 dark:border-slate-800">
          <div className="h-1.5 w-full bg-primary" />
          <div className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div className="inline-flex px-2.5 py-1 rounded-md bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
                Topic Card
              </div>
              <span className="material-symbols-outlined text-slate-300">import_contacts</span>
            </div>
            <h2 className="text-2xl font-bold dark:text-white leading-tight mb-6">Describe a book you read recently</h2>
            <div className="space-y-3 relative">
              <div className="absolute left-[7px] top-2 bottom-2 w-0.5 bg-slate-100 dark:bg-slate-700 rounded-full" />
              {['What it is', 'Who wrote it', 'What it is about', 'Explain why you liked it'].map((text, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <div className="size-4 mt-1 rounded-full border-2 border-primary bg-white dark:bg-slate-800 shrink-0 z-10" />
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-300">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Feedback Toggle */}
        <div className="flex items-center justify-between p-4 rounded-xl bg-primary/5 border border-primary/10">
          <div className="flex gap-3 items-center">
            <div className="bg-white dark:bg-primary/20 p-2 rounded-lg text-primary shadow-sm">
              <span className="material-symbols-outlined filled">auto_fix_high</span>
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-bold dark:text-white">Live Feedback</span>
              <span className="text-xs text-slate-500">Real-time B2-C1 suggestions</span>
            </div>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input 
              type="checkbox" 
              checked={feedbackEnabled} 
              onChange={() => setFeedbackEnabled(!feedbackEnabled)} 
              className="sr-only peer" 
            />
            <div className="w-11 h-6 bg-slate-200 rounded-full peer peer-checked:bg-primary after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
          </label>
        </div>

        {/* Dialogue Stream */}
        <div className="flex flex-col gap-4">
          <div className="flex gap-3 items-end">
            <div className="size-8 rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-slate-700 dark:to-slate-600 flex items-center justify-center shrink-0 border border-white dark:border-slate-700 shadow-sm">
              <span className="material-symbols-outlined text-sm text-primary dark:text-white filled">smart_toy</span>
            </div>
            <div className="flex flex-col gap-1 max-w-[85%]">
              <span className="text-[10px] font-bold text-slate-400 ml-1 uppercase">Gemini Examiner</span>
              <div className="p-3.5 bg-slate-100 dark:bg-slate-800 rounded-2xl rounded-bl-sm text-sm dark:text-slate-200 leading-relaxed">
                You have 1 minute to prepare. I will tell you when to start speaking.
              </div>
            </div>
          </div>

          {isListening && (
            <div className="flex gap-3 items-end flex-row-reverse animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="size-8 rounded-full bg-slate-200 overflow-hidden border border-white">
                <img src="https://picsum.photos/seed/alex/100" className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col gap-1 items-end max-w-[85%]">
                <span className="text-[10px] font-bold text-slate-400 mr-1 uppercase">You (Speaking...)</span>
                <div className="p-4 bg-primary text-white rounded-2xl rounded-br-sm text-base leading-relaxed shadow-lg">
                  <span className="opacity-80">I'd like to talk about a book called "Atomic Habits". It's a non-fiction book </span>
                  <span className="relative group cursor-help border-b border-accent-gold/60 pb-0.5 font-bold">
                    written by
                    <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max px-2 py-1 bg-accent-gold text-white text-xs rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">authored by (C1)</span>
                  </span>
                  <span className="opacity-80"> James Clear. It essentially explains how tiny changes can lead to...</span>
                  <span className="animate-pulse inline-block w-1 h-4 bg-white/50 ml-1 align-middle rounded-full"></span>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Floating Control */}
      <div className="fixed bottom-0 w-full max-w-md bg-gradient-to-t from-background-light via-background-light dark:from-background-dark dark:via-background-dark to-transparent pt-12 pb-8 px-6 flex flex-col items-center z-30">
        <p className={`text-sm font-bold text-primary mb-4 transition-opacity ${isListening ? 'opacity-100 animate-pulse' : 'opacity-60'}`}>
          {isListening ? 'Listening...' : 'Tap to start speaking'}
        </p>
        <button 
          onClick={() => setIsListening(!isListening)}
          className={`group relative flex items-center justify-center size-20 rounded-full transition-all shadow-xl active:scale-95 ${
            isListening ? 'bg-primary text-white shadow-primary/30' : 'bg-white dark:bg-surface-dark text-primary border border-primary/20'
          }`}
        >
          {isListening && (
            <>
              <span className="absolute inset-0 rounded-full border border-primary/30 animate-ping opacity-75"></span>
              <span className="absolute -inset-3 rounded-full border border-primary/10 animate-[ping_1.5s_ease-in-out_infinite] opacity-50"></span>
            </>
          )}
          <div className="relative z-10 flex gap-1 items-end h-6">
            {[1,2,3,4,5].map(i => (
              <div 
                key={i} 
                className={`w-1 rounded-full transition-all ${isListening ? 'bg-white animate-music' : 'bg-primary h-2'}`}
                style={{ animationDelay: `${i * 0.1}s`, height: isListening ? 'auto' : `${i * 4}px` }}
              />
            ))}
          </div>
        </button>
        <p className="text-xs text-slate-400 font-medium mt-4">Tap to {isListening ? 'pause' : 'resume'}</p>
      </div>
    </div>
  );
};
