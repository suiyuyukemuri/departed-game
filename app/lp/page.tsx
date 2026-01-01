'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function LandingPage() {
  const [copied, setCopied] = useState(false);

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.origin);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // フォールバック: 古いブラウザ対応
      const textArea = document.createElement('textarea');
      textArea.value = window.location.origin;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-halftone-white">
      {/* ヒーローセクション */}
      <section className="relative min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-b from-purple-900 via-purple-800 to-purple-900">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="/images/departed_background.png"
            alt=""
            fill
            className="object-cover"
          />
        </div>
        <div className="relative z-10 text-center">
          <Image
            src="/images/departed_key_visual.png"
            alt="ディパーティッド"
            width={500}
            height={250}
            className="mb-8 mx-auto"
            priority
          />
          <p className="text-xl md:text-2xl text-white font-body mb-8 max-w-lg mx-auto">
            誰が味方で、誰が敵か。<br />
            嘘と真実が交錯するパーティゲーム
          </p>
          <Link
            href="/"
            className="inline-block bg-comic-yellow text-comic-black font-heading font-black text-2xl md:text-3xl px-10 py-5 rounded-lg border-4 border-comic-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:bg-yellow-400 transition-all duration-100 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
          >
            ゲームを始める
          </Link>
        </div>
        {/* スクロールダウン */}
        <div className="absolute bottom-8 animate-bounce">
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* ゲーム紹介セクション */}
      <section className="py-16 bg-halftone-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-heading font-black text-comic-black text-center mb-12 px-4">
            ディパーティッドとは？
          </h2>
          {/* モバイル: 横スクロールカルーセル / デスクトップ: グリッド */}
          <div className="md:hidden overflow-x-auto scrollbar-hide px-4">
            <div className="flex gap-4 pb-4" style={{ width: 'max-content' }}>
              {/* ポイント1 */}
              <div className="bg-white rounded-xl p-6 border-4 border-comic-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] w-[280px] flex-shrink-0">
                <div className="text-5xl mb-4 text-center">🎭</div>
                <h3 className="text-xl font-heading font-black text-comic-black mb-2 text-center">
                  正体隠匿ゲーム
                </h3>
                <p className="text-gray-600 font-body text-center">
                  誰がラット（スパイ）か見抜け！嘘をつくスリルと見破る快感
                </p>
              </div>
              {/* ポイント2 */}
              <div className="bg-white rounded-xl p-6 border-4 border-comic-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] w-[280px] flex-shrink-0">
                <div className="text-5xl mb-4 text-center">❓</div>
                <h3 className="text-xl font-heading font-black text-comic-black mb-2 text-center">
                  質問で推理
                </h3>
                <p className="text-gray-600 font-body text-center">
                  Yes/Noで答える質問タイム。お題を当てながらラットを見つけろ
                </p>
              </div>
              {/* ポイント3 */}
              <div className="bg-white rounded-xl p-6 border-4 border-comic-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] w-[280px] flex-shrink-0">
                <div className="text-5xl mb-4 text-center">👥</div>
                <h3 className="text-xl font-heading font-black text-comic-black mb-2 text-center">
                  4〜8人でプレイ
                </h3>
                <p className="text-gray-600 font-body text-center">
                  友達や家族と盛り上がる！6人以上でモール役が登場
                </p>
              </div>
            </div>
          </div>
          {/* デスクトップ: グリッド */}
          <div className="hidden md:grid md:grid-cols-3 gap-8 px-4">
            {/* ポイント1 */}
            <div className="bg-white rounded-xl p-6 border-4 border-comic-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <div className="text-5xl mb-4 text-center">🎭</div>
              <h3 className="text-xl font-heading font-black text-comic-black mb-2 text-center">
                正体隠匿ゲーム
              </h3>
              <p className="text-gray-600 font-body text-center">
                誰がラット（スパイ）か見抜け！嘘をつくスリルと見破る快感
              </p>
            </div>
            {/* ポイント2 */}
            <div className="bg-white rounded-xl p-6 border-4 border-comic-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <div className="text-5xl mb-4 text-center">❓</div>
              <h3 className="text-xl font-heading font-black text-comic-black mb-2 text-center">
                質問で推理
              </h3>
              <p className="text-gray-600 font-body text-center">
                Yes/Noで答える質問タイム。お題を当てながらラットを見つけろ
              </p>
            </div>
            {/* ポイント3 */}
            <div className="bg-white rounded-xl p-6 border-4 border-comic-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <div className="text-5xl mb-4 text-center">👥</div>
              <h3 className="text-xl font-heading font-black text-comic-black mb-2 text-center">
                4〜8人でプレイ
              </h3>
              <p className="text-gray-600 font-body text-center">
                友達や家族と盛り上がる！6人以上でモール役が登場
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 役職紹介セクション */}
      <section className="py-16 bg-comic-black">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-heading font-black text-white text-center mb-12 px-4">
            役職紹介
          </h2>
          {/* モバイル: 横スクロールカルーセル */}
          <div className="md:hidden overflow-x-auto scrollbar-hide px-4">
            <div className="flex gap-4 pb-4" style={{ width: 'max-content' }}>
              {/* ハンドラー */}
              <div className="bg-justice-blue rounded-xl p-6 border-4 border-white shadow-[4px_4px_0px_0px_rgba(255,255,255,0.5)] w-[200px] flex-shrink-0">
                <Image
                  src="/images/departed_handler.png"
                  alt="ハンドラー"
                  width={120}
                  height={120}
                  className="mx-auto mb-4 rounded-lg"
                />
                <h3 className="text-xl font-heading font-black text-white mb-2 text-center">
                  ハンドラー
                </h3>
                <p className="text-white/80 font-body text-xs text-center">
                  お題を知る司会者。質問に答えて皆を導く
                </p>
              </div>
              {/* エージェント */}
              <div className="bg-green-500 rounded-xl p-6 border-4 border-white shadow-[4px_4px_0px_0px_rgba(255,255,255,0.5)] w-[200px] flex-shrink-0">
                <Image
                  src="/images/departed_agent.png"
                  alt="エージェント"
                  width={120}
                  height={120}
                  className="mx-auto mb-4 rounded-lg"
                />
                <h3 className="text-xl font-heading font-black text-white mb-2 text-center">
                  エージェント
                </h3>
                <p className="text-white/80 font-body text-xs text-center">
                  質問でお題を当て、ラットを見つけ出せ
                </p>
              </div>
              {/* ラット */}
              <div className="bg-hero-red rounded-xl p-6 border-4 border-white shadow-[4px_4px_0px_0px_rgba(255,255,255,0.5)] w-[200px] flex-shrink-0">
                <Image
                  src="/images/departed_rat.png"
                  alt="ラット"
                  width={120}
                  height={120}
                  className="mx-auto mb-4 rounded-lg"
                />
                <h3 className="text-xl font-heading font-black text-white mb-2 text-center">
                  ラット
                </h3>
                <p className="text-white/80 font-body text-xs text-center">
                  お題を知るスパイ。正体を隠して逃げ切れ
                </p>
              </div>
              {/* モール */}
              <div className="bg-purple-600 rounded-xl p-6 border-4 border-white shadow-[4px_4px_0px_0px_rgba(255,255,255,0.5)] w-[200px] flex-shrink-0">
                <Image
                  src="/images/departed_mole.png"
                  alt="モール"
                  width={120}
                  height={120}
                  className="mx-auto mb-4 rounded-lg"
                />
                <h3 className="text-xl font-heading font-black text-white mb-2 text-center">
                  モール
                </h3>
                <p className="text-white/80 font-body text-xs text-center">
                  ラットの味方。6人以上で登場
                </p>
              </div>
            </div>
          </div>
          {/* デスクトップ: グリッド */}
          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 px-4">
            {/* ハンドラー */}
            <div className="bg-justice-blue rounded-xl p-6 border-4 border-white shadow-[4px_4px_0px_0px_rgba(255,255,255,0.5)]">
              <Image
                src="/images/departed_handler.png"
                alt="ハンドラー"
                width={150}
                height={150}
                className="mx-auto mb-4 rounded-lg"
              />
              <h3 className="text-2xl font-heading font-black text-white mb-2 text-center">
                ハンドラー
              </h3>
              <p className="text-white/80 font-body text-sm text-center">
                お題を知る司会者。質問に答えて皆を導く
              </p>
            </div>
            {/* エージェント */}
            <div className="bg-green-500 rounded-xl p-6 border-4 border-white shadow-[4px_4px_0px_0px_rgba(255,255,255,0.5)]">
              <Image
                src="/images/departed_agent.png"
                alt="エージェント"
                width={150}
                height={150}
                className="mx-auto mb-4 rounded-lg"
              />
              <h3 className="text-2xl font-heading font-black text-white mb-2 text-center">
                エージェント
              </h3>
              <p className="text-white/80 font-body text-sm text-center">
                質問でお題を当て、ラットを見つけ出せ
              </p>
            </div>
            {/* ラット */}
            <div className="bg-hero-red rounded-xl p-6 border-4 border-white shadow-[4px_4px_0px_0px_rgba(255,255,255,0.5)]">
              <Image
                src="/images/departed_rat.png"
                alt="ラット"
                width={150}
                height={150}
                className="mx-auto mb-4 rounded-lg"
              />
              <h3 className="text-2xl font-heading font-black text-white mb-2 text-center">
                ラット
              </h3>
              <p className="text-white/80 font-body text-sm text-center">
                お題を知るスパイ。正体を隠して逃げ切れ
              </p>
            </div>
            {/* モール */}
            <div className="bg-purple-600 rounded-xl p-6 border-4 border-white shadow-[4px_4px_0px_0px_rgba(255,255,255,0.5)]">
              <Image
                src="/images/departed_mole.png"
                alt="モール"
                width={150}
                height={150}
                className="mx-auto mb-4 rounded-lg"
              />
              <h3 className="text-2xl font-heading font-black text-white mb-2 text-center">
                モール
              </h3>
              <p className="text-white/80 font-body text-sm text-center">
                ラットの味方。6人以上で登場
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ゲームの流れセクション */}
      <section className="py-16 px-4 bg-comic-yellow">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-heading font-black text-comic-black text-center mb-12">
            ゲームの流れ
          </h2>
          <div className="space-y-6">
            {/* ステップ1 */}
            <div className="bg-white rounded-xl p-6 border-4 border-comic-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center gap-6">
              <div className="bg-justice-blue text-white font-heading font-black text-3xl w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0 border-4 border-comic-black">
                1
              </div>
              <div>
                <h3 className="text-xl font-heading font-black text-comic-black mb-1">
                  役職確認
                </h3>
                <p className="text-gray-600 font-body">
                  各プレイヤーが自分の役職を秘密裏に確認
                </p>
              </div>
            </div>
            {/* ステップ2 */}
            <div className="bg-white rounded-xl p-6 border-4 border-comic-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center gap-6">
              <div className="bg-justice-blue text-white font-heading font-black text-3xl w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0 border-4 border-comic-black">
                2
              </div>
              <div>
                <h3 className="text-xl font-heading font-black text-comic-black mb-1">
                  お題確認
                </h3>
                <p className="text-gray-600 font-body">
                  ハンドラーとラットがお題を確認（エージェントは知らない）
                </p>
              </div>
            </div>
            {/* ステップ3 */}
            <div className="bg-white rounded-xl p-6 border-4 border-comic-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center gap-6">
              <div className="bg-justice-blue text-white font-heading font-black text-3xl w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0 border-4 border-comic-black">
                3
              </div>
              <div>
                <h3 className="text-xl font-heading font-black text-comic-black mb-1">
                  質問タイム
                </h3>
                <p className="text-gray-600 font-body">
                  ハンドラーへ質問！回答はYes/No/どちらとも/部分的に
                </p>
              </div>
            </div>
            {/* ステップ4 */}
            <div className="bg-white rounded-xl p-6 border-4 border-comic-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center gap-6">
              <div className="bg-justice-blue text-white font-heading font-black text-3xl w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0 border-4 border-comic-black">
                4
              </div>
              <div>
                <h3 className="text-xl font-heading font-black text-comic-black mb-1">
                  ディスカッション
                </h3>
                <p className="text-gray-600 font-body">
                  誰がラットか議論。言動を思い出して推理しよう
                </p>
              </div>
            </div>
            {/* ステップ5 */}
            <div className="bg-white rounded-xl p-6 border-4 border-comic-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center gap-6">
              <div className="bg-hero-red text-white font-heading font-black text-3xl w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0 border-4 border-comic-black">
                5
              </div>
              <div>
                <h3 className="text-xl font-heading font-black text-comic-black mb-1">
                  投票 & 結果発表
                </h3>
                <p className="text-gray-600 font-body">
                  ラットを見つけ出せばエージェント側の勝利！逃げ切ればラット側の勝利！
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTAセクション */}
      <section className="py-16 px-4 bg-halftone-white">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-black text-comic-black mb-8">
            さあ、始めよう！
          </h2>
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-block w-full max-w-md bg-comic-yellow text-comic-black font-heading font-black text-2xl md:text-3xl px-10 py-5 rounded-lg border-4 border-comic-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:bg-yellow-400 transition-all duration-100 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
            >
              ゲームを始める
            </Link>
            <div>
              <button
                onClick={handleCopyUrl}
                className="inline-flex items-center justify-center gap-2 w-full max-w-md bg-white text-comic-black font-heading font-bold text-lg px-8 py-4 rounded-lg border-4 border-comic-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:bg-gray-100 transition-all duration-100 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
              >
                {copied ? (
                  <>
                    <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    コピーしました！
                  </>
                ) : (
                  <>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                    </svg>
                    URLをコピーして友達に共有
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* フッター */}
      <footer className="py-8 px-4 bg-comic-black">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-white/60 font-body text-sm">
            ディパーティッド - A Party Game of Deception & Truth
          </p>
        </div>
      </footer>
    </div>
  );
}
