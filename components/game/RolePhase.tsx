'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useGameStore } from '@/lib/store/gameStore';
import Button from '@/components/ui/Button';
import { RoleType } from '@/lib/types/game';

const roleNames: Record<RoleType, string> = {
  handler: 'ハンドラー',
  rat: 'ラット',
  mole: 'モール',
  agent: 'エージェント',
};

const roleColors: Record<RoleType, string> = {
  handler: 'bg-justice-blue',
  rat: 'bg-hero-red',
  mole: 'bg-purple-600',
  agent: 'bg-green-500',
};

const roleImages: Record<RoleType, string> = {
  handler: '/images/departed_handler.png',
  rat: '/images/departed_rat.png',
  mole: '/images/departed_mole.png',
  agent: '/images/departed_agent.png',
};

// 役職説明（ミッション）
const roleMissions: Record<RoleType, string> = {
  handler: 'お題を知っています。質問には「Yes / No / どちらとも / 部分的に」で答えてください。',
  rat: 'お題を知っています。正体を隠しながら、エージェントを混乱させてください。',
  mole: 'ラットの味方です。ラットを守り、別の人に疑いを向けてください。',
  agent: '質問してお題を当て、ラットを見つけてください。',
};

// 勝利条件
const roleWinConditions: Record<RoleType, string> = {
  handler: 'お題が当たり、ラットを見つけ出せば勝利！',
  rat: 'お題が当たっても、投票で逃げ切れば勝利！',
  mole: 'ラットが逃げ切れば一緒に勝利！',
  agent: 'お題が当たり、ラットを見つけ出せば勝利！',
};

// モールに見せるラットの説明
const ratExplanationForMole = 'ラットはお題を知っていて、エージェントを混乱させる役割です。あなたはラットの正体がバレないよう協力してください。';

export function RolePhase() {
  const [isRevealed, setIsRevealed] = useState(false);
  const {
    playerNames,
    roles,
    moleInfo,
    roleConfirmationOrder,
    currentRoleConfirmIndex,
    currentTheme,
    confirmRole,
  } = useGameStore();

  // 配列境界チェック
  if (
    roleConfirmationOrder.length === 0 ||
    currentRoleConfirmIndex >= roleConfirmationOrder.length
  ) {
    return null;
  }

  const currentPlayerIndex = roleConfirmationOrder[currentRoleConfirmIndex];
  const currentPlayerName = playerNames[currentPlayerIndex] ?? '';
  const currentRole = roles.find((r) => r.playerIndex === currentPlayerIndex);
  const isLastPlayer = currentRoleConfirmIndex === roleConfirmationOrder.length - 1;

  const handleReveal = () => {
    setIsRevealed(true);
  };

  const handleNext = () => {
    setIsRevealed(false);
    confirmRole();
  };

  if (!currentRole) return null;

  const roleName = roleNames[currentRole.role];
  const roleColor = roleColors[currentRole.role];
  const roleMission = roleMissions[currentRole.role];
  const winCondition = roleWinConditions[currentRole.role];

  const isMole = currentRole.role === 'mole' && moleInfo;
  const ratName = isMole ? playerNames[moleInfo.ratPlayerIndex] : null;

  return (
    <div className={`min-h-screen relative flex flex-col items-center justify-center p-4 ${isRevealed ? roleColor : ''}`}>
      {/* 未公開時は背景画像を表示 */}
      {!isRevealed && (
        <Image
          src="/images/departed_background.png"
          alt=""
          fill
          className="object-cover -z-10"
          priority
        />
      )}
      {!isRevealed ? (
        <div className="bg-white rounded-2xl p-6 md:p-8 w-full max-w-md shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] border-4 border-comic-black text-center">
          <h1 className="comic-heading text-3xl md:text-4xl mb-4">
            役職確認
          </h1>
          <p className="text-xl font-body mb-6">
            <span className="font-heading font-black text-2xl md:text-3xl">{currentPlayerName}</span>
            <br />
            さんに携帯を渡してください
          </p>
          <p className="text-lg text-gray-600 mb-6 font-body">
            ({currentRoleConfirmIndex + 1} / {roleConfirmationOrder.length})
          </p>
          <Button size="xl" onClick={handleReveal}>
            役職を見る
          </Button>
        </div>
      ) : (
        <>
          <div className="text-center">
            <p className="text-xl md:text-2xl text-white font-body mb-4">
              {currentPlayerName}さん
            </p>
            <h2 className="text-4xl md:text-6xl font-heading font-black text-white mb-4"
              style={{ textShadow: '4px 4px 0px rgba(0,0,0,0.3)' }}>
              あなたは
            </h2>
            <h1 className="text-6xl md:text-8xl font-heading font-black text-white mb-4"
              style={{ textShadow: '6px 6px 0px rgba(0,0,0,0.3)' }}>
              {roleName}
            </h1>
            {/* 役職画像 */}
            <div className="mb-4">
              <Image
                src={roleImages[currentRole.role]}
                alt={roleName}
                width={200}
                height={200}
                className="mx-auto rounded-lg"
              />
            </div>
            {/* ミッション説明 */}
            <p className="text-lg md:text-xl text-white/90 font-body mb-4 max-w-md mx-auto">
              {roleMission}
            </p>

            {/* 勝利条件 */}
            <div className="bg-white/20 rounded-lg px-4 py-2 mb-6 inline-block">
              <p className="text-lg md:text-xl font-heading font-bold text-comic-yellow">
                {winCondition}
              </p>
            </div>

            {/* モールの場合：ラット情報 */}
            {isMole && ratName && (
              <div className="bg-white/20 rounded-xl p-6 mb-6 border-4 border-white max-w-md mx-auto">
                <p className="text-2xl md:text-3xl font-heading font-black text-white">
                  ラットは
                </p>
                <p className="text-4xl md:text-5xl font-heading font-black text-comic-yellow mt-2"
                  style={{ textShadow: '3px 3px 0px rgba(0,0,0,0.5)' }}>
                  {ratName}
                </p>
                <p className="text-2xl md:text-3xl font-heading font-black text-white mt-2">
                  です
                </p>
                <p className="text-sm md:text-base text-white/80 font-body mt-4">
                  {ratExplanationForMole}
                </p>
              </div>
            )}

            {/* ハンドラー・ラットの場合：お題を表示 */}
            {(currentRole.role === 'handler' || currentRole.role === 'rat') && currentTheme && (
              <div className="bg-white rounded-xl p-6 mb-6 border-4 border-comic-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] max-w-md mx-auto">
                <p className="text-sm font-body text-gray-500 mb-2">
                  {currentTheme.category}
                </p>
                <h3 className="text-4xl md:text-5xl font-heading font-black text-comic-black"
                  style={{ textShadow: '3px 3px 0px rgba(0,0,0,0.2)' }}>
                  {currentTheme.theme}
                </h3>
              </div>
            )}

            {/* ハンドラーの場合：注意書き */}
            {currentRole.role === 'handler' && (
              <div className="bg-white/90 rounded-lg p-4 mb-6 max-w-md mx-auto border-2 border-comic-black">
                <p className="text-lg font-heading font-bold text-comic-black text-center">
                  お題は秘密にしてください
                </p>
              </div>
            )}

            {/* ラットの場合：注意書き */}
            {currentRole.role === 'rat' && (
              <div className="bg-white/90 rounded-lg p-4 mb-6 max-w-md mx-auto border-2 border-comic-black">
                <p className="text-lg font-heading font-bold text-comic-black text-center">
                  お題は秘密にしてください
                </p>
              </div>
            )}

            <Button
              size="xl"
              variant="primary"
              onClick={handleNext}
            >
              {isLastPlayer ? 'ゲーム開始' : '次のプレイヤー'}
            </Button>
          </div>
        </>
      )}
    </div>
  );
}

export default RolePhase;
