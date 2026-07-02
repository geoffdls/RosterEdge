import { salaryCap } from "@/data/teams";
import type { Player, Team, TradeValidationResult } from "@/types";
import { formatMoney, sumSalary } from "@/lib/formatters";

type ValidateTradeInput = {
  teams: [Team, Team];
  outgoingByTeam: Record<string, Player[]>;
};

function matchingLimit(outgoingSalary: number) {
  if (outgoingSalary <= 0) {
    return 0;
  }

  if (outgoingSalary <= 7500000) {
    return outgoingSalary * 2 + 250000;
  }

  if (outgoingSalary <= 29000000) {
    return outgoingSalary + 7500000;
  }

  return outgoingSalary * 1.25 + 250000;
}

function teamStatus(team: Team, postPayroll: number) {
  if (postPayroll >= team.secondApron) {
    return "second apron";
  }

  if (postPayroll >= team.firstApron) {
    return "first apron";
  }

  if (postPayroll >= team.luxuryTaxLine) {
    return "luxury tax";
  }

  return "tax line";
}

export function validateTrade({ teams, outgoingByTeam }: ValidateTradeInput): TradeValidationResult {
  const [teamA, teamB] = teams;
  const teamAOutgoing = outgoingByTeam[teamA.id] ?? [];
  const teamBOutgoing = outgoingByTeam[teamB.id] ?? [];
  const summaries = [
    {
      team: teamA,
      outgoingSalary: sumSalary(teamAOutgoing),
      incomingSalary: sumSalary(teamBOutgoing),
    },
    {
      team: teamB,
      outgoingSalary: sumSalary(teamBOutgoing),
      incomingSalary: sumSalary(teamAOutgoing),
    },
  ];

  const reasons: string[] = [];
  const capWarnings: string[] = [];
  const suggestedFixes: string[] = [];
  let failed = false;

  for (const summary of summaries) {
    const { team, outgoingSalary, incomingSalary } = summary;
    const netChange = incomingSalary - outgoingSalary;
    const postPayroll = team.payroll + netChange;
    const overCap = team.payroll > salaryCap || team.capSpace < 0;
    const allowedIncoming = overCap ? matchingLimit(outgoingSalary) : outgoingSalary + Math.max(team.capSpace, 0) + 5000000;

    if (incomingSalary > allowedIncoming) {
      failed = true;
      reasons.push(
        `Trade Failed: ${team.name} is receiving ${formatMoney(incomingSalary - outgoingSalary)} more salary than it is sending out. Because it is operating above the salary cap, incoming salary must fit the simplified matching range of ${formatMoney(allowedIncoming)} or less.`,
      );
      suggestedFixes.push(`Add another outgoing player from ${team.name} to increase salary matching.`);
      suggestedFixes.push(`Reduce incoming salary for ${team.name} or include a lower-salary rotation player.`);
    } else {
      reasons.push(
        `${team.name} satisfies the simplified salary matching rule with ${formatMoney(outgoingSalary)} outgoing and ${formatMoney(incomingSalary)} incoming.`,
      );
    }

    if (postPayroll >= team.firstApron && team.payroll < team.firstApron) {
      capWarnings.push(`${team.name} would cross the first apron after the trade.`);
    }

    if (postPayroll >= team.secondApron && team.payroll < team.secondApron) {
      capWarnings.push(`${team.name} would cross the second apron after the trade.`);
    }

    if (postPayroll >= team.secondApron) {
      capWarnings.push(`${team.name} projects above the second apron at ${formatMoney(postPayroll)}.`);
    } else if (postPayroll >= team.luxuryTaxLine) {
      capWarnings.push(`${team.name} projects as a ${teamStatus(team, postPayroll)} team at ${formatMoney(postPayroll)}.`);
    }
  }

  const teamAValue = teamAOutgoing.reduce((total, player) => total + player.valueScore, 0);
  const teamBValue = teamBOutgoing.reduce((total, player) => total + player.valueScore, 0);
  const valueGap = Math.abs(teamAValue - teamBValue);

  if (valueGap >= 15) {
    capWarnings.push("RosterEdge flags a fairness warning because the player value gap is large. Draft compensation may be required.");
    suggestedFixes.push("This trade may require draft compensation because the value gap is large.");
  }

  const result: TradeValidationResult = {
    isValid: !failed,
    status: failed ? "Failed" : capWarnings.length ? "Warning" : "Passed",
    reasons: failed
      ? reasons
      : [
          `Trade Passed: Both teams meet the simplified salary-matching rules. ${teamA.name} changes payroll by ${formatMoney(summaries[0].incomingSalary - summaries[0].outgoingSalary)} and ${teamB.name} changes payroll by ${formatMoney(summaries[1].incomingSalary - summaries[1].outgoingSalary)}.`,
          ...reasons,
        ],
    salarySummary: summaries.map(({ team, outgoingSalary, incomingSalary }) => ({
      teamId: team.id,
      outgoingSalary,
      incomingSalary,
      netChange: incomingSalary - outgoingSalary,
    })),
    capWarnings,
    suggestedFixes: Array.from(new Set(suggestedFixes)),
  };

  return result;
}
