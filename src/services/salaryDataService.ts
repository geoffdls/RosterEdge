import { contracts } from "@/data/contracts";
import { teams } from "@/data/teams";

export function getContractsByTeam(teamId: string) {
  return contracts.filter((contract) => contract.teamId === teamId);
}

export function getTeamCapSheet(teamId: string) {
  return teams.find((team) => team.id === teamId) ?? null;
}

// A live salary/cap API can be connected here later. Do not scrape paid salary
// sites; keep source-specific adapters behind this service boundary.
export function getApronStatus(teamId: string) {
  const team = getTeamCapSheet(teamId);

  if (!team) {
    return "Data unavailable";
  }

  if (team.payroll >= team.secondApron) {
    return "Above second apron";
  }

  if (team.payroll >= team.firstApron) {
    return "Above first apron";
  }

  if (team.payroll >= team.luxuryTaxLine) {
    return "Tax team";
  }

  return "Below tax";
}
