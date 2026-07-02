import type { FitAnalysis, Player, Team, TradeValidationResult, TradeWinnerResult } from "@/types";
import { formatMoney, sumSalary } from "@/lib/formatters";

export function generateAnalystSummary(
  teams: [Team, Team],
  outgoingByTeam: Record<string, Player[]>,
  validationResult: TradeValidationResult,
  fitResults: FitAnalysis[],
  winnerResult: TradeWinnerResult,
) {
  const [teamA, teamB] = teams;
  const teamAIncoming = outgoingByTeam[teamB.id] ?? [];
  const teamBIncoming = outgoingByTeam[teamA.id] ?? [];
  const headline = validationResult.isValid ? "This trade works financially under the simplified RosterEdge model." : "This trade needs salary work before it can pass.";
  const strongestFit = [...fitResults].sort((a, b) => b.fitScore - a.fitScore)[0];
  const fitSentence = strongestFit
    ? `${strongestFit.playerId ? "The best modeled fit" : "The trade fit"} scores ${strongestFit.fitScore}/100 because it answers ${strongestFit.addresses.slice(0, 2).join(" and ").toLowerCase() || "a roster need"}.`
    : "Fit modeling is unavailable until players are selected.";
  const salarySentence = `${teamA.name} receives ${formatMoney(sumSalary(teamAIncoming))} in salary while ${teamB.name} receives ${formatMoney(sumSalary(teamBIncoming))}.`;

  return `RosterEdge AI Summary: ${headline} ${salarySentence} ${fitSentence} ${winnerResult.summary}`;
}
