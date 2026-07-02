import type { Player, Rotation, Team } from "@/types";

const positions = ["PG", "SG", "SF", "PF", "C"] as const;

export function buildRotation(_team: Team, updatedRoster: Player[]): Rotation {
  const available = [...updatedRoster].sort((a, b) => b.valueScore - a.valueScore);
  const used = new Set<string>();
  const starters = Object.fromEntries(positions.map((position) => [position, null])) as Rotation["starters"];

  for (const position of positions) {
    const positionFit = available.find((player) => !used.has(player.id) && player.position.includes(position));
    const fallback = available.find((player) => !used.has(player.id));
    const starter = positionFit ?? fallback ?? null;

    starters[position] = starter;
    if (starter) {
      used.add(starter.id);
    }
  }

  const bench = available.filter((player) => !used.has(player.id)).slice(0, 7);

  return { starters, bench };
}

export function buildPostTradeRoster(team: Team, currentRoster: Player[], outgoing: Player[], incoming: Player[]) {
  const outgoingIds = new Set(outgoing.map((player) => player.id));

  return [
    ...currentRoster.filter((player) => !outgoingIds.has(player.id)),
    ...incoming.map((player) => ({ ...player, teamId: team.id })),
  ].sort((a, b) => b.valueScore - a.valueScore);
}
