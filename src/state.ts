import { getCommands } from "./commands.js";
import { PokeAPI } from "./pokeapi.js";
import { createInterface, type Interface } from "readline";

export type CLICommand = {
  name: string;
  description: string;
 callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
  rl: Interface;
  commands: Record<string, CLICommand>;
  pokeapi: PokeAPI;
  nextLocationsURL: string | null;
  prevLocationsURL: string | null;
pokedex: Record<string, Pokemon>
};

export function initState(): State {
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
  });

  const pokeapi = new PokeAPI();
  const commands = getCommands();

  return {
    rl,
    commands,
    pokeapi,
    nextLocationsURL: null,
    prevLocationsURL: null,
pokedex: {},
  };
}
export type Pokemon = {
  id: number;
  name: string;
  base_experience: number;
  height: number;
  weight: number;
  stats: {
    base_stat: number;
    stat: { name: string };
  }[];
  types: { type: { name: string } }[];
};
