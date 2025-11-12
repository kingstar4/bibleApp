// Search
export type SearchScriptureRequest = {
  query: string;     // user typed fragment
  limit?: number;    // optional
};

export type ScriptureHit = {
  reference: string; // "John 3:16"
  text: string;      // verse text
  book: string;
  chapter: number;
  verse: number;
};

export type SearchScriptureResponse = {
  hits: ScriptureHit[];
  total: number;
};

// Quiz creation/join
export type CreateQuizRequest = {
  chapter: string;     // e.g., "John 3" or book+chapter id
  hostName?: string;
};

export type CreateQuizResponse = {
  pin: string;         // quiz pin
  sessionId: string;
};

export type JoinQuizRequest = {
  pin: string;
  playerName: string;
};

export type QuizSession = {
  pin: string;
  state: "lobby" | "running" | "ended";
  chapter: string;
  players: { id: string; name: string; score: number }[];
  currentQuestionIndex: number;
  totalQuestions: number;
};

export type QuestionPayload = {
  index: number;                     // 0-based
  prompt: string;                    // question text
  options: string[];                 // 4 choices
  timeLimitSec?: number;
};

export type AnswerRequest = {
  pin: string;
  playerId: string;
  answerIndex: number;               // 0..3
};

export type AnswerResult = {
  correctIndex: number;
  isCorrect: boolean;
  newScore: number;
};

export type LeaderboardEntry = {
  playerId: string;
  name: string;
  score: number;
};

export type LeaderboardResponse = {
  pin: string;
  leaderboard: LeaderboardEntry[];
};
