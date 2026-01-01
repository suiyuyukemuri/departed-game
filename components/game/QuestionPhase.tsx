'use client';

import { useState, useCallback } from 'react';
import Image from 'next/image';
import { useGameStore } from '@/lib/store/gameStore';
import Button from '@/components/ui/Button';
import Timer from '@/components/ui/Timer';

export function QuestionPhase() {
  const [showTheme, setShowTheme] = useState(false);
  const [showGiveUpConfirm, setShowGiveUpConfirm] = useState(false);
  const [showCorrect, setShowCorrect] = useState(false);
  const {
    timerSeconds,
    isTimerRunning,
    currentTheme,
    startTimer,
    tickTimer,
    markCorrect,
    timeUp,
    giveUp,
  } = useGameStore();

  const handleTick = useCallback(() => {
    tickTimer();
  }, [tickTimer]);

  // タイマーが0になっても自動遷移しない（ボタン表示のみ）
  const handleTimeUp = useCallback(() => {
    // 何もしない - ユーザーが「回答を見る」を押すまで待つ
  }, []);

  const isTimeUp = timerSeconds === 0;

  // 正解トランジション画面
  if (showCorrect) {
    return (
      <div className="min-h-screen relative">
        <Image
          src="/images/departed_correct.png"
          alt="正解!"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-end pb-12">
          <Button size="xl" onClick={markCorrect}>
            ディスカッションへ
          </Button>
        </div>
      </div>
    );
  }

  // タイムアップ後、お題表示画面
  if (isTimeUp && showTheme) {
    return (
      <div className="min-h-screen bg-hero-red flex flex-col items-center justify-center p-4">
        <Image
          src="/images/departed_timeup.png"
          alt="タイムアップ!"
          width={350}
          height={250}
          className="mb-8"
        />

        <div className="bg-white rounded-xl p-8 mb-8 border-4 border-comic-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <p className="text-sm font-body text-gray-500 mb-2 text-center">
            {currentTheme?.category}
          </p>
          <p
            className="text-5xl md:text-7xl font-heading font-black text-comic-black text-center"
            style={{ textShadow: '4px 4px 0px rgba(0,0,0,0.2)' }}
          >
            {currentTheme?.theme}
          </p>
        </div>

        <Button size="xl" onClick={timeUp}>
          結果を見る
        </Button>
      </div>
    );
  }

  // タイムアップ後、回答を見るボタン
  if (isTimeUp) {
    return (
      <div className="min-h-screen bg-hero-red flex flex-col items-center justify-center p-4">
        <Image
          src="/images/departed_timeup.png"
          alt="タイムアップ!"
          width={350}
          height={250}
          className="mb-8"
        />
        <p className="text-xl md:text-2xl text-white font-body mb-8 text-center">
          残念！時間切れです
        </p>
        <Button size="xl" variant="primary" onClick={() => setShowTheme(true)}>
          回答を見る
        </Button>
      </div>
    );
  }

  // 通常画面
  return (
    <div className="min-h-screen bg-halftone-white flex flex-col items-center justify-center p-4">
      {/* タイマー */}
      <div className="mb-6">
        <Timer
          seconds={timerSeconds}
          isRunning={isTimerRunning}
          onTick={handleTick}
          onTimeUp={handleTimeUp}
        />
      </div>

      {/* 説明文（タイマー開始前のみ表示） */}
      {!isTimerRunning && timerSeconds !== null && timerSeconds > 0 && (
        <div className="bg-white rounded-lg p-4 mb-6 max-w-md mx-auto border-2 border-comic-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <h2 className="text-xl font-heading font-bold text-comic-black mb-3 text-center">
            質問タイム
          </h2>
          <ul className="text-left text-base font-body text-comic-black space-y-2">
            <li>• ハンドラーへ自由に質問できます</li>
            <li>• ハンドラーは「Yes / No / どちらともいえない / 部分的にそう」で回答</li>
            <li>• いつでも「答えは○○ですか？」と聞いてOK</li>
          </ul>
        </div>
      )}

      {/* ボタン */}
      <div className="flex flex-col items-center">
        {/* タイマー開始ボタン */}
        {!isTimerRunning && timerSeconds !== null && timerSeconds > 0 && (
          <Button size="xl" variant="green" onClick={startTimer}>
            タイマー開始
          </Button>
        )}

        {/* 正解ボタン（タイマー中は常に表示） */}
        {isTimerRunning && (
          <Button
            size="xl"
            variant="green"
            onClick={() => setShowCorrect(true)}
            className="min-w-[200px] text-2xl py-6"
          >
            正解！
          </Button>
        )}

        {/* 諦めるボタン（タイマー中に表示） */}
        {isTimerRunning && (
          <Button
            size="lg"
            variant="outline"
            onClick={() => setShowGiveUpConfirm(true)}
            className="mt-8"
          >
            諦める
          </Button>
        )}
      </div>

      {/* 確認モーダル */}
      {showGiveUpConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 border-4 border-comic-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] max-w-sm w-full">
            <h2 className="text-2xl font-heading font-black text-comic-black mb-4 text-center">
              本当に諦めますか？
            </h2>
            <p className="text-gray-600 font-body mb-6 text-center">
              全員負けになります
            </p>
            <div className="flex gap-4">
              <Button
                size="lg"
                variant="outline"
                fullWidth
                onClick={() => setShowGiveUpConfirm(false)}
              >
                キャンセル
              </Button>
              <Button
                size="lg"
                variant="red"
                fullWidth
                onClick={() => {
                  setShowGiveUpConfirm(false);
                  giveUp();
                }}
              >
                諦める
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default QuestionPhase;
