import React from 'react';

interface ProgressBarProps {
  current: number;
  total: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ current, total }) => {
  // Logic change: Convert to percentage instead of showing "1 / 16"
  const percentage = Math.round((current / total) * 100);

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50">
        {/* Bar */}
        <div className="h-2 w-full bg-[#f5f2ed]">
          <div 
            className="h-full bg-gradient-to-r from-rose-400 via-orange-400 to-rose-400 bg-[length:200%_100%] animate-[gradientShift_3s_ease_infinite] transition-all duration-500 ease-out shadow-[0_0_24px_rgba(255,107,157,0.3)]"
            style={{ width: `${percentage}%` }}
          />
        </div>
        {/* Text */}
        <div className="bg-white/90 backdrop-blur-md text-center py-1.5 shadow-sm border-b border-white/50">
           <span className="text-sm font-bold text-gray-500 tracking-wider">
             {percentage}% 完了
           </span>
        </div>
      </div>
      {/* Spacer to prevent content overlap */}
      <div className="h-10 mb-8" />
    </>
  );
};

export default ProgressBar;