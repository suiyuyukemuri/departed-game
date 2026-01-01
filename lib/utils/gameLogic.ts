import { Role, RoleType, AnswerType, Vote, WinnerType, Difficulty } from '../types/game';

// ==============================
// 配列操作
// ==============================

/**
 * Fisher-Yatesアルゴリズムによる配列のシャッフル
 */
export const shuffleArray = <T>(array: T[]): T[] => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

/**
 * ユニークIDを生成
 */
export const generateId = (): string => {
  return Math.random().toString(36).substring(2, 9);
};

// ==============================
// 役職関連
// ==============================

/**
 * プレイヤーに役職を配布
 * - ハンドラー: 1名
 * - ラット: 1名
 * - モール: 6人以上の場合のみ1名
 * - エージェント: 残り全員
 */
export const assignRoles = (playerCount: number): {
  roles: Role[];
  molePlayerIndex: number | null;
  ratPlayerIndex: number;
} => {
  const playerIndices = Array.from({ length: playerCount }, (_, i) => i);
  const shuffled = shuffleArray(playerIndices);

  const roles: Role[] = [];
  let molePlayerIndex: number | null = null;

  // ハンドラー（1名）
  roles.push({ playerIndex: shuffled[0], role: 'handler' });

  // ラット（1名）
  const ratPlayerIndex = shuffled[1];
  roles.push({ playerIndex: ratPlayerIndex, role: 'rat' });

  // モール（6人以上の場合のみ1名）
  let nextIndex = 2;
  if (playerCount >= 6) {
    molePlayerIndex = shuffled[2];
    roles.push({ playerIndex: molePlayerIndex, role: 'mole' });
    nextIndex = 3;
  }

  // 残りはエージェント
  for (let i = nextIndex; i < playerCount; i++) {
    roles.push({ playerIndex: shuffled[i], role: 'agent' });
  }

  return { roles, molePlayerIndex, ratPlayerIndex };
};

/**
 * プレイヤーインデックスから役職を取得
 */
export const getRoleByPlayerIndex = (roles: Role[], playerIndex: number): RoleType | null => {
  const role = roles.find((r) => r.playerIndex === playerIndex);
  return role ? role.role : null;
};

/**
 * 役職からプレイヤーインデックスを取得
 */
export const getPlayerIndexByRole = (roles: Role[], role: RoleType): number | null => {
  const found = roles.find((r) => r.role === role);
  return found ? found.playerIndex : null;
};

/**
 * 役職の日本語名を取得
 */
export const getRoleName = (role: RoleType): string => {
  const names: Record<RoleType, string> = {
    handler: 'ハンドラー',
    rat: 'ラット',
    mole: 'モール',
    agent: 'エージェント',
  };
  return names[role];
};

/**
 * 役職の説明を取得
 */
export const getRoleDescription = (role: RoleType): string => {
  const descriptions: Record<RoleType, string> = {
    handler: 'お題を知っている回答者。質問にYes/No/わからないで答えます。',
    rat: 'お題を知っている潜入者。正体を隠しながらエージェントの正解を阻止します。',
    mole: 'ラットが誰か知っている協力者。ラットの正体がバレないよう誘導します。',
    agent: 'お題を当てる捜査官。質問してお題を推理し、ラットを見つけ出します。',
  };
  return descriptions[role];
};

/**
 * 役職のチームを取得
 */
export const getRoleTeam = (role: RoleType): 'agents' | 'rat' => {
  if (role === 'rat' || role === 'mole') {
    return 'rat';
  }
  return 'agents';
};

// ==============================
// 投票関連
// ==============================

/**
 * 投票を集計
 */
export const countVotes = (votes: Vote[]): Record<number, number> => {
  const counts: Record<number, number> = {};
  votes.forEach((vote) => {
    counts[vote.targetIndex] = (counts[vote.targetIndex] || 0) + 1;
  });
  return counts;
};

/**
 * 最多票のプレイヤーインデックスを取得
 */
export const getTopVotedPlayers = (voteCounts: Record<number, number>): number[] => {
  if (Object.keys(voteCounts).length === 0) return [];

  const maxVotes = Math.max(...Object.values(voteCounts));
  return Object.entries(voteCounts)
    .filter(([, count]) => count === maxVotes)
    .map(([index]) => parseInt(index, 10));
};

/**
 * 投票が決定したかどうか（同数票でないか）
 */
export const isVoteDecided = (voteCounts: Record<number, number>): boolean => {
  const topVoted = getTopVotedPlayers(voteCounts);
  return topVoted.length === 1;
};

/**
 * 特定のプレイヤーへの投票数を取得
 */
export const getVoteCountForPlayer = (
  voteCounts: Record<number, number>,
  playerIndex: number
): number => {
  return voteCounts[playerIndex] || 0;
};

// ==============================
// 勝敗判定
// ==============================

/**
 * 勝者を判定
 * @param votedPlayerIndex 投票で選ばれたプレイヤーのインデックス
 * @param roles 役職配列
 * @returns 勝者の種類
 */
export const determineWinner = (
  votedPlayerIndex: number,
  roles: Role[]
): WinnerType => {
  const votedRole = getRoleByPlayerIndex(roles, votedPlayerIndex);

  if (votedRole === 'rat') {
    // ラットが投票された → エージェント＆ハンドラーの勝ち
    return 'agents';
  } else {
    // ラット以外が投票された → ラット＆モールの勝ち
    return 'rat';
  }
};

/**
 * 勝者のテキストを取得
 */
export const getWinnerText = (winner: WinnerType): string => {
  switch (winner) {
    case 'agents':
      return 'エージェント＆ハンドラーの勝利！';
    case 'rat':
      return 'ラット＆モールの勝利！';
    case 'nobody':
      return '全員敗北...お題が当たりませんでした';
    default:
      return '';
  }
};

/**
 * 勝者の説明を取得
 */
export const getWinnerDescription = (winner: WinnerType): string => {
  switch (winner) {
    case 'agents':
      return 'ラットを見事に見破りました！潜入者は排除されました。';
    case 'rat':
      return 'ラットは最後まで正体を隠し通しました。任務失敗です。';
    case 'nobody':
      return '時間切れでお題を当てられませんでした。全員が敗北です。';
    default:
      return '';
  }
};

// ==============================
// タイマー関連
// ==============================

/**
 * 秒数をMM:SS形式にフォーマット
 */
export const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

/**
 * 残り時間に応じた警告レベルを取得
 */
export const getTimerWarningLevel = (seconds: number): 'normal' | 'warning' | 'danger' => {
  if (seconds <= 30) return 'danger';
  if (seconds <= 60) return 'warning';
  return 'normal';
};

// ==============================
// 回答関連
// ==============================

/**
 * 回答タイプの日本語ラベルを取得
 */
export const getAnswerLabel = (answer: AnswerType): string => {
  const labels: Record<AnswerType, string> = {
    yes: 'はい',
    no: 'いいえ',
    unknown: 'わからない',
    partial: '微妙',
  };
  return labels[answer];
};

/**
 * 回答タイプのカラークラスを取得
 */
export const getAnswerColor = (answer: AnswerType): string => {
  const colors: Record<AnswerType, string> = {
    yes: 'bg-green-500',
    no: 'bg-red-500',
    unknown: 'bg-gray-500',
    partial: 'bg-yellow-500',
  };
  return colors[answer];
};

/**
 * 回答タイプのアイコンを取得
 */
export const getAnswerIcon = (answer: AnswerType): string => {
  const icons: Record<AnswerType, string> = {
    yes: '○',
    no: '×',
    unknown: '？',
    partial: '△',
  };
  return icons[answer];
};

// ==============================
// 難易度関連
// ==============================

// 注: difficultyLabels は lib/data/themes.ts で定義済み
// getDifficultyLabel が必要な場合は themes.ts からインポートすること

/**
 * 難易度のカラークラスを取得
 */
export const getDifficultyColor = (difficulty: Difficulty): string => {
  const colors: Record<Difficulty, string> = {
    easy: 'bg-green-400',
    medium: 'bg-blue-400',
    hard: 'bg-orange-400',
    expert: 'bg-red-400',
    departed: 'bg-purple-400',
  };
  return colors[difficulty];
};

// ==============================
// プレイヤー関連
// ==============================

/**
 * デフォルトのプレイヤー名を生成
 */
export const generateDefaultPlayerNames = (count: number): string[] => {
  return Array.from({ length: count }, (_, i) => `プレイヤー${i + 1}`);
};

/**
 * プレイヤー人数が有効かどうかをチェック
 */
export const isValidPlayerCount = (count: number): boolean => {
  return count >= 4 && count <= 8;
};

/**
 * モールが存在するかどうか（6人以上）
 */
export const hasMole = (playerCount: number): boolean => {
  return playerCount >= 6;
};
