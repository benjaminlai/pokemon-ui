import React, { useState } from 'react';
import { useLazyQuery } from '@apollo/client';
import { GET_POKEMON_BY_NAME, GET_POKEMON_BY_NUMBER } from '../graphql/queries';
import {
  PokemonQueryResponse,
  PokemonByNameQueryVars,
  PokemonByNumberQueryVars,
} from '../types/pokemon';
import PokemonCard from './PokemonCard';
import SearchForm from './SearchForm';
import './Pokedex.css';

const Pokedex: React.FC = () => {
  const [searchType, setSearchType] = useState<'name' | 'number'>('name');
  const [searchValue, setSearchValue] = useState('');

  const [
    getPokemonByName,
    { data: nameData, loading: nameLoading, error: nameError },
  ] = useLazyQuery<PokemonQueryResponse, PokemonByNameQueryVars>(
    GET_POKEMON_BY_NAME
  );

  const [
    getPokemonByNumber,
    { data: numberData, loading: numberLoading, error: numberError },
  ] = useLazyQuery<PokemonQueryResponse, PokemonByNumberQueryVars>(
    GET_POKEMON_BY_NUMBER
  );

  const handleSearch = (value: string) => {
    setSearchValue(value);

    if (!value.trim()) return;

    if (searchType === 'name') {
      getPokemonByName({ variables: { name: value.toLowerCase() } });
    } else {
      const number = parseInt(value);
      if (!isNaN(number)) {
        getPokemonByNumber({ variables: { number } });
      }
    }
  };

  const currentData = searchType === 'name' ? nameData : numberData;
  const currentLoading = searchType === 'name' ? nameLoading : numberLoading;
  const currentError = searchType === 'name' ? nameError : numberError;

  return (
    <div className="pokedex">
      <SearchForm
        searchType={searchType}
        onSearchTypeChange={setSearchType}
        onSearch={handleSearch}
        value={searchValue}
        onChange={setSearchValue}
      />

      <div className="pokedex-content">
        {currentLoading && (
          <div className="loading">
            <div className="spinner"></div>
            <p>Searching for Pokémon...</p>
          </div>
        )}

        {currentError && (
          <div className="error">
            <p>Error: {currentError.message}</p>
          </div>
        )}

        {currentData?.pokemon && <PokemonCard pokemon={currentData.pokemon} />}

        {currentData &&
          !currentData.pokemon &&
          searchValue &&
          !currentLoading && (
            <div className="not-found">
              <p>
                No Pokémon found with{' '}
                {searchType === 'name' ? 'name' : 'number'} "{searchValue}"
              </p>
            </div>
          )}

        {!searchValue && !currentLoading && (
          <div className="welcome">
            <h2>Welcome to the Pokédex!</h2>
            <p>Search for a Pokémon by name or number to get started.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Pokedex;
