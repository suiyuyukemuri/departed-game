'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button';

interface TutorialProps {
  onClose: () => void;
}

const tutorialPages = [
  {
    title: 'ディパーティッドとは？',
    content: [
      '推理パーティーゲームです。',
      'プレイヤーはそれぞれ秘密の役職を持ち、お題を当てながらスパイ（ラット）を見つけ出します。',
    ],
    bgColor: 'bg-comic-yellow',
  },
  {
    title: '役職紹介',
    content: [
      { role: 'ハンドラー（1人）', desc: 'お題を知っている。質問に答える役。' },
      { role: 'ラット（1人）', desc: 'お題を知っているスパイ。正体を隠しながらエージェントを混乱させる。' },
      { role: 'モール（6人以上で1人）', desc: 'ラットの味方。ラットが誰か知っている。' },
      { role: 'エージェント（残り）', desc: 'お題を当て、ラットを見つける。' },
    ],
    bgColor: 'bg-justice-blue',
    textColor: 'text-white',
    isRoleList: true,
  },
  {
    title: 'ゲームの流れ',
    content: [
      '1. 役職配布: 各プレイヤーに役職が配られます',
      '2. 質問タイム: エージェントがハンドラーに質問（3分）',
      '3. ディスカッション: ラットは誰か話し合う（3分）',
      '4. 投票: ラットだと思う人に投票',
    ],
    bgColor: 'bg-hero-red',
    textColor: 'text-white',
  },
  {
    title: '勝利条件',
    content: [
      'エージェント＆ハンドラー: お題をエージェントたちが当て、ラットを投票で当てれば勝ち',
      'ラット＆モール: お題をエージェントたちが当てても、投票で逃げ切れば勝ち',
      '全員負け: 制限時間内にお題が当たらなかった場合',
    ],
    bgColor: 'bg-green-500',
    textColor: 'text-white',
  },
  {
    title: '質問タイムのコツ',
    content: [
      'ハンドラーは YES / NO / どちらともいえない / 部分的にそう で回答します。',
      'ラットはお題を知っているふりをして、エージェントを誘導しましょう。',
      'エージェントは質問の仕方で誰がラットか推理しましょう。',
    ],
    bgColor: 'bg-purple-600',
    textColor: 'text-white',
  },
  {
    title: 'ディスカッションのコツ',
    content: [
      'ハンドラー: 筋が良い質問をしていた人を探そう。答えに誘導していたラットがそこにいます。',
      'ラット: 自分ではない人をラットとしてみんなが投票するように誘導しよう。',
      'モール: ラットを見抜いて当てられないように守ろう。',
      'エージェント: 怪しい発言や行動をしていた人を思い出して、ラットを当てよう。',
    ],
    bgColor: 'bg-orange-500',
    textColor: 'text-white',
  },
  {
    title: '投票について',
    content: [
      '全員が1人ずつ投票します。自分以外の誰かに投票してください。',
      '最多票の人がラットだった場合、エージェント＆ハンドラーの勝ち！',
      '同数票の場合は再投票。それでも決まらなければハンドラーが最終決定します。',
    ],
    bgColor: 'bg-hero-red',
    textColor: 'text-white',
  },
];

export function Tutorial({ onClose }: TutorialProps) {
  const [currentPage, setCurrentPage] = useState(0);

  const page = tutorialPages[currentPage];
  const isLastPage = currentPage === tutorialPages.length - 1;
  const isFirstPage = currentPage === 0;

  const handleNext = () => {
    if (isLastPage) {
      onClose();
    } else {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (!isFirstPage) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  return (
    <div className={`min-h-screen flex flex-col p-4 ${page.bgColor}`}>
      {/* ヘッダー */}
      <div className="flex justify-between items-center mb-6">
        <button
          onClick={onClose}
          className="text-2xl font-heading font-black opacity-70 hover:opacity-100"
        >
          ✕
        </button>
        <span className={`font-body ${page.textColor || 'text-comic-black'}`}>
          {currentPage + 1} / {tutorialPages.length}
        </span>
      </div>

      {/* コンテンツ */}
      <div className="flex-1 flex flex-col items-center justify-center">
        <h1
          className={`text-4xl md:text-5xl font-heading font-black mb-8 text-center ${page.textColor || 'text-comic-black'}`}
          style={{ textShadow: '3px 3px 0px rgba(0,0,0,0.2)' }}
        >
          {page.title}
        </h1>

        <div className="w-full max-w-lg bg-white rounded-xl p-6 border-4 border-comic-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <ul className="space-y-4">
            {page.content.map((item, index) => (
              <li
                key={index}
                className="text-lg font-body text-comic-black leading-relaxed"
              >
                {typeof item === 'string' ? (
                  item
                ) : (
                  <>
                    <span className="font-heading font-bold">{item.role}</span>
                    {': '}
                    {item.desc}
                  </>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ナビゲーション */}
      <div className="flex gap-4 mt-8">
        {!isFirstPage && (
          <Button variant="outline" size="lg" onClick={handlePrev} fullWidth>
            戻る
          </Button>
        )}
        <Button
          variant="primary"
          size="xl"
          onClick={handleNext}
          fullWidth
        >
          {isLastPage ? 'ゲームを始める' : '次へ'}
        </Button>
      </div>
    </div>
  );
}

export default Tutorial;
