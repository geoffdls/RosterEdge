import { teamNeeds } from "@/data/teamNeeds";
import type { FitAnalysis, Player, Team } from "@/types";
import { formatMoney } from "@/lib/formatters";

function clampScore(score: number) {
  return Math.max(0, Math.min(100, Math.round(score)));
}

function normalize(value: number, min: number, max: number) {
  return Math.max(0, Math.min(1, (value - min) / (max - min)));
}

function labelFor(score: number): FitAnalysis["fitLabel"] {
  if (score >= 90) return "Elite Fit";
  if (score >= 80) return "Strong Fit";
  if (score >= 65) return "Solid Fit";
  if (score >= 50) return "Questionable Fit";
  return "Poor Fit";
}

export function getPlayerBadges(player: Player) {
  const badges: string[] = [];

  if (player.trueShootingPercentage && player.trueShootingPercentage >= 60) badges.push("Efficient Scorer");
  if (player.pointsPerGame >= 20) badges.push("Primary Scorer");
  if (player.usageRate && player.usageRate >= 27) badges.push("High-Usage Creator");
  if (player.threePointPercentage >= 38) badges.push("Floor Spacer");
  if (player.assistsPerGame >= 5) badges.push("Playmaker");
  if (player.defensiveRating && player.defensiveRating <= 112) badges.push("Plus Defender");
  if (player.salary >= 35000000) badges.push("Salary Risk");
  if (player.age <= 24 && player.valueScore >= 75) badges.push("Young Asset");

  return badges.length ? badges : ["Role Fit"];
}

export function getNeedsAddressed(player: Player, team: Team) {
  const addressed: string[] = [];

  if ((player.position.includes("SF") || player.position.includes("SG")) && (player.defensiveRating ?? 120) <= 112.5) {
    addressed.push("Wing defense");
  }

  if (player.pointsPerGame >= 18) addressed.push("Secondary scoring");
  if (player.threePointPercentage >= 38) addressed.push("Shooting");
  if (player.assistsPerGame >= 5) addressed.push("Playmaking");
  if (player.reboundsPerGame >= 7) addressed.push("Rebounding");
  if (player.position.includes("C") && (player.defensiveRating ?? 120) <= 111) addressed.push("Rim protection");
  if (player.age <= 24 && player.salary <= 10000000) addressed.push("Timeline value");
  if (player.salary <= 12000000 && player.valueScore >= 70) addressed.push("Salary flexibility");

  return addressed.filter((need) => team.needs.some((teamNeed) => teamNeed.toLowerCase().includes(need.toLowerCase().split(" ")[0])) || addressed.length <= 3);
}

export function calculateFitScore(player: Player, newTeam: Team, currentRoster: Player[]): FitAnalysis {
  const needs = teamNeeds.find((teamNeed) => teamNeed.teamId === newTeam.id)?.needs;
  const addressed = getNeedsAddressed(player, newTeam);
  const averageUsage = currentRoster.length
    ? currentRoster.reduce((sum, rosterPlayer) => sum + (rosterPlayer.usageRate ?? 18), 0) / currentRoster.length
    : 19;

  const positionalNeed =
    player.position.includes("SF") || player.position.includes("SG")
      ? needs?.wingDefense ?? 5
      : player.position.includes("C")
        ? Math.max(needs?.rimProtection ?? 5, needs?.rebounding ?? 5)
        : needs?.playmaking ?? 5;
  const needMatch = Math.min(100, positionalNeed * 8 + addressed.length * 8);
  const scoringFit = clampScore(normalize(player.pointsPerGame, 6, 28) * 70 + (needs?.secondaryScoring ?? 5) * 3);
  const shootingFit = clampScore(normalize(player.threePointPercentage, 28, 43) * 90 + (needs?.shooting ?? 5));
  const defensiveFit = clampScore((1 - normalize(player.defensiveRating ?? 116, 108, 120)) * 80 + (needs?.wingDefense ?? 5) * 2);
  const playmakingFit = clampScore(normalize(player.assistsPerGame, 1, 8) * 80 + (needs?.playmaking ?? 5) * 2);
  const usageCompatibility = clampScore(100 - Math.abs((player.usageRate ?? 19) - averageUsage) * 4);
  const contractFit = clampScore(player.valueScore - player.salary / 1500000 + (needs?.salaryFlexibility ?? 5) * 2);
  const timelineFit = clampScore(player.age <= 28 ? 88 : player.age <= 32 ? 72 : 54);

  const fitScore = clampScore(
    needMatch * 0.25 +
      scoringFit * 0.2 +
      defensiveFit * 0.15 +
      shootingFit * 0.15 +
      usageCompatibility * 0.1 +
      contractFit * 0.1 +
      timelineFit * 0.05,
  );

  const strengths = [
    player.pointsPerGame >= 20 ? "Adds high-end shot creation" : "Adds usable scoring depth",
    player.threePointPercentage >= 38 ? "Improves spacing and lineup balance" : "Can contribute without needing every action",
    (player.defensiveRating ?? 120) <= 112 ? "Raises defensive versatility" : "Provides offensive value despite defensive questions",
  ];

  const concerns = [
    player.salary >= 35000000 ? `Major salary commitment at ${formatMoney(player.salary)}` : "",
    (player.usageRate ?? 18) >= 28 ? "Needs enough touches to preserve offensive value" : "",
    player.threePointPercentage < 35 ? "Spacing impact is not automatic" : "",
    player.age >= 34 ? "Timeline risk for a long playoff window" : "",
  ].filter(Boolean);

  return {
    playerId: player.id,
    newTeamId: newTeam.id,
    fitScore,
    fitLabel: labelFor(fitScore),
    strengths,
    concerns: concerns.length ? concerns : ["No major model concerns for the projected role."],
    addresses: addressed,
    analyticsSummary: {
      scoringFit,
      shootingFit,
      defensiveFit,
      playmakingFit,
      contractFit,
      timelineFit,
    },
    summary: `${player.name} to the ${newTeam.name}: ${fitScore}/100 - ${labelFor(fitScore)}. RosterEdge projects this move around ${addressed.slice(0, 3).join(", ").toLowerCase() || "role balance"} with ${player.role.toLowerCase()}-level value.`,
  };
}
