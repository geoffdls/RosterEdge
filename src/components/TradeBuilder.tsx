"use client";

import { useMemo, useState } from "react";
import { AnalystSummaryCard } from "@/components/AnalystSummaryCard";
import { FitAnalysisCard } from "@/components/FitAnalysisCard";
import { PlayerAnalyticsCard } from "@/components/PlayerAnalyticsCard";
import { RotationPreview } from "@/components/RotationPreview";
import { SelectedTradeSummary } from "@/components/SelectedTradeSummary";
import { SuggestedFixesCard } from "@/components/SuggestedFixesCard";
import { TeamNeedsCard } from "@/components/TeamNeedsCard";
import { TeamTradePanel } from "@/components/TeamTradePanel";
import { TradeValidationCard } from "@/components/TradeValidationCard";
import { TradeWinnerCard } from "@/components/TradeWinnerCard";
import { calculateFitScore } from "@/lib/fitAnalysis";
import { generateAnalystSummary } from "@/lib/analystSummary";
import { buildPostTradeRoster, buildRotation } from "@/lib/rotationBuilder";
import { calculateTradeWinner } from "@/lib/tradeValue";
import { validateTrade } from "@/lib/tradeValidation";
import { getPlayersByTeam, getTeams } from "@/services/nbaDataService";
import type { FitAnalysis, Player, Rotation, Team, TradeValidationResult, TradeWinnerResult } from "@/types";

type AnalysisState = {
  validation: TradeValidationResult;
  fits: FitAnalysis[];
  winner: TradeWinnerResult;
  updatedRosters: Record<string, Player[]>;
  rotations: Record<string, Rotation>;
  analystSummary: string;
  involvedPlayers: Player[];
};

function uniquePlayers(players: Player[]) {
  const seen = new Set<string>();
  return players.filter((player) => {
    if (seen.has(player.id)) {
      return false;
    }

    seen.add(player.id);
    return true;
  });
}

export function TradeBuilder() {
  const allTeams = useMemo(() => getTeams(), []);
  const [teamAId, setTeamAId] = useState("lal");
  const [teamBId, setTeamBId] = useState("bos");
  const [teamAOutgoingIds, setTeamAOutgoingIds] = useState<string[]>([]);
  const [teamBOutgoingIds, setTeamBOutgoingIds] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [analysis, setAnalysis] = useState<AnalysisState | null>(null);

  const teamA = allTeams.find((team) => team.id === teamAId) ?? allTeams[0];
  const teamB = allTeams.find((team) => team.id === teamBId) ?? allTeams[1];
  const teamAPlayers = useMemo(() => getPlayersByTeam(teamA.id).sort((a, b) => b.valueScore - a.valueScore), [teamA.id]);
  const teamBPlayers = useMemo(() => getPlayersByTeam(teamB.id).sort((a, b) => b.valueScore - a.valueScore), [teamB.id]);
  const teamAOutgoing = teamAPlayers.filter((player) => teamAOutgoingIds.includes(player.id));
  const teamBOutgoing = teamBPlayers.filter((player) => teamBOutgoingIds.includes(player.id));

  function clearAnalysis() {
    setAnalysis(null);
    setError("");
  }

  function togglePlayer(teamId: string, player: Player) {
    clearAnalysis();
    const setter = teamId === teamA.id ? setTeamAOutgoingIds : setTeamBOutgoingIds;
    setter((current) => (current.includes(player.id) ? current.filter((id) => id !== player.id) : [...current, player.id]));
  }

  function removePlayer(teamId: string, player: Player) {
    clearAnalysis();
    if (teamId === teamA.id) {
      setTeamAOutgoingIds((current) => current.filter((id) => id !== player.id));
    } else {
      setTeamBOutgoingIds((current) => current.filter((id) => id !== player.id));
    }
  }

  function analyzeTrade(currentTeamA: Team, currentTeamB: Team, currentAOutgoing: Player[], currentBOutgoing: Player[]) {
    if (!currentTeamA || !currentTeamB) {
      setError("Select two teams before running a trade.");
      return;
    }

    if (currentTeamA.id === currentTeamB.id) {
      setError("Choose two different teams for a two-team trade.");
      return;
    }

    if (!currentAOutgoing.length && !currentBOutgoing.length) {
      setError("Select at least one player to move before running the analysis.");
      return;
    }

    const outgoingByTeam = {
      [currentTeamA.id]: currentAOutgoing,
      [currentTeamB.id]: currentBOutgoing,
    };
    const validation = validateTrade({ teams: [currentTeamA, currentTeamB], outgoingByTeam });
    const currentTeamARoster = getPlayersByTeam(currentTeamA.id).filter((player) => !currentAOutgoing.some((outgoing) => outgoing.id === player.id));
    const currentTeamBRoster = getPlayersByTeam(currentTeamB.id).filter((player) => !currentBOutgoing.some((outgoing) => outgoing.id === player.id));
    const teamAIncoming = currentBOutgoing;
    const teamBIncoming = currentAOutgoing;
    const fits = [
      ...teamAIncoming.map((player) => calculateFitScore(player, currentTeamA, currentTeamARoster)),
      ...teamBIncoming.map((player) => calculateFitScore(player, currentTeamB, currentTeamBRoster)),
    ];
    const winner = calculateTradeWinner(currentTeamA, currentTeamB, teamAIncoming, teamBIncoming, currentAOutgoing, currentBOutgoing, fits);
    const updatedA = buildPostTradeRoster(currentTeamA, getPlayersByTeam(currentTeamA.id), currentAOutgoing, teamAIncoming);
    const updatedB = buildPostTradeRoster(currentTeamB, getPlayersByTeam(currentTeamB.id), currentBOutgoing, teamBIncoming);
    const rotations = {
      [currentTeamA.id]: buildRotation(currentTeamA, updatedA),
      [currentTeamB.id]: buildRotation(currentTeamB, updatedB),
    };
    const updatedRosters = {
      [currentTeamA.id]: updatedA,
      [currentTeamB.id]: updatedB,
    };
    const analystSummary = generateAnalystSummary([currentTeamA, currentTeamB], outgoingByTeam, validation, fits, winner);

    setError("");
    setAnalysis({
      validation,
      fits,
      winner,
      updatedRosters,
      rotations,
      analystSummary,
      involvedPlayers: uniquePlayers([...currentAOutgoing, ...currentBOutgoing]),
    });
  }

  function runCurrentTrade() {
    analyzeTrade(teamA, teamB, teamAOutgoing, teamBOutgoing);
  }

  function loadDemoTrade() {
    const lakers = allTeams.find((team) => team.id === "lal");
    const celtics = allTeams.find((team) => team.id === "bos");
    const reaves = getPlayersByTeam("lal").find((player) => player.id === "austin-reaves");
    const brown = getPlayersByTeam("bos").find((player) => player.id === "jaylen-brown");

    if (!lakers || !celtics || !reaves || !brown) {
      setError("Demo trade data is unavailable.");
      return;
    }

    setTeamAId(lakers.id);
    setTeamBId(celtics.id);
    setTeamAOutgoingIds([reaves.id]);
    setTeamBOutgoingIds([brown.id]);
    analyzeTrade(lakers, celtics, [reaves], [brown]);
  }

  return (
    <section id="trade-machine" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-lg border border-white/10 bg-[#0b111d] p-4 shadow-2xl shadow-black/30 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.24em] text-cyan-200/80">Trade Builder</div>
            <h2 className="mt-2 text-3xl font-black text-white">Build and test a two-team NBA trade</h2>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">
              Select two teams, choose outgoing players from either roster, then run the RosterEdge analysis engine.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={loadDemoTrade}
              className="rounded-lg border border-cyan-300/30 bg-cyan-300/10 px-4 py-3 text-sm font-bold text-cyan-100 transition hover:bg-cyan-300/15"
            >
              Load Demo Trade: Austin Reaves for Jaylen Brown
            </button>
            <button
              type="button"
              onClick={runCurrentTrade}
              className="rounded-lg bg-cyan-300 px-4 py-3 text-sm font-black text-slate-950 transition hover:bg-cyan-200"
            >
              Run Trade Analysis
            </button>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <label className="block">
            <span className="text-sm font-semibold text-slate-300">Team A</span>
            <select
              value={teamAId}
              onChange={(event) => {
                setTeamAId(event.target.value);
                setTeamAOutgoingIds([]);
                clearAnalysis();
              }}
              className="mt-2 w-full rounded-lg border border-white/10 bg-slate-950 px-3 py-3 text-sm text-white outline-none transition focus:border-cyan-300"
            >
              {allTeams.map((team) => <option key={team.id} value={team.id}>{team.name}</option>)}
            </select>
          </label>
          <label className="block">
            <span className="text-sm font-semibold text-slate-300">Team B</span>
            <select
              value={teamBId}
              onChange={(event) => {
                setTeamBId(event.target.value);
                setTeamBOutgoingIds([]);
                clearAnalysis();
              }}
              className="mt-2 w-full rounded-lg border border-white/10 bg-slate-950 px-3 py-3 text-sm text-white outline-none transition focus:border-cyan-300"
            >
              {allTeams.map((team) => <option key={team.id} value={team.id}>{team.name}</option>)}
            </select>
          </label>
        </div>

        {error && (
          <div className="mt-5 rounded-lg border border-rose-300/20 bg-rose-400/10 p-4 text-sm font-semibold text-rose-100">
            {error}
          </div>
        )}

        <div className="mt-6 grid gap-5 xl:grid-cols-2">
          <TeamTradePanel
            label="Team A sends"
            team={teamA}
            players={teamAPlayers}
            selectedPlayers={teamAOutgoing}
            onTogglePlayer={(player) => togglePlayer(teamA.id, player)}
          />
          <TeamTradePanel
            label="Team B sends"
            team={teamB}
            players={teamBPlayers}
            selectedPlayers={teamBOutgoing}
            onTogglePlayer={(player) => togglePlayer(teamB.id, player)}
          />
        </div>

        <div className="mt-6">
          <SelectedTradeSummary
            teamA={teamA}
            teamB={teamB}
            teamAOutgoing={teamAOutgoing}
            teamBOutgoing={teamBOutgoing}
            onRemove={removePlayer}
          />
        </div>
      </div>

      {analysis && (
        <div id="analysis" className="mt-8 grid gap-6">
          <TradeValidationCard result={analysis.validation} teams={[teamA, teamB]} />
          <SuggestedFixesCard fixes={analysis.validation.suggestedFixes} />
          <AnalystSummaryCard summary={analysis.analystSummary} />

          <div className="grid gap-6">
            {analysis.fits.map((fit) => {
              const player = analysis.involvedPlayers.find((item) => item.id === fit.playerId);
              const receivingTeam = [teamA, teamB].find((team) => team.id === fit.newTeamId);

              if (!player || !receivingTeam) {
                return null;
              }

              return <FitAnalysisCard key={`${fit.playerId}-${fit.newTeamId}`} fit={fit} player={player} team={receivingTeam} />;
            })}
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <TeamNeedsCard team={teamA} fits={analysis.fits.filter((fit) => fit.newTeamId === teamA.id)} />
            <TeamNeedsCard team={teamB} fits={analysis.fits.filter((fit) => fit.newTeamId === teamB.id)} />
          </div>

          <TradeWinnerCard result={analysis.winner} teams={[teamA, teamB]} />

          <div className="grid gap-6 xl:grid-cols-2">
            <RotationPreview team={teamA} roster={analysis.updatedRosters[teamA.id]} rotation={analysis.rotations[teamA.id]} />
            <RotationPreview team={teamB} roster={analysis.updatedRosters[teamB.id]} rotation={analysis.rotations[teamB.id]} />
          </div>

          <section className="rounded-lg border border-white/10 bg-[#0b111d] p-5">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="text-xs font-bold uppercase tracking-[0.24em] text-cyan-200/80">Player Analytics</div>
                <h3 className="mt-2 text-2xl font-black text-white">Players Involved</h3>
              </div>
              <span className="text-sm text-slate-400">{analysis.involvedPlayers.length} player cards</span>
            </div>
            <div className="mt-5 grid gap-4 lg:grid-cols-2">
              {analysis.involvedPlayers.map((player) => <PlayerAnalyticsCard key={player.id} player={player} />)}
            </div>
          </section>
        </div>
      )}
    </section>
  );
}
