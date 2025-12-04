import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MBTI_TYPES } from '../constants';

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 animate-[fadeInDown_1s_ease-out]">
      <header className="text-center mb-14 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-rose-300/20 blur-[100px] -z-10 rounded-full animate-pulse" />
        
        <div className="inline-block mb-4 text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-rose-500 to-orange-400">
          ✨ Work Type MBTI
        </div>
        
        <h1 className="text-4xl md:text-6xl font-black mb-6 text-slate-800 leading-tight tracking-tight">
          あなたの<span className="bg-gradient-to-r from-rose-400 to-orange-400 bg-clip-text text-transparent">働き方タイプ</span>診断
        </h1>
        
        <p className="text-lg md:text-xl text-slate-600 font-medium max-w-2xl mx-auto leading-relaxed">
          16の質問で、あなたの強みと適職を発見しよう。<br/>
          自分に合った仕事スタイルを見つける第一歩。
        </p>
      </header>

      {/* Hero Characters Grid */}
      <div className="flex flex-wrap justify-center gap-4 mb-16 opacity-80">
        {Object.values(MBTI_TYPES).slice(0, 7).map((type, i) => (
           <div key={i} className="text-4xl bg-white/50 p-4 rounded-2xl shadow-sm backdrop-blur-sm animate-[float_6s_ease-in-out_infinite]" style={{ animationDelay: `${i * 0.2}s` }}>
             {type.emoji}
           </div>
        ))}
      </div>

      <div className="bg-white/80 backdrop-blur-xl rounded-[2rem] p-8 md:p-12 shadow-[0_8px_32px_rgba(255,107,157,0.12)] border border-white/60 text-center max-w-2xl mx-auto relative overflow-hidden group">
        <div className="relative z-10">
          <h2 className="text-2xl font-bold text-slate-800 mb-6">準備はいいですか？</h2>
          <p className="text-slate-500 mb-8">所要時間：約3分</p>
          
          <button 
            onClick={() => navigate('/quiz')}
            className="w-full md:w-auto px-12 py-4 bg-gradient-to-r from-rose-400 to-orange-400 rounded-2xl text-white text-lg font-bold shadow-lg shadow-rose-200 hover:shadow-xl hover:shadow-rose-300 hover:-translate-y-1 transition-all duration-300 active:scale-95"
          >
            診断をスタートする
          </button>
        </div>
        
        {/* Button glow effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-rose-100 to-orange-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      </div>

      <div className="mt-12 text-center">
        <button onClick={() => navigate('/gallery')} className="text-slate-500 hover:text-rose-500 font-medium transition-colors text-sm underline underline-offset-4 decoration-rose-200">
          全16タイプの一覧を見る
        </button>
      </div>

      <footer className="mt-20 text-center text-slate-400 text-sm font-medium">
        &copy; 2025 Work Type MBTI. All rights reserved.
      </footer>
    </div>
  );
};

export default Home;