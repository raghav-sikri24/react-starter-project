# React Starter Project

A modern React starter project built with TypeScript, Vite, and a comprehensive collection of reusable components. This project provides a robust foundation for building scalable React applications with built-in support for routing, state management, and UI components.

## Features

- ⚡️ Built with Vite for lightning-fast development
- 🎯 TypeScript for type safety
- 📦 Comprehensive collection of pre-built components
- 🎨 Theming support
- 🔐 Authentication ready
- 📱 Responsive design components
- 🧭 React Router setup
- 🔄 React Query integration
- 📊 State management with custom stores

## Project Structure

```
src/
├── components/         # Reusable UI components
│   ├── Badge
│   ├── BreadCrumbs
│   ├── Button
│   ├── Calendar
│   ├── Checkbox
│   ├── Dropdown
│   ├── Form
│   ├── Header
│   ├── Modal
│   ├── Table
│   └── ...
├── hooks/             # Custom React hooks
├── layout/            # Layout components
├── Router/            # Routing configuration
├── store/             # State management
└── utils/             # Utility functions
```

## Available Components

- **Form Components**: Text inputs, number inputs, file uploads, date pickers
- **Navigation**: Header, Sidebar, BreadCrumbs
- **Data Display**: Table, Badge, Calendar
- **Feedback**: Toast, Modal, Loading states
- **User Interface**: Button, Checkbox, Dropdown, Tooltip
- **Layout**: Divider, CollapseableView

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   yarn install
   ```
3. Start the development server:
   ```bash
   yarn dev
   ```
4. Build for production:
   ```bash
   yarn build
   ```

## Technologies Used

- React with TypeScript
- Vite
- React Router
- React Query
- Vitest for testing

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default tseslint.config([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      ...tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      ...tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      ...tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from "eslint-plugin-react-x";
import reactDom from "eslint-plugin-react-dom";

export default tseslint.config([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs["recommended-typescript"],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```
