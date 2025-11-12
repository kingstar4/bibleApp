export const QK = {
  search: (q: string, limit?: number) => ["search", q, limit] as const,
  session: (pin: string) => ["quiz", "session", pin] as const,
  question: (pin: string) => ["quiz", "question", pin] as const,
  leaderboard: (pin: string) => ["quiz", "leaderboard", pin] as const,
};
