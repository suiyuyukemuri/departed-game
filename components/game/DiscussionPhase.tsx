'use client';

import { useState, useCallback, useEffect } from 'react';
import Image from 'next/image';
import { useGameStore } from '@/lib/store/gameStore';
import Button from '@/components/ui/Button';
import Timer from '@/components/ui/Timer';

const DISCUSSION_TIME = 180; // 3分

// 役職ごとのディスカッションのコツ
const discussionTips = [
  {
    role: 'ハンドラー',
    color: 'bg-justice-blue',
    textColor: 'text-white',
    tip: '筋が良い質問をしていた人を探そう。答えに誘導していたラットがそこにはいます。',
  },
  {
    role: 'ラット',
    color: 'bg-hero-red',
    textColor: 'text-white',
    tip: '自分ではない人をラットとしてみんなが投票するように誘導しよう。',
  },
  {
    role: 'モール',
    color: 'bg-purple-600',
    textColor: 'text-white',
    tip: 'ラットを見抜いて当てられないように守ろう。',
  },
  {
    role: 'エージェント',
    color: 'bg-green-500',
    textColor: 'text-white',
    tip: 'お題をエージェントたちが当て、ラットを見つけ出せば勝利！',
  },
];

export function DiscussionPhase() {
  const { currentTheme, endDiscussion } = useGameStore();
  const [timerSeconds, setTimerSeconds] = useState(DISCUSSION_TIME);
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  // タイマー開始（初回マウント時に自動開始）
  useEffect(() => {
    setIsTimerRunning(true);
  }, []);

  const handleTick = useCallback(() => {
    setTimerSeconds((prev) => (prev !== null && prev > 0 ? prev - 1 : prev));
  }, []);

  return (
    <div className="min-h-screen relative flex flex-col items-center justify-center p-4">
      {/* 背景画像 */}
      <Image
        src="/images/departed_background.png"
        alt=""
        fill
        className="object-cover -z-10"
        priority
      />
      {/* 白いカード */}
      <div className="bg-white rounded-2xl p-6 md:p-8 w-full max-w-md shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] border-4 border-comic-black">
        {/* ヘッダー */}
        <div className="text-center mb-4">
          <h1 className="comic-heading text-3xl md:text-4xl mb-1">
            ディスカッション
          </h1>
          <p className="text-base font-body text-gray-600">
            ラットは誰だ? 話し合おう!
          </p>
        </div>

        {/* タイマー */}
        <div className="flex justify-center mb-4">
          <Timer
            seconds={timerSeconds}
            isRunning={isTimerRunning}
            onTick={handleTick}
            showWarning={true}
          />
        </div>

        {/* お題表示（正解したので表示可能） */}
        {currentTheme && (
          <div className="bg-comic-yellow rounded-xl p-4 mb-4 border-4 border-comic-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-center">
            <p className="text-sm font-body text-comic-black/70 mb-1">
              お題
            </p>
            <p className="text-2xl md:text-3xl font-heading font-black text-comic-black">
              {currentTheme.theme}
            </p>
          </div>
        )}

        {/* 役職ごとのディスカッションのコツ */}
        <div className="space-y-2 mb-6 max-h-48 overflow-auto">
          <h3 className="text-base font-heading font-bold text-comic-black text-center mb-2">
            各役職のミッション
          </h3>
          {discussionTips.map((item) => (
            <div
              key={item.role}
              className={`${item.color} rounded-lg p-3 border-2 border-comic-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]`}
            >
              <p className={`font-heading font-bold ${item.textColor} text-base mb-1`}>
                {item.role}
              </p>
              <p className={`font-body ${item.textColor} text-xs opacity-90`}>
                {item.tip}
              </p>
            </div>
          ))}
        </div>

        {/* 終了ボタン */}
        <Button size="xl" fullWidth variant="blue" onClick={endDiscussion}>
          投票へ進む
        </Button>
      </div>
    </div>
  );
}

export default DiscussionPhase;
