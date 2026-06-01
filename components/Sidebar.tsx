
import React from 'react';
import { PageType } from '../types';

interface SidebarProps {
  current: PageType;
  onNavigate: (page: PageType) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ current, onNavigate }) => {
  const menuItems = [
    { type: PageType.HOME, label: 'Dashboard', icon: 'dashboard' },
    { type: PageType.VOCABULARY, label: 'Từ vựng Spaced Rep', icon: 'translate' },
    { type: PageType.PRACTICE, label: 'Luyện tập', icon: 'menu_book' },
    { type: PageType.ROADMAP, label: 'Lộ trình AI', icon: 'route' },
    { type: PageType.ANALYTICS, label: 'Thống kê', icon: 'insights' },
  ];

  const secondaryItems = [
    { type: PageType.PROFILE, label: 'Cá nhân', icon: 'person' },
  ];

  return (
    <aside className="w-64 h-screen sticky top-0 bg-white dark:bg-surface-dark border-r border-gray-200 dark:border-gray-800 flex flex-col z-50">
      <div className="p-6 flex items-center gap-3">
        <div className="size-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
          <span className="material-symbols-outlined filled">school</span>
        </div>
        <div>
          <h1 className="text-xl font-extrabold tracking-tight text-primary dark:text-white leading-none">IELTS AI</h1>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Mastery Pro</span>
        </div>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.type}
            onClick={() => onNavigate(item.type)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all group ${
              current === item.type 
                ? 'bg-primary text-white shadow-md shadow-primary/20' 
                : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-primary'
            }`}
          >
            <span className={`material-symbols-outlined text-[22px] ${current === item.type ? 'filled' : 'group-hover:filled'}`}>
              {item.icon}
            </span>
            <span className="text-sm">{item.label}</span>
          </button>
        ))}

        <div className="pt-6 pb-2 px-4">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Quick Actions</p>
        </div>
        <button 
          onClick={() => onNavigate(PageType.SPEAKING_TUTOR)}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-primary hover:bg-primary/5 transition-all"
        >
          <span className="material-symbols-outlined text-[22px]">mic</span>
          <span className="text-sm">Speaking Lab</span>
        </button>
        <button 
          onClick={() => onNavigate(PageType.WRITING_FEEDBACK)}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-orange-600 hover:bg-orange-50 dark:hover:bg-orange-900/10 transition-all"
        >
          <span className="material-symbols-outlined text-[22px]">edit_note</span>
          <span className="text-sm">Writing Analysis</span>
        </button>
      </nav>

      <div className="p-4 border-t border-gray-100 dark:border-gray-800">
        {secondaryItems.map((item) => (
          <button
            key={item.type}
            onClick={() => onNavigate(item.type)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${
              current === item.type 
                ? 'bg-primary/10 text-primary' 
                : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <span className="material-symbols-outlined text-[22px]">{item.icon}</span>
            <span className="text-sm">{item.label}</span>
          </button>
        ))}
        
        <div className="mt-4 p-4 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 text-white relative overflow-hidden group">
           <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:rotate-12 transition-transform">
             <span className="material-symbols-outlined text-4xl filled">auto_awesome</span>
           </div>
           <p className="text-[10px] font-bold text-slate-400 mb-1">Upgrade</p>
           <p className="text-xs font-bold leading-tight">Unlock Band 8.0+ Features</p>
           <button className="mt-3 w-full py-1.5 bg-primary text-[10px] font-bold rounded-lg">Upgrade Now</button>
        </div>
      </div>
    </aside>
  );
};
