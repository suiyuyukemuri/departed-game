import { create } from 'zustand';
import {
  GameState,
  GameStore,
  GamePhase,
  Difficulty,
  AnswerType,
  Role,
  MoleInfo,
  HandlerAnswer,
} from '../types/game';
import { getThemesByDifficulties } from '../data/themes';
import {
  shuffleArray,
  generateId,
  countVotes,
  getTopVotedPlayers,
} from '../utils/gameLogic';

// 初期状態
const initialState: GameState = {
  phase: 'setup',
  playerCount: 4,
  playerNames: [],
  roles: [],
  moleInfo: null,
  roleConfirmationOrder: [],
  currentRoleConfirmIndex: 0,
  selectedDifficulties: ['easy', 'medium', 'hard'],
  currentTheme: null,
  usedThemeIds: [],
  themeConfirmationOrder: [],
  currentThemeConfirmIndex: 0,
  handlerAnswers: [],
  timerSeconds: null,
  isTimerRunning: false,
  isCorrectAnswered: false,
  votes: [],
  currentVoterIndex: 0,
  isReVote: false,
  isHandlerDeciding: false,
  tiedPlayerIndices: [],
  votedPlayerIndex: null,
  winner: null,
};

// 役職を配布する
const assignRoles = (playerCount: number): { roles: Role[]; moleInfo: MoleInfo | null } => {
  const playerIndices = Array.from({ length: playerCount }, (_, i) => i);
  const shuffled = shuffleArray(playerIndices);

  const roles: Role[] = [];
  let moleInfo: MoleInfo | null = null;

  // ハンドラー（1名）
  roles.push({ playerIndex: shuffled[0], role: 'handler' });

  // ラット（1名）
  roles.push({ playerIndex: shuffled[1], role: 'rat' });

  // モール（6人以上の場合のみ1名）
  let nextIndex = 2;
  if (playerCount >= 6) {
    roles.push({ playerIndex: shuffled[2], role: 'mole' });
    moleInfo = {
      molePlayerIndex: shuffled[2],
      ratPlayerIndex: shuffled[1], // ラットのインデックス
    };
    nextIndex = 3;
  }

  // 残りはエージェント
  for (let i = nextIndex; i < playerCount; i++) {
    roles.push({ playerIndex: shuffled[i], role: 'agent' });
  }

  return { roles, moleInfo };
};

// お題を抽選する
const selectTheme = (
  difficulties: Difficulty[],
  usedThemeIds: string[]
) => {
  const availableThemes = getThemesByDifficulties(difficulties).filter(
    (theme) => !usedThemeIds.includes(theme.id)
  );

  if (availableThemes.length === 0) {
    return null;
  }

  const randomIndex = Math.floor(Math.random() * availableThemes.length);
  return availableThemes[randomIndex];
};

// ゲームストア
export const useGameStore = create<GameStore>((set, get) => ({
  ...initialState,

  // セットアップ
  setPlayerCount: (count) => {
    set({ playerCount: count });
  },

  setSelectedDifficulties: (difficulties) => {
    set({ selectedDifficulties: difficulties });
  },

  startGame: () => {
    const { playerCount } = get();
    const playerNames = Array.from({ length: playerCount }, (_, i) => `プレイヤー${i + 1}`);
    set({
      phase: 'playerNames',
      playerNames,
    });
  },

  // プレイヤー名登録
  setPlayerName: (index, name) => {
    const { playerNames } = get();
    const newNames = [...playerNames];
    newNames[index] = name;
    set({ playerNames: newNames });
  },

  confirmPlayerNames: () => {
    const { playerCount, selectedDifficulties, usedThemeIds } = get();
    const { roles, moleInfo } = assignRoles(playerCount);
    const confirmationOrder = shuffleArray(Array.from({ length: playerCount }, (_, i) => i));

    // お題を抽選（役職確認時にハンドラー・ラットに表示するため）
    const theme = selectTheme(selectedDifficulties, usedThemeIds);
    if (!theme) {
      // お題がなくなった場合はsetupに戻す
      set({ phase: 'setup' });
      return;
    }

    set({
      phase: 'role',
      roles,
      moleInfo,
      roleConfirmationOrder: confirmationOrder,
      currentRoleConfirmIndex: 0,
      currentTheme: theme,
      usedThemeIds: [...usedThemeIds, theme.id],
    });
  },

  // 役職配布
  confirmRole: () => {
    const { roleConfirmationOrder, currentRoleConfirmIndex } = get();

    if (currentRoleConfirmIndex < roleConfirmationOrder.length - 1) {
      // まだ確認していないプレイヤーがいる
      set({ currentRoleConfirmIndex: currentRoleConfirmIndex + 1 });
    } else {
      // 全員確認完了 → 質問フェーズへ（お題は役職確認時に既に表示済み）
      set({
        phase: 'question',
        timerSeconds: 180, // 3分
        isTimerRunning: false,
        handlerAnswers: [],
        isCorrectAnswered: false,
      });
    }
  },

  // お題確認
  confirmTheme: () => {
    const { themeConfirmationOrder, currentThemeConfirmIndex } = get();

    if (currentThemeConfirmIndex < themeConfirmationOrder.length - 1) {
      // まだ確認していない人がいる
      set({ currentThemeConfirmIndex: currentThemeConfirmIndex + 1 });
    } else {
      // 全員確認完了 → 質問フェーズへ
      set({
        phase: 'question',
        timerSeconds: 180, // 3分
        isTimerRunning: false,
        handlerAnswers: [],
        isCorrectAnswered: false,
      });
    }
  },

  // 質問・解答フェーズ
  startTimer: () => {
    set({ isTimerRunning: true });
  },

  tickTimer: () => {
    const { timerSeconds, isTimerRunning } = get();
    if (isTimerRunning && timerSeconds !== null && timerSeconds > 0) {
      set({ timerSeconds: timerSeconds - 1 });
    }
  },

  addAnswer: (answer: AnswerType) => {
    const { handlerAnswers } = get();
    const newAnswer: HandlerAnswer = {
      id: generateId(),
      answer,
      isCorrectAnswer: null,
      timestamp: Date.now(),
    };
    set({ handlerAnswers: [...handlerAnswers, newAnswer] });
  },

  markCorrect: () => {
    set({
      isCorrectAnswered: true,
      isTimerRunning: false,
      phase: 'discussion',
    });
  },

  timeUp: () => {
    set({
      isTimerRunning: false,
      winner: 'nobody',
      phase: 'result',
    });
  },

  giveUp: () => {
    set({
      isTimerRunning: false,
      winner: 'nobody',
      phase: 'result',
    });
  },

  // ディスカッション
  endDiscussion: () => {
    set({
      phase: 'vote',
      votes: [],
      currentVoterIndex: 0,
      isReVote: false,
      isHandlerDeciding: false,
      tiedPlayerIndices: [],
    });
  },

  // 投票
  submitVote: (targetIndex) => {
    const { votes, currentVoterIndex, playerCount, roles, isReVote } = get();

    const newVotes = [...votes, { voterIndex: currentVoterIndex, targetIndex }];

    if (currentVoterIndex < playerCount - 1) {
      // まだ投票していないプレイヤーがいる
      set({
        votes: newVotes,
        currentVoterIndex: currentVoterIndex + 1,
      });
    } else {
      // 全員投票完了 → 集計
      const voteCounts = countVotes(newVotes);
      const topVoted = getTopVotedPlayers(voteCounts);

      if (topVoted.length === 1) {
        // 1人に決まった
        const votedIndex = topVoted[0];
        const votedRole = roles.find((r) => r.playerIndex === votedIndex);

        let winner: 'agents' | 'rat';
        if (votedRole?.role === 'rat') {
          // ラットが投票された → エージェント＆ハンドラーの勝ち
          winner = 'agents';
        } else {
          // ラット以外が投票された → ラット＆モールの勝ち
          winner = 'rat';
        }

        set({
          votes: newVotes,
          votedPlayerIndex: votedIndex,
          winner,
          phase: 'result',
        });
      } else if (!isReVote) {
        // 同数票 → 再投票
        set({
          votes: [],
          currentVoterIndex: 0,
          isReVote: true,
          tiedPlayerIndices: topVoted,
        });
      } else {
        // 再投票でも決まらない → ハンドラー決定待ち
        set({
          votes: newVotes,
          isHandlerDeciding: true,
          tiedPlayerIndices: topVoted,
        });
      }
    }
  },

  handlerDecide: (targetIndex) => {
    const { roles } = get();
    const votedRole = roles.find((r) => r.playerIndex === targetIndex);

    let winner: 'agents' | 'rat';
    if (votedRole?.role === 'rat') {
      winner = 'agents';
    } else {
      winner = 'rat';
    }

    set({
      votedPlayerIndex: targetIndex,
      winner,
      phase: 'result',
      isHandlerDeciding: false,
    });
  },

  // ゲーム管理
  resetGame: () => {
    const { usedThemeIds, playerCount, playerNames } = get();
    set({
      ...initialState,
      usedThemeIds, // 使用済みお題は保持
      playerCount,  // プレイヤー人数を保持
      playerNames,  // プレイヤー名を保持
      phase: 'role', // 役職配布から再開
    });
    // 新しい役職を配布
    const { roles, moleInfo } = assignRoles(playerCount);
    const confirmationOrder = shuffleArray(Array.from({ length: playerCount }, (_, i) => i));
    set({
      roles,
      moleInfo,
      roleConfirmationOrder: confirmationOrder,
      currentRoleConfirmIndex: 0,
    });
  },

  resetAll: () => {
    set(initialState);
  },

  goToPhase: (phase: GamePhase) => {
    set({ phase });
  },
}));
