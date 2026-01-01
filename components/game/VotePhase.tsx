'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useGameStore } from '@/lib/store/gameStore';
import Button from '@/components/ui/Button';
import PlayerSelector from '@/components/ui/PlayerSelector';

export function VotePhase() {
  const [selectedTarget, setSelectedTarget] = useState<number | null>(null);
  const {
    playerNames,
    playerCount,
    roles,
    currentVoterIndex,
    isReVote,
    isHandlerDeciding,
    tiedPlayerIndices,
    submitVote,
    handlerDecide,
  } = useGameStore();

  // 配列境界チェック
  const currentVoterName = currentVoterIndex < playerNames.length
    ? playerNames[currentVoterIndex]
    : '';

  // ハンドラーのインデックス
  const handlerIndex = roles.find((r) => r.role === 'handler')?.playerIndex;
  const handlerName = handlerIndex !== undefined ? playerNames[handlerIndex] : '';

  const handleVote = () => {
    if (selectedTarget !== null) {
      submitVote(selectedTarget);
      setSelectedTarget(null);
    }
  };

  const handleHandlerDecision = () => {
    if (selectedTarget !== null) {
      handlerDecide(selectedTarget);
    }
  };

  // ハンドラー決定画面
  if (isHandlerDeciding) {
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
          <div className="text-center mb-6">
            <h1 className="text-3xl md:text-4xl font-heading font-black text-hero-red mb-2">
              同数票!
            </h1>
            <p className="text-lg font-body text-comic-black mb-2">
              ハンドラーが決定してください
            </p>
            <p className="text-xl md:text-2xl font-heading font-black text-comic-black">
              {handlerName}さん
            </p>
          </div>

          <PlayerSelector
            playerNames={playerNames}
            onSelect={setSelectedTarget}
            excludeIndices={playerNames
              .map((_, i) => i)
              .filter((i) => !tiedPlayerIndices.includes(i) || i === handlerIndex)}
            selectedIndex={selectedTarget}
            title="追放するプレイヤーを選択"
          />

          <div className="mt-6">
            <Button
              size="xl"
              fullWidth
              onClick={handleHandlerDecision}
              disabled={selectedTarget === null}
            >
              決定
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // 投票画面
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
          <h1 className="comic-heading text-3xl md:text-4xl mb-2">
            {isReVote ? '再投票' : '投票'}
          </h1>
          {isReVote && (
            <p className="text-lg font-body text-hero-red font-bold mb-2">
              同数票のため再投票!
            </p>
          )}
          <p className="text-base font-body text-gray-600 mb-1">
            ラットだと思う人に投票しよう
          </p>
          <p className="text-sm text-gray-500 font-body">
            ({currentVoterIndex + 1} / {playerCount})
          </p>
        </div>

        {/* 現在の投票者 */}
        <div className="bg-comic-yellow rounded-xl p-4 mb-4 border-4 border-comic-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-center">
          <p className="text-sm font-body text-comic-black/70 mb-1">
            投票者
          </p>
          <p className="text-2xl md:text-3xl font-heading font-black text-comic-black">
            {currentVoterName}
          </p>
        </div>

        {/* プレイヤー選択 */}
        <div className="mb-6">
          <PlayerSelector
            playerNames={playerNames}
            onSelect={setSelectedTarget}
            excludeIndices={[currentVoterIndex]}
            selectedIndex={selectedTarget}
            title="投票先を選択"
          />
        </div>

        {/* 投票ボタン */}
        <Button
          size="xl"
          fullWidth
          variant="red"
          onClick={handleVote}
          disabled={selectedTarget === null}
        >
          投票する
        </Button>
      </div>
    </div>
  );
}

export default VotePhase;
