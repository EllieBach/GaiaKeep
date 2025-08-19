export type Challenge = { id: string; title: string; goal: number; reward: number };

export const challenges: Challenge[] = [
  { id: 'c1', title: 'Pick up 10 items', goal: 10, reward: 20 },
  { id: 'c2', title: 'Pick up 25 items', goal: 25, reward: 60 },
];
