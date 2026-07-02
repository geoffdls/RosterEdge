import type { Player } from "@/types";

export function formatMoney(value: number) {
  const sign = value < 0 ? "-" : "";
  const absolute = Math.abs(value);

  if (absolute >= 1000000) {
    return `${sign}$${(absolute / 1000000).toFixed(1)}M`;
  }

  return `${sign}$${absolute.toLocaleString()}`;
}

export function formatPercent(value?: number) {
  if (value === undefined || Number.isNaN(value)) {
    return "Data unavailable";
  }

  return `${value.toFixed(1)}%`;
}

export function sumSalary(players: Player[]) {
  return players.reduce((total, player) => total + player.salary, 0);
}

export function average(numbers: number[]) {
  if (!numbers.length) {
    return 0;
  }

  return numbers.reduce((sum, value) => sum + value, 0) / numbers.length;
}
