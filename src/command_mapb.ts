import type { State } from "./state.js";

export async function commandMapBack(state: State): Promise<void> {
  if (!state.prevLocationsURL) {
    console.log("you're on the first page");
    return;
  }

  try {
    const data = await state.pokeapi.fetchLocations(state.prevLocationsURL);

    data.results.forEach(loc => console.log(loc.name));

    state.nextLocationsURL = data.next;
    state.prevLocationsURL = data.previous;
  } catch (err) {
    console.error("Error fetching locations:", err);
  }
}
