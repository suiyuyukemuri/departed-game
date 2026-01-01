'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useGameStore } from '@/lib/store/gameStore';
import { Tutorial } from '@/components/game/Tutorial';
import Button from '@/components/ui/Button';
import PlayerNamePhase from '@/components/game/PlayerNamePhase';
import RolePhase from '@/components/game/RolePhase';
import QuestionPhase from '@/components/game/QuestionPhase';
import DiscussionPhase from '@/components/game/DiscussionPhase';
import VotePhase from '@/components/game/VotePhase';
import ResultPhase from '@/components/game/ResultPhase';
import { Difficulty } from '@/lib/types/game';

const difficultyLabels: Record<Difficulty, { label: string; color: string }> = {
  easy: { label: '初級', color: 'bg-green-500' },
  medium: { label: '中級', color: 'bg-comic-yellow' },
  hard: { label: '上級', color: 'bg-orange-500' },
  expert: { label: '超上級', color: 'bg-hero-red' },
  departed: { label: 'ディパーティッド', color: 'bg-purple-600' },
};

function HomePage() {
  const [showTutorial, setShowTutorial] = useState(false);
  const {
    playerCount,
    selectedDifficulties,
    setPlayerCount,
    setSelectedDifficulties,
    startGame,
  } = useGameStore();

  if (showTutorial) {
    return <Tutorial onClose={() => setShowTutorial(false)} />;
  }

  const toggleDifficulty = (difficulty: Difficulty) => {
    if (selectedDifficulties.includes(difficulty)) {
      if (selectedDifficulties.length > 1) {
        setSelectedDifficulties(selectedDifficulties.filter((d) => d !== difficulty));
      }
    } else {
      setSelectedDifficulties([...selectedDifficulties, difficulty]);
    }
  };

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
      {/* タイトル */}
      <Image
        src="/images/departed_logo.png"
        alt="ディパーティッド"
        width={520}
        height={260}
        className="mb-8"
        priority
      />

      <div className="w-full max-w-md space-y-8">
        {/* プレイヤー人数選択 */}
        <div className="bg-white rounded-xl p-6 border-4 border-comic-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <h2 className="text-2xl font-heading font-black text-comic-black mb-4 text-center">
            プレイヤー人数
          </h2>
          <div className="flex justify-center items-center gap-4">
            <Button
              variant="outline"
              size="lg"
              onClick={() => setPlayerCount(Math.max(4, playerCount - 1))}
              disabled={playerCount <= 4}
            >
              -
            </Button>
            <span className="text-5xl font-heading font-black text-comic-black w-20 text-center">
              {playerCount}
            </span>
            <Button
              variant="outline"
              size="lg"
              onClick={() => setPlayerCount(Math.min(8, playerCount + 1))}
              disabled={playerCount >= 8}
            >
              +
            </Button>
          </div>
          <p className="text-center text-gray-500 mt-2 font-body">
            {playerCount >= 6 ? 'モールが登場します' : '4〜5人: モールなし'}
          </p>
        </div>

        {/* 難易度選択 */}
        <div className="bg-white rounded-xl p-6 border-4 border-comic-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <h2 className="text-2xl font-heading font-black text-comic-black mb-4 text-center">
            難易度
          </h2>
          <div className="flex flex-wrap justify-center gap-2">
            {(Object.keys(difficultyLabels) as Difficulty[]).map((difficulty) => {
              const isSelected = selectedDifficulties.includes(difficulty);
              const { label, color } = difficultyLabels[difficulty];

              return (
                <button
                  key={difficulty}
                  onClick={() => toggleDifficulty(difficulty)}
                  className={`
                    px-4 py-2 rounded-lg font-heading font-bold
                    border-2 border-comic-black
                    transition-all duration-100
                    ${isSelected
                      ? `${color} text-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]`
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }
                  `}
                >
                  {label}
                </button>
              );
            })}
          </div>
          <p className="text-center text-gray-500 mt-2 font-body text-sm">
            複数選択可能
          </p>
        </div>

        {/* ゲーム開始ボタン */}
        <Button size="xl" fullWidth onClick={startGame}>
          ゲーム開始
        </Button>

        {/* チュートリアルボタン */}
        <Button variant="outline" fullWidth onClick={() => setShowTutorial(true)}>
          遊び方を見る
        </Button>
      </div>

      {/* フッター */}
      <footer className="mt-12 text-center text-gray-500 font-body text-sm">
        <p>みんなでワイワイ楽しもう!</p>
      </footer>
    </div>
  );
}

export default function Home() {
  const { phase } = useGameStore();

  switch (phase) {
    case 'setup':
      return <HomePage />;
    case 'playerNames':
      return <PlayerNamePhase />;
    case 'role':
      return <RolePhase />;
    case 'question':
      return <QuestionPhase />;
    case 'discussion':
      return <DiscussionPhase />;
    case 'vote':
      return <VotePhase />;
    case 'result':
      return <ResultPhase />;
    default:
      return <HomePage />;
  }
}
