import React from 'react';
import { Pokemon } from '../types/pokemon';
import './PokemonCard.css';

interface PokemonCardProps {
  pokemon: Pokemon;
}

const PokemonCard: React.FC<PokemonCardProps> = ({ pokemon }) => {
  return (
    <div className="pokemon-card">
      <div className="pokemon-header">
        <h2 className="pokemon-name">{pokemon.name}</h2>
        <span className="pokemon-number">
          #{pokemon.order.toString().padStart(3, '0')}
        </span>
      </div>

      <div className="pokemon-image-container">
        <img
          src={pokemon.sprites.frontDefault}
          alt={pokemon.name}
          className="pokemon-image"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = 'https://via.placeholder.com/200x200?text=Pokemon';
          }}
        />
      </div>

      <div className="pokemon-sprites">
        <h3>Sprites</h3>
        <div className="sprites-grid">
          <div className="sprite-item">
            <h4>Default</h4>
            <img
              src={pokemon.sprites.frontDefault}
              alt={`${pokemon.name} default`}
              className="sprite-image"
            />
          </div>
          <div className="sprite-item">
            <h4>Shiny</h4>
            <img
              src={pokemon.sprites.frontShiny}
              alt={`${pokemon.name} shiny`}
              className="sprite-image"
            />
          </div>
          <div className="sprite-item">
            <h4>Back Shiny</h4>
            <img
              src={pokemon.sprites.backShiny}
              alt={`${pokemon.name} back shiny`}
              className="sprite-image"
            />
          </div>
        </div>
      </div>

      <div className="pokemon-info">
        <div className="info-row">
          <span className="info-label">ID:</span>
          <span className="info-value">{pokemon.id}</span>
        </div>
        <div className="info-row">
          <span className="info-label">Order:</span>
          <span className="info-value">{pokemon.order}</span>
        </div>
        <div className="info-row">
          <span className="info-label">Weight:</span>
          <span className="info-value">{pokemon.weight / 10}kg</span>
        </div>
        <div className="info-row">
          <span className="info-label">Base Experience:</span>
          <span className="info-value">{pokemon.baseExperience}</span>
        </div>
      </div>
    </div>
  );
};

export default PokemonCard;
