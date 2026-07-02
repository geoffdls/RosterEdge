export type PlayerRole = "Star" | "Starter" | "Rotation" | "Bench" | "Prospect";

export type Player = {
  id: string;
  name: string;
  teamId: string;
  position: string;
  age: number;
  salary: number;
  contractYearsRemaining: number;
  pointsPerGame: number;
  reboundsPerGame: number;
  assistsPerGame: number;
  fieldGoalPercentage: number;
  threePointPercentage: number;
  freeThrowPercentage: number;
  trueShootingPercentage?: number;
  usageRate?: number;
  defensiveRating?: number;
  offensiveRating?: number;
  playerEfficiencyRating?: number;
  winShares?: number;
  estimatedPlusMinus?: number;
  role: PlayerRole;
  valueScore: number;
};

export type Team = {
  id: string;
  name: string;
  abbreviation: string;
  conference: string;
  division: string;
  payroll: number;
  capSpace: number;
  luxuryTaxLine: number;
  firstApron: number;
  secondApron: number;
  needs: string[];
  style: {
    pace: number;
    threePointAttemptRate: number;
    defensiveRating: number;
    offensiveRating: number;
    reboundingRate: number;
  };
};

export type TeamNeed = {
  teamId: string;
  needs: {
    wingDefense: number;
    shooting: number;
    rimProtection: number;
    secondaryScoring: number;
    playmaking: number;
    rebounding: number;
    salaryFlexibility: number;
  };
};

export type TradeValidationResult = {
  isValid: boolean;
  status: "Passed" | "Failed" | "Warning";
  reasons: string[];
  salarySummary: {
    teamId: string;
    outgoingSalary: number;
    incomingSalary: number;
    netChange: number;
  }[];
  capWarnings: string[];
  suggestedFixes: string[];
};

export type FitAnalysis = {
  playerId: string;
  newTeamId: string;
  fitScore: number;
  fitLabel: "Poor Fit" | "Questionable Fit" | "Solid Fit" | "Strong Fit" | "Elite Fit";
  strengths: string[];
  concerns: string[];
  addresses: string[];
  analyticsSummary: {
    scoringFit: number;
    shootingFit: number;
    defensiveFit: number;
    playmakingFit: number;
    contractFit: number;
    timelineFit: number;
  };
  summary: string;
};

export type TradeWinnerResult = {
  teamScores: {
    teamId: string;
    score: number;
    label: string;
    reasons: string[];
  }[];
  winnerTeamId: string | null;
  summary: string;
};

export type Rotation = {
  starters: Record<"PG" | "SG" | "SF" | "PF" | "C", Player | null>;
  bench: Player[];
};
