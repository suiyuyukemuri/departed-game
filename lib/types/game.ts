// ゲームの状態を表すフェーズ
export type GamePhase =
  | 'setup'        // ホーム画面（人数設定）
  | 'playerNames'  // プレイヤー名登録
  | 'role'         // 役職配布
  | 'theme'        // お題確認
  | 'question'     // 質問・解答フェーズ
  | 'discussion'   // ディスカッション
  | 'vote'         // 投票
  | 'result';      // 発表・結果

// 役職の種類
export type RoleType = 'handler' | 'rat' | 'mole' | 'agent';

// 役職情報
export interface Role {
  playerIndex: number;  // プレイヤーのインデックス（0始まり）
  role: RoleType;
}

// ハンドラーの回答の種類
export type AnswerType = 'yes' | 'no' | 'unknown' | 'partial';

// ハンドラーの回答履歴
export interface HandlerAnswer {
  id: string;
  answer: AnswerType;
  isCorrectAnswer: boolean | null; // 「正解」ボタンが押された場合はtrue
  timestamp: number;
}

// 投票情報
export interface Vote {
  voterIndex: number;       // 投票したプレイヤーのインデックス
  targetIndex: number;      // 投票されたプレイヤーのインデックス
}

// お題の難易度
export type Difficulty = 'easy' | 'medium' | 'hard' | 'expert' | 'departed';

// お題カード
export interface ThemeCard {
  id: string;
  category: string;
  theme: string;
  difficulty: Difficulty;
}

// 勝者の種類
export type WinnerType = 'agents' | 'rat' | 'nobody' | null;
// agents: エージェント＆ハンドラーの勝ち
// rat: ラット＆モールの勝ち
// nobody: 全員負け（お題が当たらなかった）

// モール情報（6人以上の場合のみ）
export interface MoleInfo {
  molePlayerIndex: number;  // モールのプレイヤーインデックス
  ratPlayerIndex: number;   // モールが知っているラットのインデックス
}

// ゲーム全体の状態
export interface GameState {
  // フェーズ管理
  phase: GamePhase;

  // プレイヤー情報
  playerCount: number;
  playerNames: string[];

  // 役職情報
  roles: Role[];
  moleInfo: MoleInfo | null;
  roleConfirmationOrder: number[]; // 役職確認の順番（プレイヤーインデックスの配列）
  currentRoleConfirmIndex: number; // 現在確認中のプレイヤー（roleConfirmationOrder内のインデックス）

  // お題情報
  selectedDifficulties: Difficulty[]; // 選択された難易度
  currentTheme: ThemeCard | null;
  usedThemeIds: string[];
  themeConfirmationOrder: number[]; // お題確認の順番（ハンドラー→ラット）
  currentThemeConfirmIndex: number;

  // 質問・解答フェーズ
  handlerAnswers: HandlerAnswer[];
  timerSeconds: number | null;      // 残り時間（秒）
  isTimerRunning: boolean;
  isCorrectAnswered: boolean;       // 正解が出たかどうか

  // 投票フェーズ
  votes: Vote[];
  currentVoterIndex: number;        // 現在投票中のプレイヤー
  isReVote: boolean;                // 再投票中かどうか
  isHandlerDeciding: boolean;       // ハンドラーが最終決定中かどうか
  tiedPlayerIndices: number[];      // 同数票のプレイヤーインデックス（ハンドラー決定時に使用）
  votedPlayerIndex: number | null;  // 最終的に投票されたプレイヤー

  // 結果
  winner: WinnerType;
}

// ゲームストアのアクション
export interface GameActions {
  // セットアップ
  setPlayerCount: (count: number) => void;
  setSelectedDifficulties: (difficulties: Difficulty[]) => void;
  startGame: () => void;

  // プレイヤー名登録
  setPlayerName: (index: number, name: string) => void;
  confirmPlayerNames: () => void;

  // 役職配布
  confirmRole: () => void;

  // お題確認
  confirmTheme: () => void;

  // 質問・解答フェーズ
  startTimer: () => void;
  tickTimer: () => void;
  addAnswer: (answer: AnswerType) => void;
  markCorrect: () => void;
  timeUp: () => void;
  giveUp: () => void;

  // ディスカッション
  endDiscussion: () => void;

  // 投票
  submitVote: (targetIndex: number) => void;
  handlerDecide: (targetIndex: number) => void;

  // ゲーム管理
  resetGame: () => void;           // ゲームをリセット（使用済みお題は保持）
  resetAll: () => void;            // 全てリセット（使用済みお題もクリア）
  goToPhase: (phase: GamePhase) => void;
}

// ゲームストア全体の型
export type GameStore = GameState & GameActions;
