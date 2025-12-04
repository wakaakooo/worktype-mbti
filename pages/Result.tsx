import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MBTI_TYPES } from '../constants';
import { MBTICode } from '../types';

const Result: React.FC = () => {
  const navigate = useNavigate();
  const resultType = localStorage.getItem('mbtiResult') as MBTICode | null;

  useEffect(() => {
    if (!resultType) {
      navigate('/');
    }
    window.scrollTo(0, 0);
  }, [resultType, navigate]);

  if (!resultType || !MBTI_TYPES[resultType]) return null;

  const data = MBTI_TYPES[resultType];

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 animate-[fadeIn_0.8s_ease-out]">
      <header className="text-center mb-12">
        <div className="w-40 h-40 mx-auto mb-6 bg-white rounded-full flex items-center justify-center text-8xl shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
          {data.emoji}
        </div>
        
        <div className="inline-block px-6 py-2 rounded-full text-white font-black text-xl mb-4 shadow-md" style={{ backgroundColor: data.color }}>
          {resultType}
        </div>
        
        <h1 className="text-3xl md:text-5xl font-black text-slate-800 mb-2">
          {data.title}
        </h1>
        <p className="text-slate-500 text-lg font-medium italic mb-8">{data.subtitle}</p>
        
        <p className="text-lg text-slate-700 leading-relaxed max-w-2xl mx-auto bg-white/60 p-6 rounded-2xl border border-white">
          {data.description}
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {/* Strengths */}
        <div className="bg-white/80 backdrop-blur rounded-2xl p-6 border border-white shadow-sm hover:shadow-md transition-shadow">
          <h3 className="text-xl font-bold mb-4 flex items-center text-rose-500">
            <span className="mr-2">💪</span> 強み
          </h3>
          <ul className="space-y-3">
            {data.strengths.map((s, i) => (
              <li key={i} className="flex items-center text-slate-700">
                <span className="w-2 h-2 rounded-full bg-rose-300 mr-3" />
                {s}
              </li>
            ))}
          </ul>
        </div>

        {/* Work Style */}
        <div className="bg-white/80 backdrop-blur rounded-2xl p-6 border border-white shadow-sm hover:shadow-md transition-shadow">
          <h3 className="text-xl font-bold mb-4 flex items-center text-indigo-500">
            <span className="mr-2">⚙️</span> 働き方
          </h3>
          <ul className="space-y-3">
            {data.workStyle.map((s, i) => (
              <li key={i} className="flex items-center text-slate-700">
                <span className="w-2 h-2 rounded-full bg-indigo-300 mr-3" />
                {s}
              </li>
            ))}
          </ul>
        </div>
        
        {/* Salary */}
        <div className="md:col-span-2 bg-gradient-to-r from-slate-800 to-slate-700 rounded-2xl p-8 text-white shadow-xl relative overflow-hidden">
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-center">
            <div>
              <h3 className="text-slate-300 font-bold mb-2">💰 想定年収レンジ</h3>
              <p className="text-xs text-slate-400">※経験・スキル・業界により変動します</p>
            </div>
            <p className="text-3xl md:text-4xl font-black mt-4 md:mt-0 text-amber-300">
              {data.salaryRange}
            </p>
          </div>
          {/* Decorative circles */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
        </div>
      </div>

      {/* Careers */}
      <div className="mb-16">
        <h3 className="text-2xl font-bold text-center mb-2 text-slate-800">🎯 あなたに向いている職業</h3>
        <p className="text-center text-slate-500 mb-8">性格特性を活かせる具体的なキャリア</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.careers.map((career, i) => (
            <div key={i} className="bg-white/90 p-6 rounded-2xl shadow-sm border border-slate-100 hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
              <h4 className="text-lg font-bold text-slate-800 mb-3 pb-2 border-b border-slate-100">
                {career.role}
              </h4>
              <p className="text-sm text-slate-600 leading-relaxed">
                {career.reason}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row justify-center gap-4 text-center">
        <button 
          onClick={() => navigate('/gallery')}
          className="px-8 py-3 rounded-xl bg-white border border-slate-200 text-slate-600 font-bold hover:bg-slate-50 transition-colors"
        >
          全タイプ一覧を見る
        </button>
        <button 
          onClick={() => {
            localStorage.removeItem('mbtiResult');
            navigate('/');
          }}
          className="px-8 py-3 rounded-xl bg-slate-800 text-white font-bold hover:bg-slate-700 transition-colors shadow-lg"
        >
          もう一度診断する
        </button>
      </div>
    </div>
  );
};

export default Result;