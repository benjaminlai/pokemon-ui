export interface PokemonStats {
  hp: number;
  attack: number;
  defense: number;
  specialAttack: number;
  specialDefense: number;
  speed: number;
}

export interface Pokemon {
  id: string;
  name: string;
  number: number;
  types: string[];
  image: string;
  height: number;
  weight: number;
  description: string;
  abilities: string[];
  stats: PokemonStats;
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
