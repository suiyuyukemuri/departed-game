# ディパーティッド - 仕様書

## 1. 概要

### 1.1 ドキュメント情報
- **プロジェクト名**: ディパーティッド
- **バージョン**: 1.0.0
- **作成日**: 2025年1月1日
- **最終更新日**: 2025年1月1日
- **関連ドキュメント**: epic_spyman.md

### 1.2 目的
このドキュメントは、ディパーティッドWebアプリケーションの詳細な技術仕様と実装要件を定義します。

---

## 2. システム概要

### 2.1 アーキテクチャ
- **タイプ**: シングルページアプリケーション（SPA）
- **デプロイ**: 静的ホスティング（Vercel）
- **通信**: クライアントサイドのみ（サーバーサイド不要）

### 2.2 技術スタック
- **フロントエンド**: Next.js 14+ (React 18+)
- **言語**: TypeScript
- **スタイリング**: Tailwind CSS
- **状態管理**: Zustand
- **PWA**: Service Worker（オフライン対応）

---

## 3. 機能仕様

### 3.1 ゲームフロー

#### 3.1.1 ゲーム開始前
1. ホーム画面表示
2. プレイヤー人数設定（4〜8人）
3. お題カテゴリ選択（オプション）
4. ゲーム開始ボタンクリック

#### 3.1.2 フェーズ0: プレイヤー名登録
- **入力**: プレイヤー人数
- **処理**: 
  - プレイヤー人数分の名前を登録
  - プレイヤー名をローカルストレージに保存
- **出力**: プレイヤー名登録画面表示
- **操作**: 
  - 各プレイヤーの名前を入力（例：プレイヤー1、プレイヤー2...）
  - 「次へ」ボタンで役職配布フェーズに進む

#### 3.1.3 フェーズ1: 役職配布
- **入力**: プレイヤー人数
- **処理**: 
  - ランダムに役職を配布
    - ハンドラー1名
    - ラット1名
    - 6人以上の場合：モール1名（追加）
      - モールはラットが誰かを知っている
      - ラットはモールが誰かは知らない
    - エージェント（エージェント）数名
  - 役職をローカルストレージに保存
  - 役職確認順番もランダムに決定
- **出力**: 役職配布画面表示
  - モールの場合：「あなたはモールです。ラットはプレイヤーXです」と表示
- **操作**: 「次のプレイヤー」ボタンで順番に確認（ランダム順）

#### 3.1.4 フェーズ2: お題確認
- **入力**: なし
- **処理**: 
  - 使用済みお題を除外したお題カードからランダムに1枚選択
  - 使用可能なお題がなくなった場合、エラーメッセージを表示
  - 選択したお題を使用済みリストに追加（セッション単位、ブラウザタブを閉じたらリセット）
  - お題をローカルストレージに保存（セッション単位）
  - モールはお題を知らないため、このフェーズでは確認しない
- **出力**: お題確認画面表示（ハンドラー→ラットの順）
- **操作**: 「確認しました」ボタンで次へ

#### 3.1.5 フェーズ3: 質問・解答フェーズ（統合）
- **入力**: 
  - プレイヤーからの口頭質問（ハンドラーを除く全員が質問可能：ラット、モール、エージェント）
    - 通常の質問：「これはxxxですか？」など
    - 解答形式の質問：「答えはxxxですか？」も可能
  - ハンドラーの回答（口頭で回答、誰でも画面でボタンを押して入力可能）
    - YES/NO/どちらともいえない/部分的にそう
    - 「答えはxxxですか？」という質問の場合、YES/NOで回答
  - タイマー開始（ハンドラーが「開始」ボタンを押す）
- **処理**: 
  - ハンドラーが「開始」ボタンを押すと3分タイマー開始
  - ハンドラーの回答のみ履歴に記録（質問内容は記録しない）
  - 解答形式の質問（「答えはxxxですか？」）の場合、ハンドラーがYESと答えた後、操作者が「正解」ボタンを押す必要がある
- **出力**: 
  - ハンドラーの回答履歴表示（質問内容は表示しない）
  - タイマー表示
  - ハンドラー用回答ボタン（YES/NO/どちらともいえない/部分的にそう、誰でも操作可能）
  - 「タイマー開始」ボタン（ハンドラーが押す）
  - 「正解」ボタン（解答形式の質問でハンドラーがYESと答えた場合に使用）
  - 正解判定結果（正解ボタンを押した場合、大きく表示）
- **終了条件**: 
  - 正解が当たった場合：ディスカッションフェーズに進む
  - 3分経過しても正解が当たらなかった場合：全員負け（ゲーム終了）

#### 3.1.6 フェーズ4: ディスカッション
- **入力**: なし（口頭での議論）
- **処理**: 
  - 2〜3分タイマー開始（オプション）
  - ハンドラーの回答履歴を表示
- **出力**: 
  - ハンドラーの回答履歴表示
  - タイマー表示（オプション）
  - 「ディスカッション終了」ボタン（全員が押せる、誰か一人が押せば終了）
- **終了条件**: 
  - プレイヤーが「ディスカッション終了」ボタンを押す（誰か一人が押せば終了）
  - またはタイマー終了（タイマーを使用する場合）

#### 3.1.7 フェーズ5: 投票
- **入力**: プレイヤーからの投票（各プレイヤーが画面を操作して入力、携帯を回してもらう）
  - ハンドラーも投票に参加
- **処理**: 
  - 各プレイヤーが順番に画面を操作して投票（携帯を回してもらう）
  - 投票を集計（ハンドラーも含む全員が投票）
  - 票が割れた場合（同数票）：
    - 再投票を1回実施
    - 再投票でも決まらない場合、ハンドラーが画面で決定（携帯をハンドラーに渡す）
  - 勝敗判定：
    - ラットが投票された場合：エージェント＆ハンドラーの勝ち
    - ラット以外（モール含む）が投票された場合：ラット＆モール（6人以上の場合）の勝ち
    - モールがラットとして投票されても、ラットが間違えられればモールも勝ち
- **出力**: 
  - 投票入力画面（各プレイヤーが順番に操作）
  - 投票結果表示
  - 勝敗結果表示
  - ハンドラー決定画面（再投票でも決まらない場合、ハンドラーが画面でプレイヤーを選択）

---

## 4. UI/UX仕様

### 4.1 デザインガイドライン

#### 4.1.1 デザインコンセプト
**「真剣な遊び心（Serious Fun）」**

メインビジュアルの持つ「アメコミ」「ポップ」「熱気」を継承し、飲み会やパーティーで場がワッと盛り上がるような楽しい雰囲気を演出します。ただし、推理ゲームとしての思考を妨げないよう、プレイ画面のベースはクリーンに保ち、ここぞというアクションでコミック表現を爆発させます。

#### 4.1.2 カラーパレット

ビジュアルから抽出した原色を大胆に使います。色は「はっきり、くっきり」が原則です。

| 役割 | 色名 | カラーコード | 使用用途 |
|------|------|-------------|---------|
| Primary (主色) | コミックイエロー | #FFD700 (または #FFEB3B) | 最も目立たせたい要素。メインのアクションボタン（「回答する」「投票」）、タイトルの強調文字。黒い縁取りとセットで使うと効果的。 |
| Secondary (副色1) | ヒーローレッド | #FF0000 (または #E53935) | 否定的なアクション（「NO」「キャンセル」）、警告、タイマーの残り時間わずか、ラット側の演出。 |
| Secondary (副色2) | ジャスティスブルー | #0000FF (または #1E88E5) | 肯定的なアクション（「YES」「OK」）、ハンドラー側の演出、画面のアクセント背景。 |
| Accent | コミックブラック | #000000 | 全ての文字、ボタンや枠の太い縁取り、シルエット、影。全体を引き締める最も重要な色。 |
| Base (背景色) | ハーフトーンホワイト | #FFFFFF (または #F5F5F5) | 画面全体の背景。真っ白でも良いが、薄いグレーのアメコミ風ドットパターン（網点）を敷くと雰囲気が増す。 |

**UIへの適用イメージ**
- **ボタン**: 黄色の背景に黒い太文字＋黒い太縁取り。押すと少しへこむようなアニメーション。
- **YES/NO回答**: 青い「YES」ボタンと、赤い「NO」ボタンを並べる。コミックの吹き出しのような形にするのも良い。

#### 4.1.3 タイポグラフィ

日本語環境において、アメコミの力強さと手書き感を表現するためのフォント定義です。「見出し」と「本文」で明確に使い分けます。

**A. 見出し・強調用フォント**

- **利用シーン**: ゲームタイトル、フェーズ表示（「質問タイム！」「投票」）、ボタンの文字、役職名など。
- **求められる要素**: 極太、インパクト、少しの遊び心（手書き感や崩し）。
- **推奨フォントの方向性**: デザイン系の極太ゴシック体。ラノベのタイトルロゴに使われるような、勢いのあるデザインが最適です。

**具体的なフォント候補（例）**:
- **ラノベPOP V2**（フリーフォント）: 楽しげでポップな印象が完璧に合致します。
- **けいふぉんと！**（フリーフォント）: 少し崩した感じがコミックの擬音のようで相性が良いです。
- **Noto Sans JP Black**（Google Fonts）: これに「太い黒フチ」と「ドロップシャドウ」をCSSでかけるだけでも十分雰囲気が出ます。（実装が楽な案）

**B. 本文・説明用フォント**

- **利用シーン**: ルール説明、質問履歴のリスト、システムメッセージなど、プレイヤーが読む情報。
- **求められる要素**: 可読性、視認性。長文でも疲れないこと。
- **推奨フォントの方向性**: 標準的な、癖のないゴシック体。

**具体的なフォント指定（CSS例）**:
```css
font-family: "Noto Sans JP", "Hiragino Kaku Gothic ProN", "ヒラギノ角ゴ ProN W3", "Yu Gothic", "遊ゴシック", sans-serif;
```

ウェイト（太さ）はRegularまたはBoldを使い分けます。色は基本的に黒（#000000）です。

### 4.2 画面構成

#### 4.2.1 ホーム画面
- **レイアウト**: 中央配置、シンプルなデザイン
- **要素**:
  - タイトル「ディパーティッド」
  - プレイヤー人数選択（4〜8人、スライダーまたはボタン）
  - お題カテゴリ選択（ドロップダウン、オプション）
  - 「ゲーム開始」ボタン（大きく表示）
  - 「チュートリアル」ボタン

#### 4.2.2 フェーズ0: プレイヤー名登録画面
- **レイアウト**: 中央配置、リスト形式
- **要素**:
  - プレイヤー人数分の入力欄（例：プレイヤー1、プレイヤー2...）
  - 各入力欄にプレイヤー名を入力
  - 「次へ」ボタン（大きく表示）
- **デザイン**: 
  - 入力欄: 大きく、見やすい
  - ボタン: 大きく表示

#### 4.2.3 フェーズ1: 役職配布画面
- **レイアウト**: 中央に大きな文字で役職表示
- **要素**:
  - 役職名（例：「あなたはハンドラーです」）
  - モールの場合：「あなたはモールです。ラットはプレイヤーXです」と表示
  - 「次のプレイヤー」ボタン（最後のプレイヤーは「ゲーム開始」）
- **デザイン**: 
  - 文字サイズ: 48px以上
  - 背景色: 役職に応じて変更（オプション）
  - モール情報も大きく表示

#### 4.2.4 フェーズ2: お題確認画面
- **レイアウト**: 中央に大きな文字でお題表示
- **要素**:
  - お題テキスト（大きな文字）
  - 「確認しました」ボタン
- **デザイン**: 
  - 文字サイズ: 48px以上
  - 背景色: シンプル

#### 4.2.5 フェーズ3: 質問・解答フェーズ画面（統合）
- **レイアウト**: 上下分割
- **上部**:
  - タイマー表示（大きく、残り時間）
  - 「タイマー開始」ボタン（ハンドラーが押す、大きく表示）
  - ハンドラー用回答ボタン（YES/NO/どちらともいえない/部分的にそう、大きく表示）
    - 誰でも操作可能（ハンドラーは口頭で回答、誰かがボタンを押して入力）
    - 「答えはxxxですか？」という質問の場合、ハンドラーがYES/NOで回答
  - 「正解」ボタン（解答形式の質問でハンドラーがYESと答えた場合に使用、大きく表示）
  - 正解判定結果（正解ボタンを押した場合、大きく緑色で表示）
- **下部**:
  - ハンドラーの回答履歴リスト（スクロール可能）
  - 質問内容は表示しない（回答のみ表示）
- **デザイン**: 
  - タイマー: 72px以上
  - ボタン: タッチしやすいサイズ（最小48px×48px）
  - 正解時: 緑色、大きく表示（画面全体に表示）
  - タイマー終了時: 全員負けのメッセージを大きく表示

#### 4.2.6 フェーズ4: ディスカッション画面
- **レイアウト**: 中央配置
- **要素**:
  - タイマー表示（大きく、オプション）
  - ハンドラーの回答履歴（スクロール可能）
  - 「ディスカッション終了」ボタン（全員が押せる、誰か一人が押せば終了）
- **デザイン**: 
  - タイマー: 72px以上（使用する場合）
  - 履歴: 見やすいリスト形式
  - 終了ボタン: 大きく表示

#### 4.2.7 フェーズ5: 投票画面
- **レイアウト**: 上下分割
- **上部**:
  - プレイヤー一覧（ボタン形式）
  - 投票入力画面（各プレイヤーが順番に操作、携帯を回してもらう）
  - ハンドラーも投票に参加
- **下部**:
  - 投票結果表示（グラフまたはリスト）
  - 同数票の場合：「再投票」ボタン表示
  - 再投票でも決まらない場合：ハンドラー決定画面表示
    - ハンドラーが画面でプレイヤーを選択（携帯をハンドラーに渡す）
  - 勝敗結果表示（大きく）
- **デザイン**: 
  - 投票結果: 視覚的に分かりやすく
  - 勝敗結果: 大きく、色分け
  - ハンドラー決定画面: 大きく表示、プレイヤー選択UI

#### 4.2.8 フェーズ6: 発表画面
- **レイアウト**: 中央配置
- **要素**:
  - 投票結果表示（大きく表示）
  - 勝敗結果表示（大きく表示、色分け）
  - 全プレイヤーの役職一覧（プレイヤー名と役職の対応表）
  - 「ゲーム終了」ボタン（ホーム画面に戻る）
  - 「もう一度プレイ」ボタン（新しいゲームを開始）
- **デザイン**: 
  - 投票結果: 大きく、視覚的に分かりやすく
  - 勝敗結果: 大きく、色分け
  - 役職一覧: 見やすい表形式
  - ボタン: 大きく表示

---

## 5. データ構造

### 5.1 ゲーム状態
```typescript
interface GameState {
  phase: 'setup' | 'playerNames' | 'role' | 'theme' | 'question' | 'discussion' | 'vote' | 'announcement' | 'result';
  playerCount: number;
  playerNames: string[]; // プレイヤー名のリスト
  roles: Role[];
  moleInfo?: { // 6人以上の場合のみ
    molePlayerNumber: number;
    ratPlayerNumber: number; // モールが知っているラットの番号
  };
  theme: string | null;
  usedThemes: string[]; // 使用済みお題リスト
  handlerAnswers: HandlerAnswer[]; // ハンドラーの回答履歴
  votes: Vote[];
  timer: number | null;
  winner: 'agents' | 'rat' | 'all' | null;
  isReVote: boolean; // 再投票フラグ
}

interface Role {
  playerNumber: number;
  role: 'handler' | 'rat' | 'mole' | 'agent';
  // moleは6人以上の場合のみ
  // - お題は知らない（エージェントと同じ）
  // - ラットが誰かを知っている（ラットはモールが誰かは知らない）
  // - ハンドラーに質問できる
  // - 勝利条件はラットと同じ（お題が当たってラットを間違えたら勝ち）
  // - 正体を隠す必要がある
  // - 投票でモールがラットとして投票されても、ラットが間違えられればモールも勝ち
}

interface HandlerAnswer {
  id: string;
  answer: 'yes' | 'no' | 'unknown' | 'partial'; // unknown=どちらともいえない, partial=部分的にそう
  isCorrectAnswer: boolean | null; // 解答形式の質問（「答えはxxxですか？」）の場合の正解判定
  timestamp: number;
}

interface Vote {
  playerNumber: number;
  targetPlayerNumber: number;
}
```

### 5.2 お題カードデータ
```typescript
interface ThemeCard {
  id: string;
  category: string;
  theme: string;
  difficulty: 'easy' | 'medium' | 'hard' | 'expert' | 'departed';
}
```

### 5.3 お題カードライブラリ（初期データ）

#### 5.3.1 初級：身近なもの・食べ物（easy）
```typescript
const easyThemes: ThemeCard[] = [
  { id: 'easy_001', category: '食べ物・身近なもの', theme: 'りんご', difficulty: 'easy' },
  { id: 'easy_002', category: '食べ物・身近なもの', theme: 'ラーメン', difficulty: 'easy' },
  { id: 'easy_003', category: '食べ物・身近なもの', theme: 'カレーライス', difficulty: 'easy' },
  { id: 'easy_004', category: '食べ物・身近なもの', theme: 'おにぎり', difficulty: 'easy' },
  { id: 'easy_005', category: '食べ物・身近なもの', theme: 'チョコレート', difficulty: 'easy' },
  { id: 'easy_006', category: '食べ物・身近なもの', theme: 'コーヒー', difficulty: 'easy' },
  { id: 'easy_007', category: '食べ物・身近なもの', theme: '傘', difficulty: 'easy' },
  { id: 'easy_008', category: '食べ物・身近なもの', theme: 'メガネ', difficulty: 'easy' },
  { id: 'easy_009', category: '食べ物・身近なもの', theme: '腕時計', difficulty: 'easy' },
  { id: 'easy_010', category: '食べ物・身近なもの', theme: 'スマートフォン', difficulty: 'easy' },
  { id: 'easy_011', category: '食べ物・身近なもの', theme: '鉛筆（シャーペン）', difficulty: 'easy' },
  { id: 'easy_012', category: '食べ物・身近なもの', theme: 'ハサミ', difficulty: 'easy' },
  { id: 'easy_013', category: '食べ物・身近なもの', theme: '枕', difficulty: 'easy' },
  { id: 'easy_014', category: '食べ物・身近なもの', theme: '靴下', difficulty: 'easy' },
  { id: 'easy_015', category: '食べ物・身近なもの', theme: '歯ブラシ', difficulty: 'easy' },
  { id: 'easy_016', category: '食べ物・身近なもの', theme: '自転車', difficulty: 'easy' },
  { id: 'easy_017', category: '食べ物・身近なもの', theme: '扇風機', difficulty: 'easy' },
  { id: 'easy_018', category: '食べ物・身近なもの', theme: '電子レンジ', difficulty: 'easy' },
  { id: 'easy_019', category: '食べ物・身近なもの', theme: '冷蔵庫', difficulty: 'easy' },
  { id: 'easy_020', category: '食べ物・身近なもの', theme: 'テレビ', difficulty: 'easy' },
];
```

#### 5.3.2 中級：場所・生き物・職業（medium）
```typescript
const mediumThemes: ThemeCard[] = [
  { id: 'medium_001', category: '場所・生き物・職業', theme: 'コンビニ', difficulty: 'medium' },
  { id: 'medium_002', category: '場所・生き物・職業', theme: '映画館', difficulty: 'medium' },
  { id: 'medium_003', category: '場所・生き物・職業', theme: '遊園地', difficulty: 'medium' },
  { id: 'medium_004', category: '場所・生き物・職業', theme: '動物園', difficulty: 'medium' },
  { id: 'medium_005', category: '場所・生き物・職業', theme: '図書館', difficulty: 'medium' },
  { id: 'medium_006', category: '場所・生き物・職業', theme: '温泉', difficulty: 'medium' },
  { id: 'medium_007', category: '場所・生き物・職業', theme: '宇宙ステーション', difficulty: 'medium' },
  { id: 'medium_008', category: '場所・生き物・職業', theme: '無人島', difficulty: 'medium' },
  { id: 'medium_009', category: '場所・生き物・職業', theme: 'ライオン', difficulty: 'medium' },
  { id: 'medium_010', category: '場所・生き物・職業', theme: 'ペンギン', difficulty: 'medium' },
  { id: 'medium_011', category: '場所・生き物・職業', theme: 'カマキリ', difficulty: 'medium' },
  { id: 'medium_012', category: '場所・生き物・職業', theme: 'クラゲ', difficulty: 'medium' },
  { id: 'medium_013', category: '場所・生き物・職業', theme: '恐竜', difficulty: 'medium' },
  { id: 'medium_014', category: '場所・生き物・職業', theme: '警察官', difficulty: 'medium' },
  { id: 'medium_015', category: '場所・生き物・職業', theme: '医者', difficulty: 'medium' },
  { id: 'medium_016', category: '場所・生き物・職業', theme: 'ユーチューバー', difficulty: 'medium' },
  { id: 'medium_017', category: '場所・生き物・職業', theme: '忍者', difficulty: 'medium' },
  { id: 'medium_018', category: '場所・生き物・職業', theme: '宇宙人', difficulty: 'medium' },
  { id: 'medium_019', category: '場所・生き物・職業', theme: '幽霊', difficulty: 'medium' },
  { id: 'medium_020', category: '場所・生き物・職業', theme: '鏡', difficulty: 'medium' },
];
```

#### 5.3.3 上級：概念・道具・その他（hard）
```typescript
const hardThemes: ThemeCard[] = [
  { id: 'hard_001', category: '概念・道具・その他', theme: 'お金', difficulty: 'hard' },
  { id: 'hard_002', category: '概念・道具・その他', theme: '夢', difficulty: 'hard' },
  { id: 'hard_003', category: '概念・道具・その他', theme: '時間', difficulty: 'hard' },
  { id: 'hard_004', category: '概念・道具・その他', theme: '音楽', difficulty: 'hard' },
  { id: 'hard_005', category: '概念・道具・その他', theme: '法律', difficulty: 'hard' },
  { id: 'hard_006', category: '概念・道具・その他', theme: '秘密', difficulty: 'hard' },
  { id: 'hard_007', category: '概念・道具・その他', theme: '嘘', difficulty: 'hard' },
  { id: 'hard_008', category: '概念・道具・その他', theme: '卒業式', difficulty: 'hard' },
  { id: 'hard_009', category: '概念・道具・その他', theme: '誕生日', difficulty: 'hard' },
  { id: 'hard_010', category: '概念・道具・その他', theme: 'オリンピック', difficulty: 'hard' },
  { id: 'hard_011', category: '概念・道具・その他', theme: '信号機', difficulty: 'hard' },
  { id: 'hard_012', category: '概念・道具・その他', theme: '自動販売機', difficulty: 'hard' },
  { id: 'hard_013', category: '概念・道具・その他', theme: '砂時計', difficulty: 'hard' },
  { id: 'hard_014', category: '概念・道具・その他', theme: '鍵（かぎ）', difficulty: 'hard' },
  { id: 'hard_015', category: '概念・道具・その他', theme: 'ランドセル', difficulty: 'hard' },
  { id: 'hard_016', category: '概念・道具・その他', theme: 'ドライヤー', difficulty: 'hard' },
  { id: 'hard_017', category: '概念・道具・その他', theme: 'ホッチキス', difficulty: 'hard' },
  { id: 'hard_018', category: '概念・道具・その他', theme: '懐中電灯', difficulty: 'hard' },
  { id: 'hard_019', category: '概念・道具・その他', theme: 'リモコン', difficulty: 'hard' },
  { id: 'hard_020', category: '概念・道具・その他', theme: '将棋（チェス）', difficulty: 'hard' },
];
```

#### 5.3.4 難問：抽象的な言葉・状態（expert）
```typescript
const expertThemes: ThemeCard[] = [
  { id: 'expert_001', category: '抽象的な言葉・状態', theme: '影', difficulty: 'expert' },
  { id: 'expert_002', category: '抽象的な言葉・状態', theme: '筋肉', difficulty: 'expert' },
  { id: 'expert_003', category: '抽象的な言葉・状態', theme: '勇気', difficulty: 'expert' },
  { id: 'expert_004', category: '抽象的な言葉・状態', theme: '運命', difficulty: 'expert' },
  { id: 'expert_005', category: '抽象的な言葉・状態', theme: '敬語', difficulty: 'expert' },
  { id: 'expert_006', category: '抽象的な言葉・状態', theme: '筋肉痛', difficulty: 'expert' },
  { id: 'expert_007', category: '抽象的な言葉・状態', theme: 'お年玉', difficulty: 'expert' },
  { id: 'expert_008', category: '抽象的な言葉・状態', theme: '夏休み', difficulty: 'expert' },
  { id: 'expert_009', category: '抽象的な言葉・状態', theme: '二日酔い', difficulty: 'expert' },
  { id: 'expert_010', category: '抽象的な言葉・状態', theme: '迷子', difficulty: 'expert' },
  { id: 'expert_011', category: '抽象的な言葉・状態', theme: '宝くじ', difficulty: 'expert' },
  { id: 'expert_012', category: '抽象的な言葉・状態', theme: '噂（うわさ）', difficulty: 'expert' },
  { id: 'expert_013', category: '抽象的な言葉・状態', theme: '整理整頓', difficulty: 'expert' },
  { id: 'expert_014', category: '抽象的な言葉・状態', theme: '腹八分目', difficulty: 'expert' },
  { id: 'expert_015', category: '抽象的な言葉・状態', theme: '逆転サヨナラ勝ち', difficulty: 'expert' },
  { id: 'expert_016', category: '抽象的な言葉・状態', theme: '自己紹介', difficulty: 'expert' },
  { id: 'expert_017', category: '抽象的な言葉・状態', theme: '忘れ物', difficulty: 'expert' },
  { id: 'expert_018', category: '抽象的な言葉・状態', theme: '渋滞', difficulty: 'expert' },
  { id: 'expert_019', category: '抽象的な言葉・状態', theme: '遠足', difficulty: 'expert' },
  { id: 'expert_020', category: '抽象的な言葉・状態', theme: '貯金箱', difficulty: 'expert' },
];
```

#### 5.3.5 DEPARTED 特選：スパイ・サスペンス風（departed）
```typescript
const departedThemes: ThemeCard[] = [
  { id: 'departed_001', category: 'スパイ・サスペンス風', theme: '指紋', difficulty: 'departed' },
  { id: 'departed_002', category: 'スパイ・サスペンス風', theme: '監視カメラ', difficulty: 'departed' },
  { id: 'departed_003', category: 'スパイ・サスペンス風', theme: '毒薬', difficulty: 'departed' },
  { id: 'departed_004', category: 'スパイ・サスペンス風', theme: '変装', difficulty: 'departed' },
  { id: 'departed_005', category: 'スパイ・サスペンス風', theme: '隠し扉', difficulty: 'departed' },
  { id: 'departed_006', category: 'スパイ・サスペンス風', theme: '暗号', difficulty: 'departed' },
  { id: 'departed_007', category: 'スパイ・サスペンス風', theme: '金庫', difficulty: 'departed' },
  { id: 'departed_008', category: 'スパイ・サスペンス風', theme: '偽札', difficulty: 'departed' },
  { id: 'departed_009', category: 'スパイ・サスペンス風', theme: 'サングラス', difficulty: 'departed' },
  { id: 'departed_010', category: 'スパイ・サスペンス風', theme: 'トレンチコート', difficulty: 'departed' },
  { id: 'departed_011', category: 'スパイ・サスペンス風', theme: '通信機', difficulty: 'departed' },
  { id: 'departed_012', category: 'スパイ・サスペンス風', theme: 'パスポート', difficulty: 'departed' },
  { id: 'departed_013', category: 'スパイ・サスペンス風', theme: '潜水艦', difficulty: 'departed' },
  { id: 'departed_014', category: 'スパイ・サスペンス風', theme: 'ヘリコプター', difficulty: 'departed' },
  { id: 'departed_015', category: 'スパイ・サスペンス風', theme: '手錠', difficulty: 'departed' },
  { id: 'departed_016', category: 'スパイ・サスペンス風', theme: 'ターゲット', difficulty: 'departed' },
  { id: 'departed_017', category: 'スパイ・サスペンス風', theme: '罠（トラップ）', difficulty: 'departed' },
  { id: 'departed_018', category: 'スパイ・サスペンス風', theme: '証拠', difficulty: 'departed' },
  { id: 'departed_019', category: 'スパイ・サスペンス風', theme: '報酬', difficulty: 'departed' },
  { id: 'departed_020', category: 'スパイ・サスペンス風', theme: 'ディパーティッド（潜入者）', difficulty: 'departed' },
];
```

#### 5.3.6 全お題カードの統合
```typescript
const allThemes: ThemeCard[] = [
  ...easyThemes,
  ...mediumThemes,
  ...hardThemes,
  ...expertThemes,
  ...departedThemes,
];
// 合計100個のお題カード
```

---

## 6. 実装詳細

### 6.1 状態管理
- **Zustandストア**: ゲーム状態を一元管理
- **ローカルストレージ**: ゲーム状態の永続化（オプション）

### 6.2 タイマー機能
- **実装**: `setInterval` または `requestAnimationFrame`
- **精度**: 1秒単位
- **表示**: 残り時間を大きく表示

### 6.3 ランダム機能
- **役職配布**: `Math.random()` を使用
  - 役職の配布順番もランダム
  - 6人以上の場合、モール役職を追加
- **お題抽選**: カテゴリに応じてフィルタリング後、使用済みお題を除外してランダム選択
- **使用済みお題管理**: セッション単位でローカルストレージに保存（ブラウザタブを閉じたらリセット）
- **エラー処理**: 使用可能なお題がなくなった場合、エラーメッセージを表示
- **リセット時の動作**: ゲームリセット時は使用済みお題リストを保持（ゲーム状態のみリセット）

### 6.4 レスポンシブデザイン
- **モバイル**: 最小幅320px
- **タブレット**: 768px以上
- **デスクトップ**: 1024px以上
- **大画面**: 全員で見ることを想定した大きな文字サイズ

---

## 7. 非機能要件

### 7.1 パフォーマンス
- **初回ロード**: 3秒以内
- **画面遷移**: 0.5秒以内
- **タイマー精度**: 1秒以内の誤差

### 7.2 アクセシビリティ
- **キーボード操作**: 主要機能はキーボードで操作可能
- **スクリーンリーダー**: 基本的な対応（将来拡張）
- **色のコントラスト**: WCAG AA基準を満たす

### 7.3 ブラウザ対応
- **Chrome**: 最新版
- **Safari**: 最新版
- **Firefox**: 最新版
- **Edge**: 最新版

### 7.4 オフライン対応
- **PWA**: Service Workerでオフライン対応
- **キャッシュ**: 静的リソースをキャッシュ

---

## 8. エラーハンドリング

### 8.1 想定エラー
- ゲーム状態の不整合
- タイマーの誤動作
- ローカルストレージのエラー

### 8.2 エラー処理
- エラー発生時はゲームをリセット可能にする
- エラーメッセージをユーザーに表示
- エラーログをコンソールに出力（開発時）
- ゲーム中に「やり直し」や「リセット」ボタンを提供（どのフェーズでも可能）
  - リセット時は使用済みお題リストを保持（ゲーム状態のみリセット）
- 使用済みお題が全て使い切られた場合、エラーメッセージを表示

---

## 9. テスト要件

### 9.1 単体テスト
- ゲームロジックのテスト
- タイマー機能のテスト
- ランダム機能のテスト

### 9.2 統合テスト
- ゲームフローのテスト
- 画面遷移のテスト

### 9.3 E2Eテスト
- 実際のゲーム進行のテスト

---

## 10. 今後の拡張

### 10.1 機能拡張
- 音声入力対応
- カスタムルール設定
- 戦績保存機能
- お題カード作成機能

### 10.2 技術的改善
- パフォーマンス最適化
- アクセシビリティ向上
- 多言語対応

---

**作成日**: 2025年1月1日  
**最終更新日**: 2025年1月1日  
**作成者**: [名前]

