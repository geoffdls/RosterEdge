import { players } from "@/data/players";

export const contracts = players.map((player) => ({
  playerId: player.id,
  teamId: player.teamId,
  salary: player.salary,
  yearsRemaining: player.contractYearsRemaining,
}));
