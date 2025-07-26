import React from 'react';
import { Pokemon } from '../types/pokemon';
import './PokemonCard.css';

interface PokemonCardProps {
  pokemon: Pokemon;
}

const PokemonCard: React.FC<PokemonCardProps> = ({ pokemon }) => {
  const getTypeColor = (type: string): string => {
    const typeColors: { [key: string]: string } = {
      normal: '#A8A878',
      fire: '#F08030',
      water: '#6890F0',
      electric: '#F8D030',
      grass: '#78C850',
      ice: '#98D8D8',
      fighting: '#C03028',
      poison: '#A040A0',
      ground: '#E0C068',
      flying: '#A890F0',
      psychic: '#F85888',
      bug: '#A8B820',
      rock: '#B8A038',
      ghost: '#705898',
      dragon: '#7038F8',
      dark: '#705848',
      steel: '#B8B8D0',
      fairy: '#EE99AC',
    };
    return typeColors[type.toLowerCase()] || '#777';
  };

  return (
    <div className="pokemon-card">
      <div className="pokemon-header">
        <h2 className="pokemon-name">{pokemon.name}</h2>
        <span className="pokemon-number">
          #{pokemon.number.toString().padStart(3, '0')}
        </span>
      </div>

      <div className="pokemon-image-container">
        <img
          src={pokemon.image}
          alt={pokemon.name}
          className="pokemon-image"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = 'https://via.placeholder.com/200x200?text=Pokemon';
          }}
        />
      </div>

      <div className="pokemon-types">
        {pokemon.types.map((type, index) => (
          <span
            key={index}
            className="type-badge"
            style={{ backgroundColor: getTypeColor(type) }}
          >
            {type}
          </span>
        ))}
      </div>

      <div className="pokemon-info">
        <div className="info-row">
          <span className="info-label">Height:</span>
          <span className="info-value">{pokemon.height / 10}m</span>
        </div>
        <div className="info-row">
          <span className="info-label">Weight:</span>
          <span className="info-value">{pokemon.weight / 10}kg</span>
        </div>
        <div className="info-row">
          <span className="info-label">Abilities:</span>
          <span className="info-value">{pokemon.abilities.join(', ')}</span>
        </div>
      </div>

      {pokemon.description && (
        <div className="pokemon-description">
          <p>{pokemon.description}</p>
        </div>
      )}

      <div className="pokemon-stats">
        <h3>Base Stats</h3>
        <div className="stats-grid">
          <div className="stat-item">
            <span className="stat-label">HP</span>
            <div className="stat-bar">
              <div
                className="stat-fill"
                style={{ width: `${(pokemon.stats.hp / 255) * 100}%` }}
              ></div>
            </div>
            <span className="stat-value">{pokemon.stats.hp}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Attack</span>
            <div className="stat-bar">
              <div
                className="stat-fill"
                style={{ width: `${(pokemon.stats.attack / 255) * 100}%` }}
              ></div>
            </div>
            <span className="stat-value">{pokemon.stats.attack}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Defense</span>
            <div className="stat-bar">
              <div
                className="stat-fill"
                style={{ width: `${(pokemon.stats.defense / 255) * 100}%` }}
              ></div>
            </div>
            <span className="stat-value">{pokemon.stats.defense}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Sp. Atk</span>
            <div className="stat-bar">
              <div
                className="stat-fill"
                style={{
                  width: `${(pokemon.stats.specialAttack / 255) * 100}%`,
                }}
              ></div>
            </div>
            <span className="stat-value">{pokemon.stats.specialAttack}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Sp. Def</span>
            <div className="stat-bar">
              <div
                className="stat-fill"
                style={{
                  width: `${(pokemon.stats.specialDefense / 255) * 100}%`,
                }}
              ></div>
            </div>
            <span className="stat-value">{pokemon.stats.specialDefense}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Speed</span>
            <div className="stat-bar">
              <div
                className="stat-fill"
                style={{ width: `${(pokemon.stats.speed / 255) * 100}%` }}
              ></div>
            </div>
            <span className="stat-value">{pokemon.stats.speed}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PokemonCard;
