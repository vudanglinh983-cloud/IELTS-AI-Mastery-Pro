
import React, { useState, useEffect } from 'react';

interface ModernTestProps {
  type: 'listening' | 'reading';
  onBack: () => void;
}

export const ModernTest: React.FC<ModernTestProps> = ({ type, onBack }) => {
  const [currentSection, setCurrentSection] = useState(1);
  const [timeLeft, setTimeLeft] = useState(type === 'listening' ? 1800 : 3600); // 30m or 60m
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    if (isFinished) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [isFinished]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const handleAnswerChange = (qId: string, val: string) => {
    setAnswers(prev => ({ ...prev, [qId]: val }));
  };

  const handleSubmit = () => {
    setIsFinished(true);
  };

  if (isFinished) {
    const score = Object.keys(answers).length > 2 ? 6.5 : 5.0; // Simulated
    return (
      <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-background-dark animate-in fade-in zoom-in duration-500 overflow-y-auto pb-20">
        <header className="h-16 flex items-center justify-between px-8 bg-white dark:bg-surface-dark border-b border-gray-200 dark:border-gray-800 shrink-0 sticky top-0 z-50">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="size-10 flex items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              <span className="material-symbols-outlined">arrow_back</span>
            </button>
            <h2 className="font-extrabold text-lg dark:text-white capitalize">Kết quả phân tích {type}</h2>
          </div>
        </header>

        <main className="max-w-4xl mx-auto w-full p-8 space-y-8">
           <div className="bg-white dark:bg-surface-dark rounded-3xl p-10 border border-slate-100 dark:border-slate-800 shadow-xl text-center space-y-6">
              <div className="size-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                 <span className="material-symbols-outlined text-4xl text-primary font-bold filled">verified</span>
              </div>
              <div>
                 <h1 className="text-3xl font-extrabold dark:text-white">Hoàn thành bài luyện tập!</h1>
                 <p className="text-slate-500 dark:text-slate-400 mt-2">Dựa trên các câu trả lời của bạn, đây là phân tích chi tiết.</p>
              </div>
              <div className="flex justify-center gap-8 py-6">
                 <div className="text-center">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Estimated Band</p>
                    <p className="text-5xl font-black text-primary">{score.toFixed(1)}</p>
                 </div>
                 <div className="w-[1px] bg-slate-100 dark:bg-slate-800" />
                 <div className="text-center">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Accuracy</p>
                    <p className="text-5xl font-black text-slate-900 dark:text-white">{Object.keys(answers).length > 2 ? '78%' : '45%'}</p>
                 </div>
              </div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white dark:bg-surface-dark rounded-2xl p-6 border border-red-100 dark:border-red-900/20">
                 <h3 className="flex items-center gap-2 text-red-600 font-bold mb-4">
                    <span className="material-symbols-outlined text-sm filled">error</span>
                    Lỗi thường gặp
                 </h3>
                 <ul className="space-y-3">
                    {[
                      'Sai chính tả các từ đuôi -tion',
                      'Nhầm lẫn giữa True và Not Given',
                      'Bỏ sót thông tin trong bài nghe Part 2'
                    ].map((err, i) => (
                      <li key={i} className="text-sm dark:text-gray-300 flex items-start gap-2">
                        <span className="size-1.5 rounded-full bg-red-400 mt-1.5 shrink-0" />
                        {err}
                      </li>
                    ))}
                 </ul>
              </div>

              <div className="bg-white dark:bg-surface-dark rounded-2xl p-6 border border-primary/20">
                 <h3 className="flex items-center gap-2 text-primary font-bold mb-4">
                    <span className="material-symbols-outlined text-sm filled">lightbulb</span>
                    Gợi ý từ Gemini
                 </h3>
                 <p className="text-sm dark:text-gray-300 leading-relaxed italic">
                    "Bạn đang tiến bộ rất nhanh ở phần Reading Section 1. Hãy thử sức với các bài đọc học thuật phức tạp hơn để nâng Band lên 7.0."
                 </p>
              </div>
           </div>

           <div className="space-y-4">
              <h3 className="text-xl font-extrabold dark:text-white">Chi tiết từng câu</h3>
              <div className="space-y-3">
                 {[1,2,3].map((num) => (
                    <div key={num} className="bg-white dark:bg-[#15171b] p-4 rounded-xl border border-slate-100 dark:border-slate-800 flex justify-between items-center group hover:border-primary transition-colors">
                       <div className="flex items-center gap-4">
                          <span className={`size-8 rounded-lg flex items-center justify-center font-bold text-xs ${num === 2 ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}>
                             {num}
                          </span>
                          <div>
                             <p className="text-sm font-bold dark:text-white">Câu hỏi {num}</p>
                             <p className="text-[10px] text-slate-400">Đáp án của bạn: <span className={num === 2 ? 'text-red-500' : 'text-green-500'}>{answers[`q${num}`] || answers[`rq${num}`] || 'Bỏ trống'}</span></p>
                          </div>
                       </div>
                       {num === 2 && (
                         <div className="text-right">
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Phân tích</p>
                            <p className="text-xs text-red-500">Bạn đã nhầm lẫn đối tượng được nhắc đến trong đoạn B.</p>
                         </div>
                       )}
                    </div>
                 ))}
              </div>
           </div>

           <div className="flex gap-4 pt-6">
              <button 
                onClick={onBack}
                className="flex-1 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold rounded-2xl shadow-xl hover:scale-105 transition-all"
              >
                Về kho tài liệu
              </button>
              <button 
                onClick={() => setIsFinished(false)}
                className="flex-1 py-4 border-2 border-primary text-primary font-bold rounded-2xl hover:bg-primary/5 transition-all"
              >
                Làm lại bài này
              </button>
           </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-slate-50 dark:bg-background-dark animate-in fade-in duration-500">
      <header className="h-16 flex items-center justify-between px-8 bg-white dark:bg-surface-dark border-b border-gray-200 dark:border-gray-800 shrink-0">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="size-10 flex items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <div>
            <h2 className="font-extrabold text-lg leading-tight dark:text-white capitalize">{type} Mock Test</h2>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Section {currentSection} of 4</p>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold">
            <span className="material-symbols-outlined text-sm filled">timer</span>
            <span>{formatTime(timeLeft)} remaining</span>
          </div>
          <button 
            onClick={handleSubmit}
            className="px-6 py-2 rounded-xl bg-primary text-white font-bold text-sm shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all"
          >
            Finish Test
          </button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8 bg-white dark:bg-[#15171b]">
          <div className="max-w-3xl mx-auto space-y-10">
            {type === 'listening' ? (
              <div className="space-y-6">
                <div className="bg-slate-50 dark:bg-surface-dark p-6 rounded-2xl border border-slate-100 dark:border-slate-800">
                   <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-extrabold text-primary uppercase tracking-widest">Audio Stream</span>
                      <div className="flex gap-1">
                        {[1,2,3,4,5,6,7,8].map(i => (
                          <div key={i} className="w-1 h-4 bg-primary/30 rounded-full animate-music" style={{ animationDelay: `${i*0.1}s` }} />
                        ))}
                      </div>
                   </div>
                   <div className="flex items-center gap-4">
                      <button className="size-12 rounded-full bg-primary text-white flex items-center justify-center shadow-lg">
                        <span className="material-symbols-outlined filled">play_arrow</span>
                      </button>
                      <div className="flex-1 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div className="h-full bg-primary w-1/3" />
                      </div>
                      <span className="text-xs font-bold text-slate-400">04:12 / 12:45</span>
                   </div>
                </div>
                
                <div className="prose dark:prose-invert max-w-none">
                  <h3 className="text-xl font-bold dark:text-white">Questions 1-5</h3>
                  <p className="text-sm text-slate-500 italic mb-6">Complete the notes below. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.</p>
                  
                  <div className="bg-slate-50 dark:bg-surface-dark p-8 rounded-3xl border border-slate-100 dark:border-slate-800 space-y-6">
                     <h4 className="text-center font-extrabold text-lg uppercase tracking-tight underline decoration-primary underline-offset-8 mb-8">Library Card Application</h4>
                     
                     <div className="grid grid-cols-1 gap-6 max-w-md mx-auto">
                        <div className="space-y-1">
                           <label className="text-[10px] font-bold text-slate-400 uppercase">1. Name of Library:</label>
                           <input 
                             type="text" 
                             value={answers['q1'] || ''} 
                             onChange={(e) => handleAnswerChange('q1', e.target.value)}
                             className="w-full bg-transparent border-b-2 border-slate-200 focus:border-primary outline-none py-1 font-bold dark:text-white" 
                             placeholder="..."
                           />
                        </div>
                        <div className="space-y-1">
                           <label className="text-[10px] font-bold text-slate-400 uppercase">2. Address:</label>
                           <input 
                             type="text" 
                             value={answers['q2'] || ''} 
                             onChange={(e) => handleAnswerChange('q2', e.target.value)}
                             className="w-full bg-transparent border-b-2 border-slate-200 focus:border-primary outline-none py-1 font-bold dark:text-white" 
                             placeholder="..."
                           />
                        </div>
                        <div className="space-y-1">
                           <label className="text-[10px] font-bold text-slate-400 uppercase">3. Postcode:</label>
                           <input 
                             type="text" 
                             value={answers['q3'] || ''} 
                             onChange={(e) => handleAnswerChange('q3', e.target.value)}
                             className="w-full bg-transparent border-b-2 border-slate-200 focus:border-primary outline-none py-1 font-bold dark:text-white" 
                             placeholder="..."
                           />
                        </div>
                     </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-10">
                <div className="bg-slate-50 dark:bg-surface-dark p-10 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
                   <h2 className="text-3xl font-extrabold dark:text-white mb-6 leading-tight">The Future of Urban Transport</h2>
                   <div className="space-y-6 text-lg leading-relaxed text-slate-700 dark:text-slate-300 font-medium font-body">
                      <p>
                        A. For the first time in history, more than half of the world's population lives in cities. This trend is expected to continue, with nearly 70% of people becoming urban dwellers by 2050. This rapid urbanization brings significant challenges, particularly in terms of transportation.
                      </p>
                      <p>
                        B. Traditional private car ownership is increasingly seen as unsustainable. Traffic congestion in major hubs like London, New York, and Shanghai costs billions in lost productivity and environmental damage. Experts suggest that the solution lies not in building more roads, but in rethinking how we move.
                      </p>
                      <p>
                        C. Autonomous vehicles (AVs) are often touted as the panacea for urban woes. By removing human error, AVs could theoretically increase road capacity by 300%. However, skeptics argue that they might actually increase total miles driven as people shift from public transit back to individual pods.
                      </p>
                   </div>
                </div>

                <div className="space-y-6">
                   <h3 className="text-xl font-bold dark:text-white">Questions 1-3</h3>
                   <p className="text-sm text-slate-500 italic">Do the following statements agree with the information given in the Reading Passage?</p>
                   
                   <div className="space-y-4">
                      {[
                        { q: "1. By 2050, most people will live in rural areas.", id: "rq1" },
                        { q: "2. Building more roads is the recommended solution for congestion.", id: "rq2" },
                        { q: "3. Autonomous vehicles can potentially triple road capacity.", id: "rq3" }
                      ].map(item => (
                        <div key={item.id} className="p-4 rounded-2xl bg-white dark:bg-surface-dark border border-slate-100 dark:border-slate-800">
                           <p className="font-bold dark:text-white mb-3">{item.q}</p>
                           <div className="flex gap-2">
                             {['TRUE', 'FALSE', 'NOT GIVEN'].map(opt => (
                               <button 
                                 key={opt}
                                 onClick={() => handleAnswerChange(item.id, opt)}
                                 className={`px-4 py-1.5 rounded-lg text-[10px] font-extrabold transition-all ${
                                   answers[item.id] === opt 
                                   ? 'bg-primary text-white' 
                                   : 'bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-primary'
                                 }`}
                               >
                                 {opt}
                               </button>
                             ))}
                           </div>
                        </div>
                      ))}
                   </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Question Navigator */}
        <div className="w-80 bg-slate-50 dark:bg-surface-dark border-l border-gray-200 dark:border-gray-800 flex flex-col p-6 shrink-0">
           <h3 className="text-sm font-extrabold text-slate-400 uppercase tracking-widest mb-6">Question Palette</h3>
           <div className="grid grid-cols-5 gap-3">
              {Array.from({ length: 40 }).map((_, i) => (
                <button 
                  key={i}
                  className={`size-10 rounded-xl flex items-center justify-center text-xs font-bold transition-all ${
                    answers[`q${i+1}`] || answers[`rq${i+1}`]
                    ? 'bg-primary text-white shadow-md shadow-primary/20' 
                    : 'bg-white dark:bg-[#15171b] text-slate-400 border border-slate-200 dark:border-slate-800'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
           </div>
           
           <div className="mt-auto space-y-4 pt-6 border-t border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-3">
                 <div className="size-3 rounded-sm bg-primary" />
                 <span className="text-[10px] font-bold text-slate-500 uppercase">Answered</span>
              </div>
              <div className="flex items-center gap-3">
                 <div className="size-3 rounded-sm bg-white border border-slate-200" />
                 <span className="text-[10px] font-bold text-slate-500 uppercase">Not Visited</span>
              </div>
              <button className="w-full py-3 rounded-2xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-bold text-sm shadow-xl hover:scale-105 transition-all">
                Submit All Answers
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};
