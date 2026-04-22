export interface Config {
  rounds: number;
  participants: string[];
  judges: string[];
  criteriaPerRound: Record<number, string[]>;
}

export interface ScoreMap {
  [key: string]: number;
}