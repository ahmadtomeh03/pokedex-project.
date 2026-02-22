import { Cache } from "./pokecache.js";
export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  private cache: Cache;

  constructor(cacheInterval: number = 60000) {
    this.cache = new Cache(cacheInterval);
  }

 closeCache() {
    this.cache.stopReapLoop();
  }
  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url = pageURL ?? `${PokeAPI.baseURL}/location-area`;
    const cached = this.cache.get<ShallowLocations>(url);
    if (cached) {
      console.log("Cache hit:", url);
      return cached;
    }

    const response = await fetch(url);
    const data: ShallowLocations = await response.json();
    this.cache.add(url, data);
    return data;
  }

async fetchPokemon(name: string): Promise<Pokemon> {
    const url = `${PokeAPI.baseURL}/pokemon/${name}`;
    const cached = this.cache.get(url);
    if (cached) return cached as Pokemon;

    const res = await fetch(url);
    if (!res.ok) throw new Error("Pokemon not found");
    const data = await res.json();
    this.cache.add(url, data);
    return data;
  }

  async fetchLocation(name: string): Promise<Location> {
    const url = `${PokeAPI.baseURL}/location-area/${name}`;
    const cached = this.cache.get<Location>(url);
    if (cached) return cached;

    const res = await fetch(url);
    const data: Location = await res.json();
    this.cache.add(url, data);
    return data;
  }
}

export type ShallowLocations = {
  count: number;
  next: string | null;
  previous: string | null;
  results: {
    name: string;
    url: string;
  }[];
};

export type Location = {
  id: number;
  name: string;
  pokemon_encounters: {
    pokemon: {
      name: string;
      url: string;
    };
  }[];
};

export type Pokemon = {
  id: number;
  name: string;
  base_experience: number;
  height: number;
  weight: number;
  stats: {
    base_stat: number;
    stat: {
      name: string;
    };
  }[];
  types: {
    type: {
      name: string;
    };
  }[];
};
