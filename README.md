# Star Wars Heroes App

A modern web application built with React, TypeScript, and React Flow that allows users to browse Star Wars heroes and visualize their relationships with films and starships through an interactive graph.

## Features

- **Hero List**: Browse all Star Wars heroes with infinite scroll pagination
- **Hero Details**: View detailed information about each hero
- **Graph Visualization**: Interactive graph showing relationships between heroes, films, and starships using React Flow
- **Responsive Design**: Modern UI with Tailwind CSS

## Technologies

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Flow** - Graph visualization
- **React Router** - Client-side routing
- **Tailwind CSS** - Styling
- **Vitest** - Testing framework
- **Testing Library** - Component testing utilities

## Prerequisites

- Node.js (version 18 or higher)
- npm or yarn package manager

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd StarWarsApp
```

2. Install dependencies:
```bash
npm install
```

## Running the Application

### Development Mode

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Production Build

Build the application for production:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Running Tests

### Run all tests:
```bash
npm test
```

### Run tests with UI:
```bash
npm run test:ui
```

### Run tests with coverage:
```bash
npm run test:coverage
```

**Note**: Tests are configured to mock API calls, so no actual network requests are made during testing.

## Project Structure

```
StarWarsApp/
├── src/
│   ├── components/          # React components
│   │   ├── HeroList/        # Hero list component
│   │   └── HeroDetail/      # Hero detail component with graph
│   ├── services/            # API service layer
│   │   └── api.ts          # Star Wars API client
│   ├── types/              # TypeScript type definitions
│   │   └── index.ts
│   ├── utils/              # Utility functions
│   │   └── graphBuilder.ts # Graph building logic
│   ├── test/               # Test configuration
│   │   └── setup.ts
│   ├── App.tsx             # Main app component
│   ├── main.tsx            # Application entry point
│   └── index.css           # Global styles
├── public/                 # Static assets
├── index.html              # HTML template
├── package.json            # Dependencies and scripts
├── tsconfig.json           # TypeScript configuration
├── vite.config.ts          # Vite configuration
└── vitest.config.ts        # Vitest configuration
```

## API

The application uses the Star Wars API provided by Starnavi:
- Base URL: `https://sw-api.starnavi.io`
- Documentation: https://sw-api.starnavi.io/documentation

### Endpoints Used

- `GET /people/` - List all people (paginated)
- `GET /people/{id}/` - Get person by ID
- `GET /films/{id}/` - Get film by ID
- `GET /starships/{id}/` - Get starship by ID

## Design Principles

The codebase follows these principles:

- **SOLID**: Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion
- **DRY**: Don't Repeat Yourself - reusable functions and components
- **KISS**: Keep It Simple, Stupid - straightforward, readable code

## Design Patterns

- **Service Layer Pattern**: API calls are abstracted in a service layer
- **Component Pattern**: Reusable, composable React components
- **Repository Pattern**: Data fetching logic separated from components

## Testing Strategy

- Unit tests for API service functions
- Unit tests for utility functions (graph builder)
- Component tests for React components
- All tests mock API calls to prevent network requests during testing

## Deployment

The application can be deployed to any static hosting service:

1. Build the application: `npm run build`
2. Deploy the `dist` folder to your hosting service

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
