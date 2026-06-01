
import React, { useState, useEffect } from 'react';
import { PageType, SkillProgress } from '../types';
import vocabData from '../data/vocabulary.json';

interface HomeProps {
  onNavigate: (page: PageType) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const [isOffline, setIsOffline] = useState(!navigator.onLine);
  const [savedDraft, setSavedDraft] = useState<string | null>(null);
  const [dailyVocab, setDailyVocab] = useState<any[]>([]);

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Pick 5 random words for today
    const shuffled = [...vocabData].sort(() => 0.5 - Math.random());
    setDailyVocab(shuffled.slice(0, 5));

    // Check for auto-saved writing drafts
    const draft = localStorage.getItem('ielts_writing_draft');
    if (draft && draft.length > 10) setSavedDraft(draft);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const skills: SkillProgress[] = [
    { skill: 'Listening', band: 5.5, change: '+0.5', progress: 50, color: 'bg-blue-500', icon: 'headphones' },
    { skill: 'Reading', band: 5.5, progress: 50, color: 'bg-orange-500', icon: 'menu_book' },
    { skill: 'Writing', band: 5.0, change: '+0.5', progress: 40, color: 'bg-purple-500', icon: 'edit_note' },
    { skill: 'Speaking', band: 5.0, progress: 40, color: 'bg-primary', icon: 'mic' },
  ];

  return (
    <div className="py-10 animate-in fade-in duration-500 relative">
      {/* Offline Indicator */}
      {isOffline && (
        <div className="fixed top-4 right-8 z-[100] bg-orange-500 text-white px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 shadow-xl animate-bounce">
          <span className="material-symbols-outlined text-sm">cloud_off</span>
          Offline Mode
        </div>
      )}

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left & Middle Column */}
        <div className="flex-1 space-y-8">
          <header>
            <h1 className="text-4xl font-extrabold tracking-tight dark:text-white">
              Chào buổi sáng, <span className="text-primary italic underline decoration-accent-gold/40">Alex!</span>
            </h1>
            <p className="text-slate-500 dark:text-gray-400 mt-2 font-medium">
              {isOffline ? 'Chế độ ngoại tuyến đang bật - bạn vẫn có thể luyện tập các nội dung đã tải.' : 'Hãy tập trung vào kỹ năng Speaking hôm nay.'}
            </p>
          </header>

          {/* Daily Vocabulary Section */}
          <div 
            onClick={() => onNavigate(PageType.VOCABULARY)}
            className="bg-white dark:bg-surface-dark rounded-[32px] p-8 shadow-sm border border-slate-100 dark:border-slate-800 relative overflow-hidden group cursor-pointer hover:border-primary transition-all"
          >
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity pointer-events-none">
              <span className="material-symbols-outlined text-8xl">translate</span>
            </div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-black dark:text-white flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary filled">menu_book</span>
                  Vocabulary Hàng Ngày
                </h2>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Phòng lab từ vựng (5 từ/ngày) • Bấm để luyện Game & Flashcards</p>
              </div>
              <span className="px-3 py-1 bg-accent-gold/20 text-orange-700 text-[10px] font-bold rounded-full animate-pulse">Trải nghiệm Spaced Repetition</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
              {dailyVocab.map((v, i) => (
                <div key={i} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 flex flex-col justify-between hover:border-primary transition-all cursor-pointer group/card">
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-xs font-black dark:text-white group-hover/card:text-primary transition-colors">{v.word}</span>
                      {v.is_academic && (
                        <span className="text-[8px] font-bold bg-primary/20 text-primary px-1 rounded">AWL</span>
                      )}
                    </div>
                    <p className="text-[10px] text-primary font-bold">{v.level} • {v.pos}</p>
                  </div>
                  <p className="text-[10px] text-slate-500 mt-2 line-clamp-1 italic group-hover/card:line-clamp-none transition-all">{v.meaning}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Auto-save & Review Section */}
          {(savedDraft || isOffline) && (
            <section className="bg-orange-50 dark:bg-orange-900/10 border border-orange-100 dark:border-orange-800 rounded-3xl p-6">
              <div className="flex items-center justify-between mb-4">
                 <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-orange-600 filled">history</span>
                    <h2 className="text-sm font-extrabold uppercase tracking-widest text-orange-700 dark:text-orange-400">Tiếp tục ôn tập</h2>
                 </div>
              </div>
              <div className="space-y-3">
                {savedDraft && (
                  <div className="flex items-center justify-between bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-sm">
                    <div className="flex items-center gap-3">
                      <div className="size-10 rounded-xl bg-orange-100 dark:bg-orange-900/30 text-orange-600 flex items-center justify-center">
                        <span className="material-symbols-outlined text-[20px] filled">edit_document</span>
                      </div>
                      <div>
                        <p className="text-sm font-bold dark:text-white">Bản nháp Writing Task 2</p>
                        <p className="text-[10px] text-slate-400 uppercase font-bold">Tự động lưu lúc 10:24 AM</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => onNavigate(PageType.WRITING_FEEDBACK)}
                      className="px-4 py-1.5 rounded-lg bg-orange-600 text-white text-xs font-bold hover:bg-orange-700 transition-colors"
                    >
                      Tiếp tục
                    </button>
                  </div>
                )}
                <div className="flex items-center justify-between bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="size-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                      <span className="material-symbols-outlined text-[20px] filled">download_done</span>
                    </div>
                    <div>
                      <p className="text-sm font-bold dark:text-white">Listening Mock Test 4</p>
                      <p className="text-[10px] text-slate-400 uppercase font-bold">Sẵn sàng ngoại tuyến</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => onNavigate(PageType.LISTENING_TEST)}
                    className="px-4 py-1.5 rounded-lg border border-primary/20 text-primary text-xs font-bold hover:bg-primary/5 transition-colors"
                  >
                    Mở đề
                  </button>
                </div>
              </div>
            </section>
          )}

          {/* Featured Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-primary rounded-3xl p-8 text-white relative overflow-hidden group hover:shadow-2xl hover:shadow-primary/20 transition-all cursor-pointer" onClick={() => onNavigate(PageType.SPEAKING_TUTOR)}>
              <div className="absolute top-0 right-0 p-8 opacity-20 transform translate-x-4 -translate-y-4 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-9xl">mic</span>
              </div>
              <div className="relative z-10 space-y-4">
                <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold backdrop-blur-md border border-white/10 uppercase tracking-widest">Recommended</span>
                <h3 className="text-3xl font-bold leading-tight">Mô phỏng Speaking Part 2</h3>
                <p className="text-white/80 font-medium max-w-xs">Luyện tập "Describe a historical event" với phản hồi AI tức thì.</p>
                <div className="flex items-center gap-3 pt-2">
                   <div className="size-10 rounded-full bg-white flex items-center justify-center text-primary shadow-lg">
                      <span className="material-symbols-outlined filled">play_arrow</span>
                   </div>
                   <span className="text-sm font-bold tracking-wide">12 phút luyện tập</span>
                </div>
              </div>
            </div>

            <div className="bg-surface-light dark:bg-surface-dark border border-gray-100 dark:border-gray-800 rounded-3xl p-8 relative overflow-hidden hover:border-orange-500/30 transition-all group cursor-pointer" onClick={() => onNavigate(PageType.WRITING_FEEDBACK)}>
               <div className="flex justify-between items-start mb-6">
                  <div className="size-12 rounded-2xl bg-orange-100 dark:bg-orange-900/20 text-orange-600 flex items-center justify-center">
                    <span className="material-symbols-outlined filled">edit_note</span>
                  </div>
                  <span className="text-xs font-bold text-orange-600 bg-orange-50 dark:bg-orange-900/30 px-3 py-1 rounded-full">New Topic</span>
               </div>
               <h3 className="text-2xl font-bold dark:text-white mb-2">Writing Task 2: Environment</h3>
               <p className="text-slate-500 dark:text-gray-400 text-sm leading-relaxed mb-6">Gemini vừa chuẩn bị một bộ từ vựng C1 về chủ đề biến đổi khí hậu cho bạn.</p>
               <div className="flex items-center gap-4 text-xs font-bold text-slate-400">
                  <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">schedule</span> 40m</span>
                  <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">auto_fix_high</span> AI Feedback</span>
               </div>
            </div>
          </div>

          {/* Skills Grid for Desktop */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold dark:text-white">Tiến độ chi tiết</h2>
              <button onClick={() => onNavigate(PageType.ANALYTICS)} className="text-primary text-sm font-bold hover:underline">Phân tích chuyên sâu</button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {skills.map((s) => (
                <div key={s.skill} className="bg-white dark:bg-surface-dark p-6 rounded-2xl border border-gray-100 dark:border-gray-800 hover:shadow-xl hover:shadow-slate-200/50 dark:hover:shadow-none transition-all">
                  <div className="flex justify-between items-center mb-4">
                    <div className={`size-10 rounded-xl ${s.color} bg-opacity-10 text-${s.color.split('-')[1]}-600 flex items-center justify-center`}>
                      <span className="material-symbols-outlined">{s.icon}</span>
                    </div>
                    {s.change && <span className="text-[10px] font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded">{s.change}</span>}
                  </div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{s.skill}</p>
                  <div className="flex items-baseline gap-1 mt-1">
                    <span className="text-3xl font-extrabold dark:text-white">{s.band.toFixed(1)}</span>
                    <span className="text-xs font-bold text-slate-400">Band</span>
                  </div>
                  <div className="mt-4 h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className={`${s.color} h-full rounded-full`} style={{ width: `${s.progress}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Sidebar Column */}
        <div className="w-full lg:w-80 space-y-6">
          <div className="bg-white dark:bg-surface-dark rounded-3xl border border-slate-100 dark:border-slate-800 p-6 shadow-sm">
             <div className="flex items-center gap-2 mb-4">
               <span className="material-symbols-outlined text-primary text-[20px] filled">auto_awesome</span>
               <h3 className="text-sm font-extrabold uppercase tracking-widest text-slate-400">Gemini Insight</h3>
             </div>
             <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
               Bạn thường gặp khó khăn với các từ vựng <strong>Academic</strong> trong kỹ năng Speaking. Gemini gợi ý bạn luyện tập bộ 20 collocations về "Society".
             </p>
             <button className="mt-4 w-full py-2.5 rounded-xl border-2 border-primary/20 text-primary font-bold text-xs hover:bg-primary hover:text-white transition-all">Học Collocations ngay</button>
          </div>

          <div className="bg-white dark:bg-surface-dark rounded-3xl border border-slate-100 dark:border-slate-800 p-6 shadow-sm">
             <h3 className="text-sm font-extrabold uppercase tracking-widest text-slate-400 mb-4">Lịch học hôm nay</h3>
             <div className="space-y-4">
               {[
                 { time: 'Phiên 1 (40\')', title: 'Vocab + Nghe/Đọc', type: 'Core', done: true, page: PageType.PRACTICE },
                 { time: 'Phiên 2 (40\')', title: 'Nói/Viết + Sửa lỗi', type: 'Production', done: false, page: PageType.SPEAKING_TUTOR },
                 { time: 'Hàng ngày', title: '5-8 Từ vựng mới', type: 'Vocabulary', done: false, page: PageType.PRACTICE },
               ].map((item, i) => (
                 <div key={i} className="flex gap-4 group cursor-pointer" onClick={() => onNavigate(item.page)}>
                    <div className="flex flex-col items-center">
                       <div className={`size-3 rounded-full ${item.done ? 'bg-primary' : 'border-2 border-slate-200'} group-hover:border-primary`} />
                       <div className="flex-1 w-[2px] bg-slate-100 dark:bg-slate-800 mt-1" />
                    </div>
                    <div className="pb-4">
                       <p className={`text-xs font-bold transition-colors ${item.done ? 'text-slate-400 line-through' : 'text-slate-900 dark:text-white group-hover:text-primary'}`}>{item.title}</p>
                       <span className="text-[10px] text-slate-400">{item.time} • {item.type}</span>
                    </div>
                 </div>
               ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};
