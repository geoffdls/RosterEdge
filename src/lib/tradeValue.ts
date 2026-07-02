import type { FitAnalysis, Player, Team, TradeWinnerResult } from "@/types";
import { average, sumSalary } from "@/lib/formatters";

function teamScore(incoming: Player[], outgoing: Player[], fits: FitAnalysis[], receivingTeam: Team) {
  const incomingValue = incoming.reduce((total, player) => total + player.valueScore, 0);
  const outgoingValue = outgoing.reduce((total, player) => total + player.valueScore, 0);
  const valueDelta = incomingValue - outgoingValue;
  const fitAverage = average(fits.map((fit) => fit.fitScore));
  const salaryDelta = sumSalary(incoming) - sumSalary(outgoing);
  const salaryFlex = salaryDelta < 0 ? 10 : Math.max(0, 10 - salaryDelta / 8000000);
  const starPower = incoming.some((player) => player.role === "Star") ? 10 : incoming.some((player) => player.role === "Starter") ? 6 : 3;
  const needBonus = Math.min(10, fits.reduce((total, fit) => total + fit.addresses.length, 0) * 1.5);

  const raw = 3.8 + valueDelta / 25 + fitAverage / 30 + salaryFlex * 0.12 + starPower * 0.18 + needBonus * 0.1;
  const score = Math.max(1, Math.min(10, Number(raw.toFixed(1))));
  const reasons = [
    `${receivingTeam.name} gains ${incomingValue} value-score points and sends ${outgoingValue}.`,
    fitAverage ? `Incoming fit average is ${Math.round(fitAverage)}/100.` : "No incoming fit score available.",
    salaryDelta < 0 ? "Trade improves salary flexibility." : "Trade adds salary pressure.",
    needBonus >= 5 ? "Incoming players address multiple roster needs." : "Need match is limited.",
  ];

  return { score, reasons };
}

export function calculateTradeWinner(
  teamA: Team,
  teamB: Team,
  teamAIncoming: Player[],
  teamBIncoming: Player[],
  teamAOutgoing: Player[],
  teamBOutgoing: Player[],
  fitResults: FitAnalysis[],
): TradeWinnerResult {
  const teamAFits = fitResults.filter((fit) => fit.newTeamId === teamA.id);
  const teamBFits = fitResults.filter((fit) => fit.newTeamId === teamB.id);
  const a = teamScore(teamAIncoming, teamAOutgoing, teamAFits, teamA);
  const b = teamScore(teamBIncoming, teamBOutgoing, teamBFits, teamB);
  const gap = Math.abs(a.score - b.score);
  const winnerTeamId = gap < 0.4 ? null : a.score > b.score ? teamA.id : teamB.id;

  return {
    teamScores: [
      { teamId: teamA.id, score: a.score, label: a.score >= 8.5 ? "Clear win" : a.score >= 6.5 ? "Positive return" : "Mixed return", reasons: a.reasons },
      { teamId: teamB.id, score: b.score, label: b.score >= 8.5 ? "Clear win" : b.score >= 6.5 ? "Positive return" : "Mixed return", reasons: b.reasons },
    ],
    winnerTeamId,
    summary: winnerTeamId
      ? `${winnerTeamId === teamA.id ? teamA.name : teamB.name} wins the deal from an immediate roster-fit perspective, driven by stronger value, fit, and team-need alignment.`
      : "RosterEdge views this as close to balanced, with each team solving different problems.",
  };
}
