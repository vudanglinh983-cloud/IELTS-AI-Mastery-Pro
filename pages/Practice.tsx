
import React, { useState } from 'react';
import { PageType, ReadingLesson } from '../types';
import { GoogleGenAI } from "@google/genai";
import { generateSmartReadingLesson } from '../services/readingGenerator';
import { SmartReadingLesson } from '../components/SmartReadingLesson';

type SkillTab = 'listening' | 'reading' | 'writing' | 'speaking';

interface Material {
  id: string;
  title: string;
  level: string;
  duration: string;
  type: 'video' | 'pdf' | 'test' | 'article' | 'smart';
  tags: string[];
}

export const Practice: React.FC<{ onNavigate: (page: PageType) => void }> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState<SkillTab>('listening');
  const [searchQuery, setSearchQuery] = useState('');
  const [aiResults, setAiResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [smartLesson, setSmartLesson] = useState<ReadingLesson | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const materials: Record<SkillTab, Material[]> = {
    listening: [
      { id: 'l1', title: 'Phase 1: Section 1 Numbers & Names', level: 'Band 5.0+', duration: '15m', type: 'test', tags: ['Foundation', 'B1-B2'] },
      { id: 'l2', title: 'Section 2: Map & Diagram Labeling', level: 'Band 5.5+', duration: '20m', type: 'video', tags: ['Phase 1'] },
      { id: 'l3', title: 'Intensive Listening Section 1-2', level: 'Band 6.0+', duration: '25m', type: 'test', tags: ['Skill Building'] },
    ],
    reading: [
      { id: 'smart-entry', title: 'AI Smart Reading: Daily Topics', level: 'Adaptive', duration: '15-20m', type: 'smart', tags: ['AI Generated', 'New Content'] },
      { id: 'r1', title: 'Skimming Passages for Main Ideas', level: 'Band 5.5+', duration: '20m', type: 'article', tags: ['Foundation'] },
      { id: 'r2', title: 'Scanning for Specific Keywords', level: 'Band 5.5+', duration: '15m', type: 'test', tags: ['Phase 1'] },
      { id: 'r3', title: 'Foundation: 1 Passage/Day Habit', level: 'Band 5.0+', duration: '30m', type: 'test', tags: ['Giai đoạn 1'] },
    ],
    writing: [
      { id: 'w0', title: 'Task 2: The Perfect Introduction', level: 'Band 5.0+', duration: '15m', type: 'article', tags: ['Structure'] },
      { id: 'w1', title: 'Task 2: Body Paragraph PEE Model', level: 'Band 6.0+', duration: '20m', type: 'pdf', tags: ['Phase 1'] },
      { id: 'w2', title: 'Task 2: Conclusion Strategies', level: 'Band 5.5+', duration: '15m', type: 'article', tags: ['Foundation'] },
    ],
    speaking: [
      { id: 's0', title: 'Part 1: Hobbies & Personal Interests', level: 'Band 5.0+', duration: '15m', type: 'video', tags: ['Foundation'] },
      { id: 's1', title: 'Natural Fillers for Fluency', level: 'Band 5.5+', duration: '12m', type: 'test', tags: ['Phase 1'] },
      { id: 's2', title: 'Part 1: Common Mistakes for 5.5', level: 'Band 5.0+', duration: '10m', type: 'video', tags: ['Correction'] },
    ]
  };

  const handleAiSearch = async () => {
    if (!searchQuery) return;
    setIsSearching(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Find the most reputable and latest IELTS ${activeTab} study materials, topics or mock tests for 2024-2025. Query: ${searchQuery}`,
        config: {
          tools: [{ googleSearch: {} }],
        },
      });
      
      const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
      setAiResults(chunks);
    } catch (error) {
      console.error("Search failed", error);
    } finally {
      setIsSearching(false);
    }
  };

  const startSmartReading = async () => {
    setIsGenerating(true);
    try {
      const lesson = await generateSmartReadingLesson('B2');
      setSmartLesson(lesson);
    } catch (error) {
      console.error("Failed to generate smart lesson", error);
    } finally {
      setIsGenerating(false);
    }
  };

  if (smartLesson) {
    return (
      <div className="py-10 max-w-6xl mx-auto px-4">
        <button 
          onClick={() => setSmartLesson(null)}
          className="mb-6 flex items-center gap-2 text-slate-500 hover:text-primary transition-colors font-bold text-sm"
        >
          <span className="material-symbols-outlined text-lg">arrow_back</span>
          Quay lại kho tài liệu
        </button>
        <SmartReadingLesson 
          lesson={smartLesson} 
          onComplete={(score) => {
            console.log("Completed with score:", score);
          }} 
        />
      </div>
    );
  }

  return (
    <div className="py-10 space-y-8 animate-in fade-in duration-500 max-w-6xl mx-auto px-4">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight dark:text-white">Kho tài liệu luyện tập</h1>
          <p className="text-slate-500 dark:text-gray-400 mt-2">Được cập nhật hàng ngày bởi chuyên gia và AI.</p>
        </div>
        
        <div className="flex bg-slate-100 dark:bg-slate-800 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-700">
          {(['listening', 'reading', 'writing', 'speaking'] as SkillTab[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-xl text-sm font-bold capitalize transition-all ${
                activeTab === tab 
                ? 'bg-white dark:bg-primary text-primary dark:text-white shadow-sm' 
                : 'text-slate-500 hover:text-primary'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </header>

      {/* AI Discovery Tool */}
      <section className="bg-gradient-to-r from-primary/5 to-accent-teal/5 border border-primary/20 rounded-3xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <span className="material-symbols-outlined text-primary filled">auto_awesome</span>
          <h2 className="text-sm font-extrabold uppercase tracking-widest text-primary">AI Material Discovery</h2>
        </div>
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">search</span>
            <input 
              type="text" 
              placeholder={`Tìm kiếm đề ${activeTab} mới nhất từ Google...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAiSearch()}
              className="w-full pl-12 pr-4 py-3 rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-surface-dark focus:border-primary transition-all outline-none"
            />
          </div>
          <button 
            onClick={handleAiSearch}
            disabled={isSearching}
            className="px-8 py-3 bg-primary text-white font-bold rounded-2xl shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50"
          >
            {isSearching ? 'Đang tìm...' : 'Tìm bằng AI'}
          </button>
        </div>

        {aiResults.length > 0 && (
          <div className="mt-6 space-y-3 animate-in slide-in-from-top-4">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Nguồn uy tín tìm thấy:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {aiResults.map((chunk, idx) => (
                chunk.web && (
                  <a 
                    key={idx} 
                    href={chunk.web.uri} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 bg-white dark:bg-surface-dark rounded-xl border border-slate-100 dark:border-slate-800 hover:border-primary transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-primary text-[20px]">language</span>
                      <span className="text-sm font-bold dark:text-slate-200 truncate max-w-[200px]">{chunk.web.title}</span>
                    </div>
                    <span className="material-symbols-outlined text-slate-300 group-hover:text-primary">open_in_new</span>
                  </a>
                )
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Material Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {materials[activeTab].map((m) => (
          <div 
            key={m.id} 
            className="bg-white dark:bg-surface-dark rounded-3xl border border-slate-100 dark:border-slate-800 p-6 flex flex-col justify-between hover:shadow-xl transition-all group"
          >
            <div>
              <div className="flex justify-between items-start mb-4">
                <div className={`size-12 rounded-2xl flex items-center justify-center transition-transform group-hover:rotate-6 ${
                  m.type === 'test' ? 'bg-red-50 text-red-600' :
                  m.type === 'video' ? 'bg-blue-50 text-blue-600' :
                  m.type === 'pdf' ? 'bg-orange-50 text-orange-600' : 
                  m.type === 'smart' ? 'bg-primary/10 text-primary' : 'bg-green-50 text-green-600'
                }`}>
                  <span className="material-symbols-outlined filled">
                    {m.type === 'test' ? 'quiz' : m.type === 'video' ? 'play_circle' : m.type === 'pdf' ? 'picture_as_pdf' : m.type === 'smart' ? 'auto_awesome' : 'description'}
                  </span>
                </div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{m.duration}</span>
              </div>
              <h3 className="text-lg font-bold leading-tight mb-2 dark:text-white group-hover:text-primary transition-colors">{m.title}</h3>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[10px] font-extrabold text-slate-500">{m.level}</span>
                {m.tags.map(tag => (
                  <span key={tag} className="px-2 py-0.5 rounded-md bg-primary/5 text-primary text-[10px] font-extrabold">#{tag}</span>
                ))}
              </div>
            </div>
            
            <button 
              disabled={m.type === 'smart' && isGenerating}
              onClick={() => {
                if (m.type === 'smart') startSmartReading();
                else if (activeTab === 'speaking') onNavigate(PageType.SPEAKING_TUTOR);
                else if (activeTab === 'writing') onNavigate(PageType.WRITING_FEEDBACK);
                else if (activeTab === 'listening') onNavigate(PageType.LISTENING_TEST);
                else if (activeTab === 'reading') onNavigate(PageType.READING_TEST);
              }}
              className="w-full py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-bold text-sm hover:bg-primary hover:text-white transition-all flex items-center justify-center gap-2 group-disabled:opacity-50"
            >
              {m.type === 'smart' && isGenerating ? 'Đang tạo bài...' : 'Bắt đầu học'}
              <span className="material-symbols-outlined text-lg">arrow_forward</span>
            </button>
          </div>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="bg-slate-900 rounded-3xl p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <span className="material-symbols-outlined text-[120px]">history_edu</span>
        </div>
        <div className="relative z-10">
          <h2 className="text-2xl font-bold mb-2">Bạn muốn thử bài thi đầy đủ?</h2>
          <p className="text-slate-400 max-w-md">Làm bài thi thử 2 tiếng 45 phút để đánh giá chính xác band điểm hiện tại của bạn.</p>
        </div>
        <button className="relative z-10 px-10 py-4 bg-primary rounded-2xl font-bold shadow-xl shadow-primary/40 hover:scale-105 active:scale-95 transition-all">
          Bắt đầu Full Mock Test
        </button>
      </div>
    </div>
  );
};
