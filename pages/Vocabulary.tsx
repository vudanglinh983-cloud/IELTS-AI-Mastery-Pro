import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import vocabData from '../data/vocabulary.json';

interface VocabItem {
  word: string;
  level: string;
  pos: string;
  pronunciation: string;
  meaning: string;
  synonym: string;
  topic: string;
  example: string;
}

interface SpacedRepProgress {
  [word: string]: {
    scheduledFor: string; // ISO date string
    intervalDays: number; // 1, 3, 7
    status: 'learning' | 'scheduled' | 'mastered';
    history: string[];
  };
}

export const Vocabulary: React.FC = () => {
  // Navigation states: 'topics' | 'flashcards' | 'game' | 'review'
  const [view, setView] = useState<'topics' | 'flashcards' | 'game' | 'review'>('topics');
  const [selectedTopic, setSelectedTopic] = useState<string>('Environment & Energy');
  
  // Progress & database states
  const [repProgress, setRepProgress] = useState<SpacedRepProgress>({});
  const [filteredWords, setFilteredWords] = useState<VocabItem[]>([]);
  
  // Flashcards state
  const [cardIndex, setCardIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [flashcardLevelFilter, setFlashcardLevelFilter] = useState<string>('All');
  
  // Game state
  const [gameType, setGameType] = useState<'scramble' | 'quiz'>('quiz');
  const [gameActive, setGameActive] = useState<boolean>(false);
  const [gameIndex, setGameIndex] = useState<number>(0);
  const [gameWords, setGameWords] = useState<VocabItem[]>([]);
  const [quizScore, setQuizScore] = useState<{ correct: number; total: number }>({ correct: 0, total: 0 });
  
  // Game 1: Quiz states
  const [quizOptions, setQuizOptions] = useState<string[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);
  
  // Game 2: Scramble states
  const [scrambledLetters, setScrambledLetters] = useState<string[]>([]);
  const [scrambleInput, setScrambleInput] = useState<string>('');
  const [scrambleIsCorrect, setScrambleIsCorrect] = useState<boolean | null>(null);
  const [scrambleHintCount, setScrambleHintCount] = useState<number>(0);

  // Load Spaced Repetition from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('ielts_spaced_rep');
    if (saved) {
      try {
        setRepProgress(JSON.parse(saved));
      } catch (e) {
        console.error('Error loading spaced repetition data');
      }
    }
  }, []);

  // Update words when topic changes
  useEffect(() => {
    const topicWords = vocabData.filter((w: any) => w.topic === selectedTopic) as VocabItem[];
    setFilteredWords(topicWords);
    setCardIndex(0);
    setIsFlipped(false);
  }, [selectedTopic]);

  // Save Spaced Repetition to LocalStorage helper
  const scheduleReview = (word: string, intervalDays: number) => {
    const now = new Date();
    const scheduledDate = new Date(now.getTime() + intervalDays * 24 * 60 * 60 * 1000);
    
    const updated: SpacedRepProgress = {
      ...repProgress,
      [word]: {
        scheduledFor: scheduledDate.toISOString(),
        intervalDays,
        status: intervalDays >= 7 ? 'mastered' : 'scheduled',
        history: [...(repProgress[word]?.history || []), now.toISOString()]
      }
    };
    setRepProgress(updated);
    localStorage.setItem('ielts_spaced_rep', JSON.stringify(updated));
  };

  // Skip word helper (keep studying)
  const markAsLearning = (word: string) => {
    const updated: SpacedRepProgress = {
      ...repProgress,
      [word]: {
        scheduledFor: new Date().toISOString(),
        intervalDays: 0,
        status: 'learning',
        history: repProgress[word]?.history || []
      }
    };
    setRepProgress(updated);
    localStorage.setItem('ielts_spaced_rep', JSON.stringify(updated));
  };

  // List unique topics
  const topics = Array.from(new Set(vocabData.map((w: any) => w.topic)));

  // Count studied words per topic
  const getTopicProgress = (topic: string) => {
    const topicWords = vocabData.filter((w: any) => w.topic === topic);
    const studiedCount = topicWords.filter((w: any) => repProgress[w.word]?.status === 'scheduled' || repProgress[w.word]?.status === 'mastered').length;
    return { studied: studiedCount, total: topicWords.length };
  };

  // Text-To-Speech Pronunciation
  const speak = (text: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    } else {
      alert('Speech Synthesis not supported in this browser.');
    }
  };

  // Review helper: group scheduled words by interval or due date
  const getDueWords = () => {
    const today = new Date();
    return vocabData.filter((w: any) => {
      const progress = repProgress[w.word];
      if (!progress || progress.status === 'learning') return false;
      const dueDate = new Date(progress.scheduledFor);
      return dueDate <= today;
    }) as VocabItem[];
  };

  const getSchedulesOverview = () => {
    const today = new Date();
    const day1 = vocabData.filter((w: any) => repProgress[w.word]?.intervalDays === 1);
    const day3 = vocabData.filter((w: any) => repProgress[w.word]?.intervalDays === 3);
    const day7 = vocabData.filter((w: any) => repProgress[w.word]?.intervalDays === 7);
    const due = getDueWords();
    return { day1, day3, day7, due };
  };

  const schedules = getSchedulesOverview();

  // Initialize Game Mode
  const startNewGame = (type: 'scramble' | 'quiz') => {
    const pool = vocabData.filter((w: any) => w.topic === selectedTopic) as VocabItem[];
    if (pool.length < 4) {
      alert('Chủ đề này không đủ từ vựng để tạo game! Vui lòng chọn chủ đề khác.');
      return;
    }
    const shuffled = [...pool].sort(() => 0.5 - Math.random()).slice(0, 10);
    setGameWords(shuffled);
    setGameType(type);
    setGameIndex(0);
    setQuizScore({ correct: 0, total: 0 });
    setGameActive(true);
    
    if (type === 'quiz') {
      setupQuizQuestion(shuffled[0], pool);
    } else {
      setupScrambleQuestion(shuffled[0]);
    }
  };

  // Setup options for Quiz Challenge
  const setupQuizQuestion = (wordObj: VocabItem, allPool: VocabItem[]) => {
    setSelectedAnswer(null);
    setQuizSubmitted(false);
    
    // Choose 3 wrong definitions from other words
    const wrongOptions = allPool
      .filter((w) => w.word !== wordObj.word)
      .map((w) => w.meaning);
    
    const uniqueWrong = Array.from(new Set(wrongOptions))
      .sort(() => 0.5 - Math.random())
      .slice(0, 3);
    
    // Merge correct definition and shuffle
    const options = [...uniqueWrong, wordObj.meaning].sort(() => 0.5 - Math.random());
    setQuizOptions(options);
  };

  // Setup scramble letters for Word Scramble
  const setupScrambleQuestion = (wordObj: VocabItem) => {
    setScrambleInput('');
    setScrambleIsCorrect(null);
    setScrambleHintCount(0);
    
    // Split and scramble letters
    const letters = wordObj.word.toUpperCase().split('');
    const shuffled = [...letters].sort(() => 0.5 - Math.random());
    setScrambledLetters(shuffled);
  };

  // Handle Quiz selection
  const handleSelectAnswer = (ans: string) => {
    if (quizSubmitted) return;
    setSelectedAnswer(ans);
  };

  const submitQuizAnswer = () => {
    if (!selectedAnswer || quizSubmitted) return;
    const currentWord = gameWords[gameIndex];
    const isCorrect = selectedAnswer === currentWord.meaning;
    
    setQuizScore((prev) => ({
      correct: prev.correct + (isCorrect ? 1 : 0),
      total: prev.total + 1
    }));
    setQuizSubmitted(true);

    if (isCorrect) {
      scheduleReview(currentWord.word, 1); // Auto-schedule for day 1 recall upon correct game choice
    } else {
      markAsLearning(currentWord.word);
    }
  };

  // Handle Scramble Input checking
  const checkScrambleAnswer = () => {
    const currentWord = gameWords[gameIndex];
    const correctWord = currentWord.word.toUpperCase().trim();
    const isCorrect = scrambleInput.toUpperCase().trim() === correctWord;
    
    setScrambleIsCorrect(isCorrect);
    
    if (isCorrect) {
      setQuizScore((prev) => ({ correct: prev.correct + 1, total: prev.total + 1 }));
      scheduleReview(currentWord.word, 1);
    } else {
      setQuizScore((prev) => ({ correct: prev.correct, total: prev.total + 1 }));
      markAsLearning(currentWord.word);
    }
  };

  // Flashcards filtered words
  const activeFlashcardWords = filteredWords.filter(w => {
    if (flashcardLevelFilter === 'All') return true;
    return w.level === flashcardLevelFilter;
  });

  return (
    <div className="py-10 max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500 pb-20">
      
      {/* Header Banner */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-gradient-to-r from-primary to-emerald-800 rounded-3xl p-8 text-white relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-2xl pointer-events-none" />
        <div className="space-y-2 relative z-10">
          <div className="flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full text-xs font-bold w-fit backdrop-blur-md border border-white/5">
            <span className="material-symbols-outlined text-[14px] text-accent-gold filled">auto_awesome</span>
            IELTS VOCAB LAB
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">Ký Ức Từ Vựng Spaced Repetition</h1>
          <p className="text-emerald-100 text-sm max-w-xl">
            Ôn tập thông minh theo chu trình vàng <b>1 - 3 - 7 ngày</b>. Tăng gấp 4 lần khả năng ghi nhớ từ vựng học thuật với trò chơi phản xạ và flashcard âm thanh.
          </p>
        </div>
        
        {/* Memory status box */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/10 min-w-[200px] text-center md:text-left shadow-lg relative z-10 self-stretch md:self-auto flex flex-col justify-between">
          <div>
            <p className="text-[10px] uppercase font-bold text-emerald-200 tracking-wider">Hạt giống từ vựng</p>
            <p className="text-3xl font-black">{Object.keys(repProgress).length} từ</p>
          </div>
          <div className="flex items-center justify-between text-xs text-emerald-100 pt-2 border-t border-white/10 mt-3">
            <span>Đang ôn: <b>{(Object.values(repProgress) as any[]).filter(p => p.status === 'scheduled').length}</b></span>
            <span>Thành thạo: <b className="text-accent-gold">{(Object.values(repProgress) as any[]).filter(p => p.status === 'mastered').length}</b></span>
          </div>
        </div>
      </header>

      {/* Internal Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
        <button
          onClick={() => { setView('topics'); setGameActive(false); }}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm transition-all ${
            view === 'topics' && !gameActive
              ? 'bg-primary text-white shadow-lg'
              : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <span className="material-symbols-outlined text-[20px] filled">grid_view</span>
          Chủ đề từ vựng
        </button>

        <button
          onClick={() => { setView('review'); setGameActive(false); }}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm transition-all relative ${
            view === 'review'
              ? 'bg-primary text-white shadow-lg'
              : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <span className="material-symbols-outlined text-[20px] filled">schedule</span>
          Lịch ôn tập
          {schedules.due.length > 0 && (
            <span className="absolute -top-1 right-1 w-3 h-3 bg-red-500 text-[8px] flex items-center justify-center text-white font-extrabold rounded-full animate-pulse" />
          )}
        </button>
      </div>

      {/* MAIN LAYOUT GATE */}
      <AnimatePresence mode="wait">
        
        {/* VIEW 1: TOPIC SELECTION */}
        {view === 'topics' && !gameActive && (
          <motion.div
            key="topics"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-6"
          >
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-xl font-extrabold dark:text-white">Chọn chủ đề IELTS học thuật</h2>
                <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">Chọn 1 chủ đề & bắt đầu</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {topics.map((topicName) => {
                const { studied, total } = getTopicProgress(topicName);
                const progressPercent = Math.round((studied / total) * 100) || 0;
                
                // Icon assign logic based on topic
                let icon = 'folder_open';
                if (topicName.includes('Environment')) icon = 'eco';
                else if (topicName.includes('Education')) icon = 'school';
                else if (topicName.includes('Technology')) icon = 'developer_board';
                else if (topicName.includes('Work')) icon = 'work';
                else if (topicName.includes('Society')) icon = 'public';
                else if (topicName.includes('Health')) icon = 'health_and_safety';
                else if (topicName.includes('Entertainment')) icon = 'movie';
                else if (topicName.includes('Politics')) icon = 'gavel';
                else if (topicName.includes('Advertising')) icon = 'campaign';
                
                return (
                  <div
                    key={topicName}
                    className="bg-white dark:bg-surface-dark border border-slate-100 dark:border-slate-800 rounded-3xl p-6 hover:border-primary shadow-sm hover:shadow-xl transition-all group flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex justify-between items-start mb-4">
                        <div className="p-3 bg-primary/10 rounded-2xl text-primary font-bold group-hover:scale-110 transition-transform">
                          <span className="material-symbols-outlined text-2xl filled">{icon}</span>
                        </div>
                        <span className="px-3 py-1 bg-slate-100 dark:bg-slate-900 text-slate-500 rounded-full text-[10px] font-black uppercase">
                          {total} từ vựng
                        </span>
                      </div>
                      
                      <h3 className="text-lg font-black dark:text-white leading-snug group-hover:text-primary transition-colors">
                        {topicName}
                      </h3>
                      <p className="text-xs text-slate-400 mt-1">IELTS Academic Core Vocabulary</p>

                      {/* Progress bar */}
                      <div className="mt-5 space-y-2">
                        <div className="flex justify-between text-xs font-bold text-slate-500">
                          <span>Đã nạp: {studied}/{total} từ</span>
                          <span>{progressPercent}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                          <div
                            style={{ width: `${progressPercent}%` }}
                            className="h-full bg-primary rounded-full transition-all duration-500"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 mt-6 pt-4 border-t border-slate-50 dark:border-slate-800">
                      <button
                        onClick={() => {
                          setSelectedTopic(topicName);
                          setView('flashcards');
                          setCardIndex(0);
                        }}
                        className="py-2.5 rounded-xl bg-slate-50 hover:bg-primary hover:text-white dark:bg-slate-900/50 dark:hover:bg-primary dark:hover:text-white text-slate-700 dark:text-gray-300 text-xs font-extrabold flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <span className="material-symbols-outlined text-sm filled">style</span>
                        Flashcards
                      </button>
                      <button
                        onClick={() => {
                          setSelectedTopic(topicName);
                          startNewGame('quiz');
                        }}
                        className="py-2.5 rounded-xl bg-primary/10 hover:bg-primary hover:text-white text-primary dark:hover:text-white text-xs font-extrabold flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <span className="material-symbols-outlined text-sm filled">sports_esports</span>
                        Game ôn tập
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* VIEW 2: FLASHCARD WORKOUT */}
        {view === 'flashcards' && !gameActive && (
          <motion.div
            key="flashcards"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="max-w-xl mx-auto space-y-6"
          >
            <div className="flex justify-between items-center">
              <button
                onClick={() => setView('topics')}
                className="text-xs font-bold text-primary flex items-center gap-1 group"
              >
                <span className="material-symbols-outlined text-sm transition-transform group-hover:-translate-x-1">arrow_back</span>
                Danh sách chủ đề
              </button>
              
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400 font-bold">Lọc Level:</span>
                <select
                  value={flashcardLevelFilter}
                  onChange={(e) => {
                    setFlashcardLevelFilter(e.target.value);
                    setCardIndex(0);
                  }}
                  className="bg-white dark:bg-slate-900 text-xs font-bold border border-slate-200 dark:border-slate-800 rounded-lg py-1 px-2 text-slate-600 focus:outline-none"
                >
                  <option value="All">Tất cả</option>
                  <option value="B2">B2</option>
                  <option value="C1">C1</option>
                  <option value="C2">C2</option>
                </select>
              </div>
            </div>

            {activeFlashcardWords.length === 0 ? (
              <div className="bg-white dark:bg-surface-dark border border-slate-100 dark:border-slate-800 rounded-3xl p-10 text-center text-slate-500">
                <span className="material-symbols-outlined text-5xl text-slate-300 mb-2">filter_list_off</span>
                <p className="font-bold">Không tìm thấy từ vựng thuộc Level {flashcardLevelFilter}</p>
                <button
                  onClick={() => setFlashcardLevelFilter('All')}
                  className="mt-3 px-4 py-2 bg-primary text-white text-xs font-bold rounded-xl"
                >
                  Reset lọc
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                
                {/* Header info */}
                <div className="text-center">
                  <h3 className="text-md font-black text-primary uppercase tracking-wider">{selectedTopic}</h3>
                  <p className="text-xs font-bold text-slate-400 mt-1">Từ số {cardIndex + 1} trên {activeFlashcardWords.length}</p>
                </div>

                {/* THE 3D ROTATABLE FLASHCARD */}
                <div 
                  onClick={() => setIsFlipped(!isFlipped)}
                  className="h-80 w-full cursor-pointer relative"
                  style={{ perspective: '1000px' }}
                >
                  <div
                    className={`w-full h-full duration-500 rounded-[32px] shadow-2xl relative border border-slate-100 dark:border-slate-800 flex items-center justify-center p-8 text-center transition-transform`}
                    style={{
                      transformStyle: 'preserve-3d',
                      transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                      backgroundColor: isFlipped ? '#1e293b' : '#ffffff'
                    }}
                  >
                    
                    {/* FRONT SIDE (Word & Specs) */}
                    <div 
                      className="absolute inset-0 flex flex-col justify-between p-8"
                      style={{ backfaceVisibility: 'hidden' }}
                    >
                      <div className="flex justify-between items-center">
                        <span className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-black rounded-full uppercase">
                          {activeFlashcardWords[cardIndex].level}
                        </span>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                          {activeFlashcardWords[cardIndex].pos}
                        </span>
                      </div>

                      <div className="space-y-4 my-auto">
                        <div className="flex items-center justify-center gap-3">
                          <h2 className="text-4xl font-extrabold dark:text-neutral-900 tracking-tight text-slate-900">
                            {activeFlashcardWords[cardIndex].word}
                          </h2>
                          <button
                            onClick={(e) => speak(activeFlashcardWords[cardIndex].word, e)}
                            className="size-10 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-full flex items-center justify-center transition-colors"
                          >
                            <span className="material-symbols-outlined text-lg filled">volume_up</span>
                          </button>
                        </div>
                        <p className="text-sm text-slate-400 font-mono italic">
                          {activeFlashcardWords[cardIndex].pronunciation}
                        </p>
                      </div>

                      <div className="text-slate-400 text-xs font-bold flex items-center justify-center gap-1">
                        <span className="material-symbols-outlined text-[16px]">touch_app</span>
                        Chạm để lật giải nghĩa
                      </div>
                    </div>

                    {/* BACK SIDE (Vietnamese & Details in sleek slate dark mode) */}
                    <div 
                      className="absolute inset-0 flex flex-col justify-between p-8 text-white text-left"
                      style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                    >
                      <div className="flex justify-between items-center">
                        <span className="px-2 py-0.5 bg-accent-gold text-slate-900 text-[9px] font-black rounded uppercase">
                          Giải nghĩa
                        </span>
                        <span className="text-[10px] text-slate-400 font-bold uppercase">
                          {activeFlashcardWords[cardIndex].word}
                        </span>
                      </div>

                      <div className="space-y-3 my-auto">
                        <div>
                          <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Nghĩa tiếng Việt</p>
                          <h3 className="text-xl font-extrabold text-emerald-400 mt-1">
                            {activeFlashcardWords[cardIndex].meaning}
                          </h3>
                        </div>
                        
                        {activeFlashcardWords[cardIndex].synonym && (
                          <div>
                            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Từ đồng nghĩa</p>
                            <p className="text-sm font-bold text-slate-200 mt-0.5">
                              {activeFlashcardWords[cardIndex].synonym}
                            </p>
                          </div>
                        )}

                        <div>
                          <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">IELTS Context Example</p>
                          <p className="text-xs text-slate-300 italic leading-relaxed mt-1 bg-slate-900 p-3 rounded-xl border border-slate-800">
                            "{activeFlashcardWords[cardIndex].example}"
                          </p>
                        </div>
                      </div>

                      <div className="text-center text-slate-500 text-xs font-bold flex items-center justify-center gap-1">
                        <span className="material-symbols-outlined text-[16px]">touch_app</span>
                        Chạm để lật lại từ vựng
                      </div>
                    </div>

                  </div>
                </div>

                {/* MEMORY TRIGGER & SCHEDULER BAR */}
                <div className="bg-slate-50 dark:bg-slate-900/40 p-4 rounded-3xl border border-slate-100 dark:border-slate-800 space-y-3">
                  <p className="text-[11px] font-black text-slate-500 uppercase text-center tracking-wider mb-2">Đánh giá độ nhớ để lên lịch Spaced Repetition</p>
                  
                  <div className="grid grid-cols-4 gap-2">
                    <button
                      onClick={() => {
                        markAsLearning(activeFlashcardWords[cardIndex].word);
                        setIsFlipped(false);
                        if (cardIndex < activeFlashcardWords.length - 1) setCardIndex(cardIndex + 1);
                      }}
                      className="py-3 px-1 rounded-xl bg-red-100 text-red-700 hover:bg-red-200 text-[10px] font-extrabold flex flex-col items-center justify-center gap-1 transition-colors"
                    >
                      <span className="material-symbols-outlined text-lg">close</span>
                      Luyện thêm
                    </button>

                    <button
                      onClick={() => {
                        scheduleReview(activeFlashcardWords[cardIndex].word, 1);
                        setIsFlipped(false);
                        if (cardIndex < activeFlashcardWords.length - 1) setCardIndex(cardIndex + 1);
                      }}
                      className="py-3 px-1 rounded-xl bg-orange-100 text-orange-700 hover:bg-orange-200 text-[10px] font-extrabold flex flex-col items-center justify-center gap-1 transition-colors"
                    >
                      <span className="material-symbols-outlined text-lg">looks_one</span>
                      Ôn ngày mai
                    </button>

                    <button
                      onClick={() => {
                        scheduleReview(activeFlashcardWords[cardIndex].word, 3);
                        setIsFlipped(false);
                        if (cardIndex < activeFlashcardWords.length - 1) setCardIndex(cardIndex + 1);
                      }}
                      className="py-3 px-1 rounded-xl bg-amber-100 text-amber-700 hover:bg-amber-200 text-[10px] font-extrabold flex flex-col items-center justify-center gap-1 transition-colors"
                    >
                      <span className="material-symbols-outlined text-lg">looks_3</span>
                      Ôn sau 3 ngày
                    </button>

                    <button
                      onClick={() => {
                        scheduleReview(activeFlashcardWords[cardIndex].word, 7);
                        setIsFlipped(false);
                        if (cardIndex < activeFlashcardWords.length - 1) setCardIndex(cardIndex + 1);
                      }}
                      className="py-3 px-1 rounded-xl bg-emerald-100 text-emerald-700 hover:bg-emerald-200 text-[10px] font-extrabold flex flex-col items-center justify-center gap-1 transition-colors"
                    >
                      <span className="material-symbols-outlined text-lg">looks_7</span>
                      Thành thạo (7 ngày)
                    </button>
                  </div>
                </div>

                {/* Progress deck controls */}
                <div className="flex justify-between items-center pt-2">
                  <button
                    onClick={() => {
                      if (cardIndex > 0) {
                        setCardIndex(cardIndex - 1);
                        setIsFlipped(false);
                      }
                    }}
                    disabled={cardIndex === 0}
                    className="px-4 py-2 bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-gray-300 disabled:opacity-40 text-xs font-bold rounded-xl flex items-center gap-1"
                  >
                    <span className="material-symbols-outlined text-sm">navigate_before</span>
                    Từ trước
                  </button>

                  <button
                    onClick={() => {
                      if (cardIndex < activeFlashcardWords.length - 1) {
                        setCardIndex(cardIndex + 1);
                        setIsFlipped(false);
                      }
                    }}
                    disabled={cardIndex === activeFlashcardWords.length - 1}
                    className="px-4 py-2 bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-gray-300 disabled:opacity-40 text-xs font-bold rounded-xl flex items-center gap-1"
                  >
                    Từ sau
                    <span className="material-symbols-outlined text-sm">navigate_next</span>
                  </button>
                </div>

              </div>
            )}
          </motion.div>
        )}

        {/* VIEW 3: GAME CHALLENGE */}
        {gameActive && (
          <motion.div
            key="game"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="max-w-xl mx-auto space-y-6"
          >
            {/* Header with back */}
            <div className="flex justify-between items-center bg-slate-50 dark:bg-slate-900/50 p-4 rounded-2xl">
              <button
                onClick={() => setGameActive(false)}
                className="text-xs font-bold text-slate-400 flex items-center gap-1"
              >
                <span className="material-symbols-outlined text-sm">close</span>
                Dừng Game
              </button>
              <div className="flex items-center gap-3">
                <span className="text-xs font-black px-2 py-0.5 bg-orange-100 text-orange-600 rounded">
                  {gameType === 'quiz' ? 'TRẮC NGHIỆM' : 'SẮP XẾP CHỮ'}
                </span>
                <span className="text-xs font-bold text-slate-500">
                  Câu {gameIndex + 1}/10
                </span>
              </div>
            </div>

            {/* If game completed */}
            {gameIndex >= gameWords.length ? (
              <div className="bg-white dark:bg-surface-dark rounded-[32px] border border-slate-100 dark:border-slate-800 p-8 text-center space-y-6 shadow-xl">
                <div className="w-24 h-24 bg-accent-gold/20 text-accent-gold rounded-full flex items-center justify-center mx-auto shadow-inner animate-bounce">
                  <span className="material-symbols-outlined text-5xl filled">emoji_events</span>
                </div>
                
                <div>
                  <h3 className="text-2xl font-black dark:text-white">Hoàn Thành Thử Thách!</h3>
                  <p className="text-slate-400 text-sm mt-1">Năng lực phản xạ từ vựng của bạn hôm nay rất tốt.</p>
                </div>

                <div className="bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 grid grid-cols-2 gap-4 max-w-sm mx-auto">
                  <div className="text-center">
                    <p className="text-xs text-slate-400 font-bold uppercase">Điểm đúng</p>
                    <p className="text-2xl font-extrabold text-primary">{quizScore.correct}/10</p>
                  </div>
                  <div className="text-center border-l border-slate-200 dark:border-slate-800">
                    <p className="text-xs text-slate-400 font-bold uppercase">Spaced Rep</p>
                    <p className="text-2xl font-extrabold text-emerald-600">Đã lên lịch</p>
                  </div>
                </div>

                <div className="flex gap-2 justify-center pt-2">
                  <button
                    onClick={() => startNewGame(gameType)}
                    className="px-6 py-3 bg-primary text-white font-extrabold text-xs rounded-xl shadow-lg shadow-primary/20 hover:bg-teal-800 transition-colors"
                  >
                    Chơi lại
                  </button>
                  <button
                    onClick={() => setGameActive(false)}
                    className="px-6 py-3 bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-gray-300 font-extrabold text-xs rounded-xl hover:bg-slate-300 transition-colors"
                  >
                    Thoát
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                
                {/* GAME TYPE 1: DEFINITION QUIZ */}
                {gameType === 'quiz' && (
                  <div className="bg-white dark:bg-surface-dark rounded-[32px] border border-slate-100 dark:border-slate-800 p-8 shadow-xl space-y-6">
                    
                    <div className="text-center space-y-2">
                      <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Đâu là nghĩa của từ sau?</p>
                      <div className="flex items-center justify-center gap-2">
                        <h3 className="text-3xl font-black text-slate-900 dark:text-white">{gameWords[gameIndex].word}</h3>
                        <button
                          onClick={() => speak(gameWords[gameIndex].word)}
                          className="size-7 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-500 rounded-full flex items-center justify-center"
                        >
                          <span className="material-symbols-outlined text-sm filled">volume_up</span>
                        </button>
                      </div>
                      <p className="text-xs font-mono text-slate-500 italic mt-1">{gameWords[gameIndex].pronunciation}</p>
                    </div>

                    <div className="space-y-3 pt-4">
                      {quizOptions.map((opt, i) => {
                        let btnStyle = 'border-slate-100 dark:border-slate-800 hover:border-primary';
                        
                        if (selectedAnswer === opt) {
                          btnStyle = quizSubmitted
                            ? opt === gameWords[gameIndex].meaning
                              ? 'bg-emerald-500 border-emerald-500 text-white font-bold'
                              : 'bg-red-500 border-red-500 text-white font-bold'
                            : 'bg-primary border-primary text-white font-bold';
                        } else if (quizSubmitted && opt === gameWords[gameIndex].meaning) {
                          btnStyle = 'bg-emerald-100 border-emerald-200 text-emerald-800 font-bold dark:bg-emerald-950/40 dark:text-emerald-400';
                        }
                        
                        return (
                          <button
                            key={i}
                            disabled={quizSubmitted}
                            onClick={() => handleSelectAnswer(opt)}
                            className={`w-full p-4 rounded-2xl border text-left text-xs transition-all flex justify-between items-center ${btnStyle}`}
                          >
                            <span>{opt}</span>
                            {quizSubmitted && opt === gameWords[gameIndex].meaning && (
                              <span className="material-symbols-outlined text-emerald-600 font-black">check_circle</span>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    <div className="pt-4 border-t border-slate-50 dark:border-slate-800 flex justify-end">
                      {!quizSubmitted ? (
                        <button
                          onClick={submitQuizAnswer}
                          disabled={!selectedAnswer}
                          className="px-6 py-2.5 bg-primary disabled:opacity-40 text-white font-black text-xs rounded-xl shadow-lg"
                        >
                          Trả lời
                        </button>
                      ) : (
                        <button
                          onClick={() => {
                            if (gameIndex < gameWords.length) {
                              const nextIndex = gameIndex + 1;
                              setGameIndex(nextIndex);
                              if (nextIndex < gameWords.length) {
                                setupQuizQuestion(gameWords[nextIndex], vocabData as VocabItem[]);
                              }
                            }
                          }}
                          className="px-6 py-2.5 bg-primary text-white font-black text-xs rounded-xl shadow-lg"
                        >
                          Tiếp theo
                          <span className="material-symbols-outlined text-sm inline ml-1">navigate_next</span>
                        </button>
                      )}
                    </div>

                  </div>
                )}

                {/* GAME TYPE 2: WORD SCRAMBLE */}
                {gameType === 'scramble' && (
                  <div className="bg-white dark:bg-surface-dark rounded-[32px] border border-slate-100 dark:border-slate-800 p-8 shadow-xl space-y-6">
                    
                    <div className="text-center space-y-3">
                      <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Sắp xếp các chữ cái sau thành từ đúng</p>
                      
                      <div className="flex justify-center gap-1.5 flex-wrap">
                        {scrambledLetters.map((char, index) => (
                          <span key={index} className="size-10 rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-extrabold flex items-center justify-center text-sm border border-slate-200 dark:border-slate-800 animate-pulse">
                            {char}
                          </span>
                        ))}
                      </div>

                      <div className="bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-4 text-left space-y-2 mt-4 text-xs font-medium">
                        <p className="text-slate-500 font-black uppercase text-[9px]">Gợi ý từ vựng:</p>
                        <p><b className="text-primary">Ý nghĩa:</b> {gameWords[gameIndex].meaning}</p>
                        <p><b className="text-primary">Phiên âm:</b> {gameWords[gameIndex].pronunciation}</p>
                        {scrambleHintCount > 0 && (
                          <p className="animate-fade-in"><b className="text-primary">Từ đồng nghĩa:</b> {gameWords[gameIndex].synonym}</p>
                        )}
                        {scrambleHintCount > 1 && (
                          <p className="animate-fade-in"><b className="text-primary">Ký tự đầu:</b> <span className="font-mono text-sm tracking-widest font-black uppercase">{gameWords[gameIndex].word[0]}...</span></p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <input
                        type="text"
                        value={scrambleInput}
                        onChange={(e) => setScrambleInput(e.target.value)}
                        placeholder="Nhập từ chính xác (không phân biệt hoa thường)"
                        disabled={scrambleIsCorrect !== null}
                        className="w-full text-center tracking-wider text-xl font-black bg-slate-50 dark:bg-slate-950 px-4 py-3 border border-slate-200 dark:border-slate-800 rounded-2xl outline-none focus:border-primary text-slate-900 dark:text-white"
                      />

                      {scrambleIsCorrect !== null && (
                        <div className={`p-4 rounded-xl text-center text-xs font-bold leading-relaxed ${
                          scrambleIsCorrect 
                            ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' 
                            : 'bg-red-100 text-red-800 border border-red-200'
                        }`}>
                          {scrambleIsCorrect 
                            ? '🎉 Chính xác! Bạn đã lên lịch Spaced Rep ngày 1.' 
                            : `❌ Chưa đúng! Đáp án đúng là: ${gameWords[gameIndex].word}`}
                        </div>
                      )}
                    </div>

                    <div className="flex justify-between items-center pt-4 border-t border-slate-50 dark:border-slate-800">
                      <button
                        type="button"
                        onClick={() => setScrambleHintCount(scrambleHintCount + 1)}
                        disabled={scrambleHintCount >= 2 || scrambleIsCorrect !== null}
                        className="text-xs font-bold text-orange-600 hover:underline disabled:opacity-40 flex items-center gap-1"
                      >
                        <span className="material-symbols-outlined text-sm">lightbulb</span>
                        Sử dụng gợi ý ({scrambleHintCount}/2)
                      </button>

                      {scrambleIsCorrect === null ? (
                        <button
                          onClick={checkScrambleAnswer}
                          disabled={!scrambleInput}
                          className="px-6 py-2.5 bg-primary disabled:opacity-40 text-white font-black text-xs rounded-xl shadow-lg"
                        >
                          Kiểm tra
                        </button>
                      ) : (
                        <button
                          onClick={() => {
                            if (gameIndex < gameWords.length) {
                              const nextIndex = gameIndex + 1;
                              setGameIndex(nextIndex);
                              if (nextIndex < gameWords.length) {
                                setupScrambleQuestion(gameWords[nextIndex]);
                              }
                            }
                          }}
                          className="px-6 py-2.5 bg-primary text-white font-black text-xs rounded-xl shadow-lg"
                        >
                          Tiếp theo
                          <span className="material-symbols-outlined text-sm inline ml-1">navigate_next</span>
                        </button>
                      )}
                    </div>

                  </div>
                )}

              </div>
            )}
          </motion.div>
        )}

        {/* VIEW 4: SPACED REPETITION REVIEW BOARD */}
        {view === 'review' && (
          <motion.div
            key="review"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-xl font-extrabold dark:text-white">Lịch ôn tập Spaced Repetition</h2>
              <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">Từ vựng đến kỳ hạn ôn tập của bạn</p>
            </div>

            {/* Review overview buckets */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="p-5 rounded-2xl border border-red-100 bg-red-50 dark:bg-red-950/10 dark:border-red-900 flex justify-between items-center">
                <div>
                  <h4 className="text-xs text-red-600 dark:text-red-400 font-black uppercase">Chờ ôn hôm nay</h4>
                  <p className="text-3xl font-black mt-1">{schedules.due.length}</p>
                </div>
                <div className="size-10 bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400 rounded-full flex items-center justify-center">
                  <span className="material-symbols-outlined">notification_important</span>
                </div>
              </div>

              <div className="p-5 rounded-2xl border border-orange-100 bg-orange-50 dark:bg-orange-950/10 dark:border-orange-900 flex justify-between items-center">
                <div>
                  <h4 className="text-xs text-orange-600 dark:text-orange-400 font-black uppercase">Từ vựng Ngày 1</h4>
                  <p className="text-3xl font-black mt-1">{schedules.day1.length}</p>
                </div>
                <div className="size-10 bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400 rounded-full flex items-center justify-center">
                  <span className="material-symbols-outlined">looks_one</span>
                </div>
              </div>

              <div className="p-5 rounded-2xl border border-amber-100 bg-amber-50 dark:bg-amber-950/10 dark:border-amber-900 flex justify-between items-center">
                <div>
                  <h4 className="text-xs text-amber-600 dark:text-amber-400 font-black uppercase">Từ vựng Ngày 3</h4>
                  <p className="text-3xl font-black mt-1">{schedules.day3.length}</p>
                </div>
                <div className="size-10 bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400 rounded-full flex items-center justify-center">
                  <span className="material-symbols-outlined">looks_3</span>
                </div>
              </div>

              <div className="p-5 rounded-2xl border border-emerald-100 bg-emerald-50 dark:bg-emerald-950/10 dark:border-emerald-900 flex justify-between items-center">
                <div>
                  <h4 className="text-xs text-emerald-600 dark:text-emerald-400 font-black uppercase">Thành thạo (Ngày 7)</h4>
                  <p className="text-3xl font-black mt-1">{schedules.day7.length}</p>
                </div>
                <div className="size-10 bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400 rounded-full flex items-center justify-center">
                  <span className="material-symbols-outlined">check_circle</span>
                </div>
              </div>
            </div>

            {/* List of due words */}
            <div className="bg-white dark:bg-surface-dark border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
              <h3 className="text-lg font-black dark:text-white mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-[20px] text-red-500">priority_high</span>
                Từ vựng cần ôn tập ngay hôm nay
              </h3>

              {schedules.due.length === 0 ? (
                <div className="p-8 text-center text-slate-400">
                  <span className="material-symbols-outlined text-4xl mb-1 text-emerald-500">task_alt</span>
                  <p className="font-bold text-sm text-slate-600 dark:text-white">Bạn không có từ vựng nào đến hạn ô tập hôm nay!</p>
                  <p className="text-xs mt-1">Chu kỳ lọc Spaced Repetition của bạn cực kỳ xanh sạch.</p>
                </div>
              ) : (
                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {schedules.due.map((w: VocabItem) => {
                    const progress = repProgress[w.word];
                    return (
                      <div key={w.word} className="py-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:bg-slate-50/50 dark:hover:bg-slate-900/10 px-2 rounded-xl transition-colors">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-black text-slate-800 dark:text-white">{w.word}</span>
                            <span className="text-[10px] bg-slate-100 dark:bg-slate-900 px-1.5 rounded font-black uppercase">{w.level}</span>
                            <span className="text-[11px] text-slate-400 italic">({w.pos})</span>
                          </div>
                          <p className="text-xs text-slate-500 mt-1"><b>Đồng nghĩa:</b> {w.synonym} • <b>Định nghĩa:</b> {w.meaning}</p>
                          <p className="text-[10px] text-slate-400 mt-1 italic font-serif">"{w.example}"</p>
                        </div>

                        <div className="flex gap-1.5 self-stretch md:self-auto justify-end">
                          <button
                            onClick={() => {
                              speak(w.word);
                            }}
                            className="p-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-600 rounded-lg flex items-center justify-center transition-colors"
                          >
                            <span className="material-symbols-outlined text-sm">volume_up</span>
                          </button>

                          <button
                            onClick={() => {
                              // If they remember it, move to next interval (e.g., from 1 day to 3 days, from 3 to 7)
                              const currentInterval = progress.intervalDays;
                              let nextInterval = 3;
                              if (currentInterval === 3) nextInterval = 7;
                              else if (currentInterval >= 7) nextInterval = 7;
                              scheduleReview(w.word, nextInterval);
                            }}
                            className="px-3 py-1 bg-emerald-100 text-emerald-800 hover:bg-emerald-200 text-[10px] font-extrabold rounded-lg flex items-center gap-1 transition-colors"
                          >
                            <span className="material-symbols-outlined text-[14px]">check</span>
                            Đã nhớ
                          </button>

                          <button
                            onClick={() => {
                              // If forgotten, schedule daily recall again
                              markAsLearning(w.word);
                            }}
                            className="px-3 py-1 bg-red-100 text-red-800 hover:bg-red-200 text-[10px] font-extrabold rounded-lg flex items-center gap-1 transition-colors"
                          >
                            <span className="material-symbols-outlined text-[14px]">undo</span>
                            Quên từ
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        )}

      </AnimatePresence>

    </div>
  );
};
