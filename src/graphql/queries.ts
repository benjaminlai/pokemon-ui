import { gql } from '@apollo/client';
import {
  PokemonQueryResponse,
  PokemonByNameQueryVars,
  PokemonByNumberQueryVars,
  VersionQueryResponse,
} from '../types/pokemon';

export const GET_POKEMON_BY_NAME = gql`
  query GetPokemonByName($name: String!) {
    pokemon(name: $name) {
      id
      name
      number
      types
      image
      height
      weight
      description
      abilities
      stats {
        hp
        attack
        defense
        specialAttack
        specialDefense
        speed
      }
    }
  }
`;

export const GET_POKEMON_BY_NUMBER = gql`
  query GetPokemonByNumber($number: Int!) {
    pokemon(number: $number) {
      id
      name
      number
      types
      image
      height
      weight
      description
      abilities
      stats {
        hp
        attack
        defense
        specialAttack
        specialDefense
        speed
      }
    }
  }
`;

export const GET_VERSION = gql`
  query GetVersion {
    version
  }
`;

export type {
  PokemonQueryResponse,
  PokemonByNameQueryVars,
  PokemonByNumberQueryVars,
  VersionQueryResponse,
};
