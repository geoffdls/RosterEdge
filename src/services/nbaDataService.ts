import { players } from "@/data/players";
import { teams } from "@/data/teams";

export function getTeams() {
  return teams;
}

export function getPlayersByTeam(teamId: string) {
  return players.filter((player) => player.teamId === teamId);
}

export function getPlayerStats(playerId: string) {
  return players.find((player) => player.id === playerId) ?? null;
}

// Replace this layer with a live NBA stats provider later. The UI and analysis
// libraries depend on these functions instead of direct API calls.
export function getAllPlayers() {
  return players;
}
