# react-ts-checkpoint

A small TypeScript React checkpoint project containing two example components: a typed class `Counter` and a typed functional `Greeting`.

## Overview

This repository demonstrates converting simple React components to TypeScript. It includes:

- `src/Counter.tsx`: a class component with typed state and methods.
- `src/Greeting.tsx`: a typed functional component receiving a `name` prop.

Current `package.json` contains only a placeholder `test` script. The README includes recommended steps to add a development server and build scripts (using Vite) so you can run the app locally.

## Prerequisites

- Node.js (v18+ recommended) and npm or Yarn installed.

## Quick setup

1. Install runtime dependencies:

```bash
npm install react react-dom
# or with yarn
# yarn add react react-dom
```

2. Install dev tooling (recommended: Vite):

```bash
npm install -D vite @vitejs/plugin-react typescript @types/react @types/react-dom
# or with yarn
# yarn add -D vite @vitejs/plugin-react typescript @types/react @types/react-dom
```

3. Add scripts to `package.json` (example using Vite):

```json
"scripts": {
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview",
  "test": "echo \"Error: no test specified\" && exit 1"
}
```

After adding the scripts, run the development server with:

```bash
npm run dev
```

## Project structure

- `package.json` — project manifest (currently minimal).
- `tsconfig.json` — TypeScript configuration.
- `src/Counter.tsx` — class-based counter component (typed state and methods).
- `src/Greeting.tsx` — functional component typed with `GreetingProps`.

## Component details

- `Counter` (in `src/Counter.tsx`)
  - Class component typed as `Component<CounterProps, CounterState>`.
  - Maintains a numeric `count` state and exposes an `increment` method.
  - Example usage: render the component inside your app root to interact with the counter.

- `Greeting` (in `src/Greeting.tsx`)
  - Typed functional component: `React.FC<GreetingProps>`.
  - Expects a single prop: `name: string` and renders `Hello, {name}!`.

## Recommended next steps

1. Add an app entry (`index.html` + `src/main.tsx` or `src/index.tsx`) and mount the React tree.
2. Add a bundler/dev-server (Vite recommended above) and update `package.json` scripts.
3. Optionally add ESLint and Prettier for linting and formatting.

## Contributing

Open an issue or create a PR for improvements. Include a short description and a demo of the change.

## License

This project currently has `ISC` in `package.json`. Update or add a `LICENSE` file if you prefer a different license.

## Troubleshooting

- If TypeScript reports missing types for React, ensure `@types/react` and `@types/react-dom` are installed.
- If the dev server doesn't start, check that the `dev` script is present in `package.json`, ensure Vite (or your chosen dev server) is installed, and check the terminal output for specific errors.
- Still stuck? Run `npm install` to ensure dependencies are installed, then try `npm run dev` again.



