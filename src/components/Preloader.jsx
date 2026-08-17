import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { finishLoading, setLoadingProgress } from '../store/slices/uiSlice';
import { Flame } from 'lucide-react';

export function Preloader() {
  const dispatch = useDispatch();
  const { isLoading, progress } = useSelector((state) => state.ui);
  const [localProgress, setLocalProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setLocalProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            dispatch(finishLoading());
          }, 300);
          return 100;
        }
        const next = prev + Math.floor(Math.random() * 25 + 15);
        const capped = next > 100 ? 100 : next;
        dispatch(setLoadingProgress(capped));
        return capped;
      });
    }, 120);

    return () => clearInterval(interval);
  }, [dispatch]);

  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F7F3EA] transition-opacity duration-700">
      <div className="flex flex-col items-center max-w-sm px-6 text-center">
        {/* Brand Icon */}
        <div className="w-16 h-16 rounded-full bg-[#C85C32]/10 border border-[#C85C32]/20 flex items-center justify-center mb-6 animate-pulse">
          <Flame className="w-8 h-8 text-[#C85C32]" />
        </div>

        {/* Title */}
        <h1 className="font-display text-3xl tracking-wider text-[#211A16] font-bold mb-2 uppercase">
          STACK & FIRE
        </h1>
        <p className="font-serif italic text-[#C85C32] text-lg mb-8">
          Built Layer By Layer.
        </p>

        {/* Progress Bar Container */}
        <div className="w-64 h-1.5 bg-[#E8E2D5] rounded-full overflow-hidden mb-4 shadow-inner">
          <div
            className="h-full bg-gradient-to-r from-[#D99A45] to-[#C85C32] transition-all duration-300 ease-out"
            style={{ width: `${localProgress}%` }}
          />
        </div>

        <p className="text-xs tracking-widest text-[#211A16]/60 uppercase font-medium">
          PREPARING YOUR TABLE… {localProgress}%
        </p>
      </div>
    </div>
  );
}
