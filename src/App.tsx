import React from 'react';
import { ApolloProvider } from '@apollo/client';
import client from './apollo/client';
import Pokedex from './components/Pokedex';
import './App.css';

const App: React.FC = () => {
  return (
    <ApolloProvider client={client}>
      <div className="App">
        <header className="App-header">
          <h1>Pokédex</h1>
        </header>
        <main>
          <Pokedex />
        </main>
      </div>
    </ApolloProvider>
  );
};

export default App;
