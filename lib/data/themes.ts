import { ThemeCard } from '../types/game';

// 初級：身近なもの・食べ物（easy）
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

// 中級：場所・生き物・職業（medium）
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

// 上級：概念・道具・その他（hard）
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

// 難問：抽象的な言葉・状態（expert）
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

// DEPARTED 特選：スパイ・サスペンス風（departed）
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

// 全お題カードの統合（100個）
export const allThemes: ThemeCard[] = [
  ...easyThemes,
  ...mediumThemes,
  ...hardThemes,
  ...expertThemes,
  ...departedThemes,
];

// 難易度別にお題を取得
export const getThemesByDifficulty = (difficulty: ThemeCard['difficulty']): ThemeCard[] => {
  return allThemes.filter((theme) => theme.difficulty === difficulty);
};

// 複数の難易度でお題をフィルタ
export const getThemesByDifficulties = (difficulties: ThemeCard['difficulty'][]): ThemeCard[] => {
  return allThemes.filter((theme) => difficulties.includes(theme.difficulty));
};

// カテゴリ一覧を取得
export const getCategories = (): string[] => {
  return Array.from(new Set(allThemes.map((theme) => theme.category)));
};

// 難易度の表示名
export const difficultyLabels: Record<ThemeCard['difficulty'], string> = {
  easy: '初級',
  medium: '中級',
  hard: '上級',
  expert: '難問',
  departed: 'DEPARTED特選',
};
