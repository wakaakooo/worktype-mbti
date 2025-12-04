import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MBTI_TYPES } from '../constants';
import { MBTICode } from '../types';

const Gallery: React.FC = () => {
  const navigate = useNavigate();

  const handleSelect = (type: string) => {
    localStorage.setItem('mbtiResult', type);
    navigate('/result');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <header className="text-center mb-12">
        <button 
          onClick={() => navigate('/')}
          className="text-rose-500 font-bold mb-4 hover:underline"
        >
          ← トップに戻る
        </button>
        <h1 className="text-3xl md:text-4xl font-black text-slate-800 mb-4">全16タイプ一覧</h1>
        <p className="text-slate-500">それぞれの働き方の特徴を見てみましょう</p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {(Object.keys(MBTI_TYPES) as MBTICode[]).map((type, i) => {
          const data = MBTI_TYPES[type];
          return (
            <button
              key={type}
              onClick={() => handleSelect(type)}
              className="group bg-white rounded-3xl p-6 text-center shadow-sm border border-transparent hover:border-rose-200 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-center"
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300 bg-slate-50 w-24 h-24 rounded-full flex items-center justify-center">
                {data.emoji}
              </div>
              
              <div 
                className="px-4 py-1 rounded-full text-white text-sm font-bold mb-3 shadow-sm"
                style={{ backgroundColor: data.color }}
              >
                {type}
              </div>
              
              <h3 className="text-lg font-bold text-slate-800 mb-1">{data.title}</h3>
              <p className="text-xs text-slate-400 font-medium italic">{data.subtitle}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Gallery;