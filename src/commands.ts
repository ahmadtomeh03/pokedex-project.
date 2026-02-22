import { commandCatch } from "./command_catch.js";
import { commandExplore } from "./command_explore.js";
import { commandExit } from "./command_exit.js";
import { commandHelp } from "./cammand_help.js";
import { commandMap } from "./command_map.js";
import {commandInspect} from "./command_inspect.js";
import { commandMapBack } from "./command_mapb.js";
import type { CLICommand } from "./state.js";
import { commandPokedex } from "./command_pokedex.js";

export function getCommands(): Record<string, CLICommand> {
  return {
    exit: {
      name: "exit",
      description: "Exits the pokedex",
      callback: commandExit,
    },
    help: {
      name: "help",
      description: "Displays a help message",
      callback: commandHelp,
    },
    map: {
      name: "map",
      description: "Shows next 20 locations",
      callback: commandMap,
    },
    mapb: {
      name: "mapb",
      description: "Shows previous 20 locations",
      callback: commandMapBack,
    },
explore: {
  name: "explore",
  description: "Shows all Pokemon in a location",
  callback: commandExplore,
},
catch: {
      name: "catch",
      description: "Catch a Pokemon",
      callback: commandCatch,
    },
inspect: {
  name: "inspect",
  description: "Shows details of a caught Pokemon",
  callback: commandInspect,
},pokedex: {
      name: "pokedex",
      description: "See all the pokemon you've caught",
      callback: commandPokedex,
    },
  };
}
