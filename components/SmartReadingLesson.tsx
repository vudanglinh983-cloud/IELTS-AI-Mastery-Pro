import React, { useState } from 'react';
import { ReadingLesson } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface Props {
  lesson: ReadingLesson;
  onComplete: (score: number) => void;
}

export const SmartReadingLesson: React.FC<Props> = ({ lesson, onComplete }) => {
  const [currentStep, setCurrentStep] = useState<'passage' | 'questions' | 'result'>('passage');
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showExplanation, setShowExplanation] = useState<Record<string, boolean>>({});

  const handleAnswer = (questionId: string, answer: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const calculateScore = () => {
    let score = 0;
    lesson.questions.forEach(q => {
      if (answers[q.id]?.toLowerCase() === q.answer.toLowerCase()) {
        score++;
      }
    });
    return score;
  };

  const isComplete = Object.keys(answers).length === lesson.questions.length;

  if (currentStep === 'passage') {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        <div className="flex justify-between items-center bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
          <div>
            <span className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-bold rounded-full uppercase tracking-wider mb-2 inline-block">
              {lesson.level} • {lesson.topic}
            </span>
            <h2 className="text-2xl font-black dark:text-white leading-tight">{lesson.title}</h2>
          </div>
          <button 
            onClick={() => setCurrentStep('questions')}
            className="px-6 py-3 bg-primary text-white rounded-2xl font-bold hover:scale-105 transition-transform active:scale-95 shadow-lg shadow-primary/20"
          >
            Bắt đầu trả lời
          </button>
        </div>

        <div className="bg-white dark:bg-slate-900 p-8 rounded-[32px] border border-slate-100 dark:border-slate-800 shadow-sm prose dark:prose-invert max-w-none">
          <div className="whitespace-pre-wrap leading-relaxed text-slate-700 dark:text-slate-300">
            {lesson.passage}
          </div>
        </div>
      </motion.div>
    );
  }

  const score = calculateScore();

  return (
    <div className="grid lg:grid-cols-2 gap-8 h-[calc(100vh-200px)]">
      {/* Fixed Passage Panel */}
      <div className="bg-white dark:bg-slate-900 p-8 rounded-[32px] border border-slate-100 dark:border-slate-800 shadow-sm overflow-y-auto custom-scrollbar">
        <h3 className="text-lg font-bold mb-4 dark:text-white sticky top-0 bg-white dark:bg-slate-900 py-2">Passage</h3>
        <div className="whitespace-pre-wrap leading-relaxed text-slate-600 dark:text-slate-400 text-sm">
          {lesson.passage}
        </div>
      </div>

      {/* Questions Panel */}
      <div className="space-y-6 overflow-y-auto pr-2 custom-scrollbar">
        {lesson.questions.map((q, idx) => (
          <div key={q.id} className="bg-white dark:bg-slate-900 p-6 rounded-[32px] border border-slate-100 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex justify-between items-start">
              <span className="size-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm shrink-0">
                {idx + 1}
              </span>
              <div className="flex-1 ml-4">
                <p className="text-sm font-bold dark:text-white">{q.question}</p>
                {q.type === 'multiple_choice' && q.options && (
                  <div className="mt-4 grid gap-2">
                    {q.options.map((opt) => (
                      <button
                        key={opt}
                        onClick={() => handleAnswer(q.id, opt)}
                        className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-all ${
                          answers[q.id] === opt 
                            ? 'border-primary bg-primary/5 text-primary font-bold' 
                            : 'border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-500'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
                {q.type === 'true_false' && (
                  <div className="mt-4 flex gap-2">
                    {['True', 'False', 'Not Given'].map((opt) => (
                      <button
                        key={opt}
                        onClick={() => handleAnswer(q.id, opt)}
                        className={`flex-1 px-3 py-2 rounded-xl border text-[10px] font-bold transition-all ${
                          answers[q.id] === opt 
                            ? 'border-primary bg-primary/5 text-primary' 
                            : 'border-slate-100 dark:border-slate-800 text-slate-400'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
                {q.type === 'matching_heading' && (
                   <input 
                    type="text"
                    placeholder="Enter heading letter/title..."
                    className="mt-4 w-full px-4 py-2 rounded-xl border border-slate-100 dark:border-slate-800 text-sm focus:outline-none focus:ring-1 ring-primary dark:bg-slate-900 dark:text-white"
                    onChange={(e) => handleAnswer(q.id, e.target.value)}
                    value={answers[q.id] || ''}
                   />
                )}
              </div>
            </div>

            <AnimatePresence>
              {currentStep === 'result' && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  className={`p-4 rounded-2xl border ${
                    answers[q.id]?.toLowerCase() === q.answer.toLowerCase() 
                      ? 'bg-green-50 border-green-100 dark:bg-green-900/10 dark:border-green-800/50' 
                      : 'bg-red-50 border-red-100 dark:bg-red-900/10 dark:border-red-800/50'
                  }`}
                >
                  <p className="text-xs font-bold mb-1">
                    {answers[q.id]?.toLowerCase() === q.answer.toLowerCase() ? '✓ Correct' : `✗ Incorrect. Answer: ${q.answer}`}
                  </p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 italic">
                    {q.explanation}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}

        {currentStep === 'questions' && (
          <button
            disabled={!isComplete}
            onClick={() => {
              setCurrentStep('result');
              onComplete(score);
            }}
            className={`w-full py-4 rounded-[32px] font-black text-lg shadow-xl transition-all ${
              isComplete 
                ? 'bg-primary text-white shadow-primary/20 hover:scale-[1.02] active:scale-95' 
                : 'bg-slate-100 text-slate-400 cursor-not-allowed'
            }`}
          >
            Nộp bài & Xem kết quả
          </button>
        )}

        {currentStep === 'result' && (
          <div className="bg-primary text-white p-8 rounded-[32px] text-center shadow-2xl shadow-primary/30">
            <h4 className="text-3xl font-black mb-2">Kết quả: {score}/{lesson.questions.length}</h4>
            <p className="text-primary-foreground/70 font-bold uppercase tracking-widest text-xs">
              {score === lesson.questions.length ? 'Perfect Score!' : 'Keep practicing to reach Band 7.0+'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
