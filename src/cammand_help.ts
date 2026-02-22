
import type {State } from "./state.js";
export async function commandHelp(state: State, ...args: string[]): Promise<void> {
  console.log("Welcome to the Pokedex!");
  console.log("Usage:\n");
  for (const key in state.commands) {
    console.log(`${key}: ${state.commands[key].description}`);
  }
}

