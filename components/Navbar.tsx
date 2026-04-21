
import React from 'react';
import { PageType } from '../types';

interface NavbarProps {
  current: PageType;
  onNavigate: (page: PageType) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ current, onNavigate }) => {
  const items = [
    { type: PageType.HOME, label: 'Home', icon: 'home' },
    { type: PageType.PRACTICE, label: 'Practice', icon: 'assignment' },
    { type: PageType.ANALYTICS, label: 'Stats', icon: 'bar_chart' },
    { type: PageType.PROFILE, label: 'Profile', icon: 'person' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-lg border-t border-gray-100 dark:border-gray-800 max-w-md mx-auto h-[80px] pb-safe">
      <div className="flex items-center justify-around h-full px-2">
        {items.slice(0, 2).map((item) => (
          <button
            key={item.type}
            onClick={() => onNavigate(item.type)}
            className={`flex flex-col items-center justify-center gap-1 w-16 h-full transition-colors ${
              current === item.type ? 'text-primary' : 'text-text-muted dark:text-gray-500 hover:text-primary'
            }`}
          >
            <span className={`material-symbols-outlined text-[26px] ${current === item.type ? 'filled' : ''}`}>
              {item.icon}
            </span>
            <span className="text-[10px] font-bold">{item.label}</span>
          </button>
        ))}

        {/* Center AI Tutor Button */}
        <div className="relative -top-5">
          <button 
            onClick={() => onNavigate(PageType.ROADMAP)}
            className="flex items-center justify-center w-14 h-14 rounded-full bg-primary text-white shadow-xl shadow-primary/30 border-4 border-background-light dark:border-background-dark hover:scale-105 transition-transform"
          >
            <span className="material-symbols-outlined text-[28px] filled">smart_toy</span>
          </button>
          <span className={`absolute -bottom-5 left-1/2 -translate-x-1/2 text-[10px] font-bold whitespace-nowrap ${current === PageType.ROADMAP ? 'text-primary' : 'text-text-muted'}`}>
            AI Tutor
          </span>
        </div>

        {items.slice(2).map((item) => (
          <button
            key={item.type}
            onClick={() => onNavigate(item.type)}
            className={`flex flex-col items-center justify-center gap-1 w-16 h-full transition-colors ${
              current === item.type ? 'text-primary' : 'text-text-muted dark:text-gray-500 hover:text-primary'
            }`}
          >
            <span className={`material-symbols-outlined text-[26px] ${current === item.type ? 'filled' : ''}`}>
              {item.icon}
            </span>
            <span className="text-[10px] font-bold">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};
