# Aqua Project

A React application for managing laboratory samples and inventory.

## Technologies

- **React 18** + **TypeScript**
- **Vite 7** - build tool
- **Chakra UI v2** - UI component library
- **React Query (TanStack)** - server state management
- **React Router v7** - routing
- **React Hook Form** - form handling
- **Vitest** - testing
- **Casdoor** - authentication

## Architecture

This project is built using **Feature Sliced Design (FSD)** architecture.

## Node.js Version

```bash
nvm use 23.6.0
```

## Getting Started

```bash
# Install dependencies
npm install

# Development server
npm run dev

# Build
npm run build

# Run tests
npm test
```

## Cursor Rules

The project includes AI assistant rules in `.cursor/rules/` folder:
- `fsd.mdc` - Feature Sliced Design architecture guidelines
- `react-ts.mdc` - React + TypeScript coding rules
- `kiss-components.mdc` - KISS principle for components
