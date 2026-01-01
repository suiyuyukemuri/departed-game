'use client';

import Image from 'next/image';
import { useGameStore } from '@/lib/store/gameStore';
import Button from '@/components/ui/Button';
import { RoleType, WinnerType } from '@/lib/types/game';

const roleNames: Record<RoleType, string> = {
  handler: 'ハンドラー',
  rat: 'ラット',
  mole: 'モール',
  agent: 'エージェント',
};

const roleColors: Record<RoleType, string> = {
  handler: 'bg-justice-blue text-white',
  rat: 'bg-hero-red text-white',
  mole: 'bg-purple-600 text-white',
  agent: 'bg-green-500 text-white',
};

const winnerMessages: Record<Exclude<WinnerType, null>, { title: string; subtitle: string; bgColor: string }> = {
  agents: {
    title: 'エージェント&ハンドラーの勝利!',
    subtitle: 'ラットを見つけ出しました!',
    bgColor: 'bg-justice-blue',
  },
  rat: {
    title: 'ラット&モールの勝利!',
    subtitle: 'ラットは逃げ切りました!',
    bgColor: 'bg-hero-red',
  },
  nobody: {
    title: '全員負け...',
    subtitle: 'お題を当てられませんでした',
    bgColor: 'bg-gray-600',
  },
};

export function ResultPhase() {
  const {
    playerNames,
    roles,
    votes,
    votedPlayerIndex,
    winner,
    currentTheme,
    resetGame,
    resetAll,
  } = useGameStore();

  if (!winner) return null;

  const winnerInfo = winnerMessages[winner];

  // 投票結果を集計
  const voteCounts: Record<number, number> = {};
  votes.forEach((vote) => {
    voteCounts[vote.targetIndex] = (voteCounts[vote.targetIndex] || 0) + 1;
  });

  // プレイヤーを役職でソート（ハンドラー、ラット、モール、エージェントの順）
  const roleOrder: RoleType[] = ['handler', 'rat', 'mole', 'agent'];
  const sortedRoles = [...roles].sort((a, b) => {
    return roleOrder.indexOf(a.role) - roleOrder.indexOf(b.role);
  });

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
        {/* 勝敗結果 */}
        <div className={`${winnerInfo.bgColor} rounded-xl p-4 mb-4 text-center`}>
          <h1 className="text-2xl md:text-3xl font-heading font-black text-white mb-2"
            style={{ textShadow: '3px 3px 0px rgba(0,0,0,0.3)' }}>
            {winnerInfo.title}
          </h1>
          <p className="text-base md:text-lg text-white/90 font-body">
            {winnerInfo.subtitle}
          </p>
        </div>

        {/* お題表示 */}
        {currentTheme && (
          <div className="bg-comic-yellow rounded-xl p-4 mb-4 border-4 border-comic-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-center">
            <p className="text-sm font-body text-comic-black/70 mb-1">
              お題
            </p>
            <p className="text-xl md:text-2xl font-heading font-black text-comic-black">
              {currentTheme.theme}
            </p>
          </div>
        )}

        {/* 投票結果（全員負け以外） */}
        {winner !== 'nobody' && votedPlayerIndex !== null && (
          <div className="bg-gray-100 rounded-xl p-3 mb-4 border-2 border-comic-black text-center">
            <p className="text-sm font-body text-gray-600 mb-1">
              追放されたプレイヤー
            </p>
            <p className="text-xl md:text-2xl font-heading font-black text-comic-black">
              {playerNames[votedPlayerIndex]}
            </p>
            <p className="text-base font-heading text-hero-red mt-1">
              ({roleNames[roles.find(r => r.playerIndex === votedPlayerIndex)?.role || 'agent']})
            </p>
          </div>
        )}

        {/* 役職一覧 */}
        <div className="mb-4">
          <h3 className="text-lg font-heading font-black text-comic-black mb-3 text-center">
            役職一覧
          </h3>
          <div className="space-y-2 max-h-40 overflow-auto">
            {sortedRoles.map((role) => (
              <div
                key={role.playerIndex}
                className={`
                  flex items-center justify-between
                  p-2 rounded-lg border-2 border-comic-black
                  ${votedPlayerIndex === role.playerIndex ? 'ring-2 ring-comic-yellow' : ''}
                `}
              >
                <span className="text-base font-body font-bold text-comic-black">
                  {playerNames[role.playerIndex]}
                </span>
                <span className={`
                  px-3 py-1 rounded-lg font-heading font-bold text-xs
                  border-2 border-comic-black
                  ${roleColors[role.role]}
                `}>
                  {roleNames[role.role]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ボタン */}
        <div className="space-y-3">
          <Button size="xl" fullWidth variant="primary" onClick={resetGame}>
            もう一度プレイ
          </Button>
          <Button size="lg" fullWidth variant="outline" onClick={resetAll}>
            ホームに戻る
          </Button>
        </div>
      </div>
    </div>
  );
}

export default ResultPhase;
