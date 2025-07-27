export interface PokemonSprites {
  frontShiny: string;
  frontDefault: string;
  backShiny: string;
}

export interface Pokemon {
  id: string;
  name: string;
  baseExperience: number;
  order: number;
  weight: number;
  sprites: PokemonSprites;
}

export interface PokemonQueryResponse {
  pokemon: Pokemon | null;
}

export interface PokemonByNameQueryVars {
  name: string;
}

export interface PokemonByNumberQueryVars {
  number: number;
}

export interface VersionQueryResponse {
  version: string;
}
