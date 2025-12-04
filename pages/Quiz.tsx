import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { QUESTIONS } from '../constants';
import ProgressBar from '../components/ProgressBar';

const Quiz: React.FC = () => {
  const navigate = useNavigate();
  const [answers, setAnswers] = useState<Record<number, number>>({});

  const handleAnswer = (questionId: number, value: number) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: value
    }));
  };

  const calculateType = () => {
    const scores = { EI: 0, SN: 0, TF: 0, JP: 0 };
    
    QUESTIONS.forEach(q => {
      const val = answers[q.id] || 0;
      if (q.dimension === 'EI') scores.EI += val;
      if (q.dimension === 'SN') scores.SN += val;
      if (q.dimension === 'TF') scores.TF += val;
      if (q.dimension === 'JP') scores.JP += val;
    });

    let type = '';
    type += scores.EI >= 0 ? 'I' : 'E';
    type += scores.SN >= 0 ? 'N' : 'S';
    type += scores.TF >= 0 ? 'F' : 'T';
    type += scores.JP >= 0 ? 'P' : 'J';
    
    return type;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (Object.keys(answers).length < QUESTIONS.length) {
      alert('すべての質問にお答えください');
      return;
    }
    const resultType = calculateType();
    localStorage.setItem('mbtiResult', resultType);
    navigate('/result');
  };

  const answeredCount = Object.keys(answers).length;

  return (
    <>
      <ProgressBar current={answeredCount} total={QUESTIONS.length} />
      
      <div className="max-w-3xl mx-auto px-4 pb-20 pt-4">
        <form onSubmit={handleSubmit} className="space-y-12">
          {QUESTIONS.map((q, idx) => (
            <div 
              key={q.id} 
              className={`transition-all duration-500 ${answers[q.id] ? 'opacity-100' : 'opacity-90 hover:opacity-100'}`}
              style={{ animationDelay: `${idx * 0.05}s` }}
            >
              <div className="mb-6">
                <p className="text-lg font-bold text-slate-800 leading-relaxed">
                  <span className="text-rose-400 mr-2">Q{idx + 1}.</span>
                  {q.text}
                </p>
              </div>

              {/* 6-point scale */}
              <div className="grid grid-cols-6 gap-2 sm:gap-4 max-w-2xl mx-auto">
                {[1, 2, 3, 4, 5, 6].map((optionIdx) => {
                  // Map 1..6 to -3, -2, -1, 1, 2, 3
                  const val = optionIdx <= 3 ? optionIdx - 4 : optionIdx - 3;
                  const isLeft = val < 0;
                  const intensity = Math.abs(val); // 1, 2, or 3
                  
                  // Dynamic styles based on intensity and side
                  let sizeClass = intensity === 3 ? 'w-12 h-12 sm:w-14 sm:h-14' : intensity === 2 ? 'w-10 h-10 sm:w-12 sm:h-12' : 'w-8 h-8 sm:w-10 sm:h-10';
                  let baseColor = isLeft ? 'border-rose-300' : 'border-teal-300';
                  let activeColor = isLeft ? 'bg-rose-400 border-rose-400 shadow-rose-200' : 'bg-teal-400 border-teal-400 shadow-teal-200';
                  
                  const isSelected = answers[q.id] === val;

                  return (
                    <label key={val} className="flex flex-col items-center cursor-pointer group">
                      <input 
                        type="radio" 
                        name={`q${q.id}`} 
                        value={val} 
                        onChange={() => handleAnswer(q.id, val)}
                        checked={isSelected}
                        className="sr-only"
                      />
                      <div className={`
                        ${sizeClass} rounded-2xl border-[3px] flex items-center justify-center transition-all duration-300 ease-out mb-2
                        ${isSelected ? `${activeColor} scale-110 shadow-lg` : `${baseColor} bg-transparent hover:bg-slate-50`}
                      `}>
                        {isSelected && <span className="text-white font-bold text-xl">✓</span>}
                      </div>
                      
                      {/* Labels for outer extremes */}
                      {intensity === 3 && (
                        <span className={`text-[10px] sm:text-xs font-semibold text-center leading-tight ${isSelected ? (isLeft ? 'text-rose-500' : 'text-teal-500') : 'text-slate-400'}`}>
                          {isLeft ? q.options[0].label : q.options[1].label}
                        </span>
                      )}
                    </label>
                  );
                })}
              </div>
              
              {/* Divider */}
              <div className="h-px w-full bg-slate-100 mt-12" />
            </div>
          ))}

          <div className="text-center pt-8">
            <button 
              type="submit" 
              disabled={answeredCount < QUESTIONS.length}
              className={`
                w-full sm:w-auto px-16 py-5 rounded-2xl text-white text-xl font-bold shadow-xl transition-all duration-300
                ${answeredCount === QUESTIONS.length 
                  ? 'bg-gradient-to-r from-rose-400 to-orange-400 hover:translate-y-[-4px] hover:shadow-2xl cursor-pointer' 
                  : 'bg-slate-300 cursor-not-allowed opacity-70'}
              `}
            >
              診断結果を見る
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default Quiz;