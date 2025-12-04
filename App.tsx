import React from 'react';
import { HashRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import Home from './pages/Home';
import Quiz from './pages/Quiz';
import Result from './pages/Result';
import Gallery from './pages/Gallery';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// Global Header Component
const Header: React.FC = () => {
  const navigate = useNavigate();
  return (
    <header className="w-full max-w-6xl mx-auto px-4 py-4 md:py-6 flex justify-between items-center animate-[fadeInDown_0.5s_ease-out]">
      <button 
        onClick={() => navigate('/')} 
        className="group flex items-center gap-2 hover:opacity-80 transition-opacity"
        aria-label="Go to Home"
      >
        <span className="text-xl md:text-2xl group-hover:scale-110 transition-transform duration-300">✨</span>
        <span className="text-lg md:text-xl font-black bg-clip-text text-transparent bg-gradient-to-r from-rose-500 to-orange-400">
          Work Type MBTI
        </span>
      </button>
      
      <nav>
        <button 
          onClick={() => navigate('/gallery')}
          className="flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-rose-500 transition-colors bg-white/50 px-4 py-2 rounded-full hover:bg-white hover:shadow-sm"
        >
          <span className="text-lg">👥</span>
          <span className="hidden sm:inline">全16タイプ一覧</span>
          <span className="sm:hidden">一覧</span>
        </button>
      </nav>
    </header>
  );
};

// Layout Component to handle conditional header rendering
const Layout: React.FC = () => {
  const location = useLocation();
  const isQuiz = location.pathname === '/quiz';

  return (
    <>
      {!isQuiz && <Header />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/result" element={<Result />} />
        <Route path="/gallery" element={<Gallery />} />
      </Routes>
    </>
  );
};

const App: React.FC = () => {
  return (
    <div className="min-h-screen relative overflow-hidden text-slate-800 selection:bg-rose-200 selection:text-rose-900 font-sans">
      {/* Background container */}
      <div className="fixed inset-0 bg-mesh -z-50 pointer-events-none" />
      
      <HashRouter>
        <ScrollToTop />
        <Layout />
      </HashRouter>
    </div>
  );
};

export default App;