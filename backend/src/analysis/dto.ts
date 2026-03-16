export interface PredictionDto {
  matchId: number;
  homeProbability: number;
  drawProbability: number;
  awayProbability: number;
  confidenceScore: number;
}

export interface ValueBetDto {
  matchId: number;
  market: string;
  systemProbability: number;
  impliedProbability: number;
  edge: number;
}
