'use client';

import { useEffect } from 'react';

interface TimerProps {
  seconds: number | null;
  isRunning: boolean;
  onTick: () => void;
  onTimeUp?: () => void;
  showWarning?: boolean;
}

export function Timer({ seconds, isRunning, onTick, onTimeUp, showWarning = true }: TimerProps) {
  useEffect(() => {
    if (!isRunning || seconds === null || seconds <= 0) return;

    const interval = setInterval(() => {
      onTick();
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, seconds, onTick]);

  useEffect(() => {
    if (seconds === 0 && onTimeUp) {
      onTimeUp();
    }
  }, [seconds, onTimeUp]);

  const formatTime = (totalSeconds: number | null): string => {
    if (totalSeconds === null) return '--:--';
    const minutes = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const isWarning = showWarning && seconds !== null && seconds <= 30;
  const isCritical = showWarning && seconds !== null && seconds <= 10;

  return (
    <div className="flex flex-col items-center">
      <div
        className={`
          font-heading font-black text-[72px] md:text-[96px]
          border-4 border-comic-black rounded-xl
          px-8 py-4
          shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]
          transition-colors duration-300
          ${isCritical
            ? 'bg-hero-red text-white animate-pulse'
            : isWarning
              ? 'bg-comic-yellow text-comic-black'
              : 'bg-white text-comic-black'
          }
        `}
      >
        {formatTime(seconds)}
      </div>
      {!isRunning && seconds !== null && seconds > 0 && (
        <p className="mt-2 text-lg text-gray-600 font-body">
          タイマー待機中
        </p>
      )}
    </div>
  );
}

export default Timer;
