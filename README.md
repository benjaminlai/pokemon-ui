# Pokédex React Application

A modern React TypeScript application that allows you to search for Pokémon by name or number using GraphQL.

## Features

- 🔍 Search Pokémon by name or number
- 📱 Responsive design for mobile and desktop
- 🎨 Beautiful modern UI with animations
- 📊 Detailed Pokémon information including stats
- 🌈 Type-based color coding
- ⚡ Real-time search with GraphQL

## Prerequisites

- Node.js (version 14 or higher)
- npm or yarn
- A running GraphQL server at `localhost:3000/graphql`

## Installation

1. Clone the repository or navigate to the project directory
2. Install dependencies:

```bash
npm install
```

## Usage

1. Make sure your GraphQL server is running at `localhost:3000/graphql`
2. Start the development server:

```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser

## GraphQL Schema

The application expects the following GraphQL schema:

```graphql
type Query {
  version: String!
  pokemon(name: String!): Pokemon
  pokemon(number: Int!): Pokemon
}

type Pokemon {
  id: ID!
  name: String!
  number: Int!
  types: [String!]!
  image: String!
  height: Int!
  weight: Int!
  description: String!
  abilities: [String!]!
  stats: PokemonStats!
}

type PokemonStats {
  hp: Int!
  attack: Int!
  defense: Int!
  specialAttack: Int!
  specialDefense: Int!
  speed: Int!
}
```

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm run eject` - Ejects from Create React App (not recommended)

## Project Structure

```
src/
├── apollo/
│   └── client.ts          # Apollo Client configuration
├── components/
│   ├── Pokedex.tsx        # Main Pokédex component
│   ├── SearchForm.tsx     # Search form component
│   ├── PokemonCard.tsx    # Pokémon display card
│   └── *.css              # Component styles
├── graphql/
│   └── queries.ts         # GraphQL queries
├── types/
│   └── pokemon.ts         # TypeScript interfaces
├── App.tsx                # Main App component
├── index.tsx              # Application entry point
└── *.css                  # Global styles
```

## Technologies Used

- **React 18** - UI library
- **TypeScript** - Type safety
- **Apollo Client** - GraphQL client
- **CSS3** - Styling with modern features
- **Create React App** - Build tooling

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).
