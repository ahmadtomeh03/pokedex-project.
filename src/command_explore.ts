import type { State } from "./state.js";

export async function commandExplore(state: State, ...args: string[]): Promise<void> {
  const areaName = args[0]; 
  if (!areaName) {
    console.log("Please provide a location area name.");
    return;
  }

  console.log(`Exploring ${areaName}...`);

  try {
    const data = await state.pokeapi.fetchLocation(areaName); 
    console.log("Found Pokemon:");
    data.pokemon_encounters.forEach(p => console.log(` - ${p.pokemon.name}`));
  } catch (err) {
    console.error("Error exploring location:", err);
  }
}
