import type { State } from "./state.js";

export async function commandCatch(state: State, pokemonName?: string): Promise<void> {
  if (!pokemonName) {
    console.log("You need to specify a Pokemon to catch!");
    return;
  }

  console.log(`Throwing a Pokeball at ${pokemonName}...`);

  try {
    
    const pokemon = await state.pokeapi.fetchPokemon(pokemonName.toLowerCase());

    
    const chance = Math.max(0.1, 1 - pokemon.base_experience / 300); 
    const roll = Math.random();

    if (roll < chance) {
     
      state.pokedex[pokemon.name] = pokemon;
      console.log(`${pokemon.name} was caught!`);
    } else {
      console.log(`${pokemon.name} escaped!`);
    }
  } catch (err) {
    console.log(`Could not find Pokemon: ${pokemonName}`);
  }
}
