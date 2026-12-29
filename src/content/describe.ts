import type { Team } from "./types";

const words = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];

export function inWords(count: number): string {
  return words[count] ?? String(count);
}

export function describeTeam(team: Team): string {
  if (team.kind === "team") return `In a team of ${inWords(team.people)}`;
  if (team.aiAssistant === "yes") return "On my own, with an AI coding assistant";
  if (team.aiAssistant === "a little") return "On my own, with a little help from an AI coding assistant";
  return "On my own";
}
