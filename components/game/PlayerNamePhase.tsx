'use client';

import Image from 'next/image';
import { useGameStore } from '@/lib/store/gameStore';
import Button from '@/components/ui/Button';

export function PlayerNamePhase() {
  const { playerCount, playerNames, setPlayerName, confirmPlayerNames } = useGameStore();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // 空の名前がある場合はデフォルト名を設定
    playerNames.forEach((name, index) => {
      if (!name.trim()) {
        setPlayerName(index, `プレイヤー${index + 1}`);
      }
    });

    confirmPlayerNames();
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
      {/* 白いカード */}
      <div className="bg-white rounded-2xl p-6 md:p-8 w-full max-w-md shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] border-4 border-comic-black">
        <h1 className="comic-heading text-3xl md:text-4xl mb-6 text-center">
          プレイヤー名を入力
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          {Array.from({ length: playerCount }).map((_, index) => (
            <div key={index} className="flex flex-col">
              <label
                htmlFor={`player-${index}`}
                className="text-lg font-heading font-bold mb-2 text-comic-black"
              >
                プレイヤー {index + 1}
              </label>
              <input
                id={`player-${index}`}
                type="text"
                value={playerNames[index] || ''}
                onChange={(e) => setPlayerName(index, e.target.value)}
                placeholder={`プレイヤー${index + 1}`}
                className="
                  text-xl p-4
                  border-4 border-comic-black rounded-lg
                  shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]
                  font-body
                  bg-white text-comic-black
                  focus:outline-none focus:ring-4 focus:ring-comic-yellow
                "
              />
            </div>
          ))}

          <div className="pt-4">
            <Button type="submit" size="xl" fullWidth>
              次へ
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default PlayerNamePhase;
