export type Prediction = {
  matchId: number;
  homeProbability: number;
  drawProbability: number;
  awayProbability: number;
  confidenceScore: number;
};

export type Tip = {
  id: number;
  matchId: number;
  tipType: string;
  description: string;
  confidence: number;
};
