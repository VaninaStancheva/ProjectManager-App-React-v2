# Project Manager App (React + TypeScript + Vite + Firebase)

## Getting started

Requirements: Node 20 (see `.nvmrc`; with nvm run `nvm use`).

```bash
git clone https://github.com/VaninaStancheva/ProjectManager-App-React-v2.git
cd ProjectManager-App-React-v2
cp .env.example .env.local   # then fill in your Firebase web-app config
npm ci                       # install exact versions from package-lock.json
npm run dev                  # dev server with hot reload on http://localhost:5173
```

Production build, tested locally:

```bash
npm run build     # type-check (tsc) + bundle into dist/
npm run preview   # serve dist/ on http://localhost:4173
```

## Deployment (Vercel)

`vercel.json` rewrites every path to `index.html`, so refreshing or opening
`/dashboard` directly loads the React app (React Router picks the page) instead of a 404.
Set the `VITE_FIREBASE_*` variables in Vercel → Project → Settings → Environment Variables.

## Environment variables

All config lives in env files, never in source code. Only variables prefixed
with `VITE_` are exposed to the browser code (`import.meta.env.VITE_...`).

Vite loads files in this order (later wins):

| File                     | When loaded        | Committed? |
|--------------------------|--------------------|------------|
| `.env`                   | always             | yes (no secrets) |
| `.env.local`             | always             | **no**     |
| `.env.[mode]`            | only in that mode  | yes (no secrets) |
| `.env.[mode].local`      | only in that mode  | **no**     |

`mode` is `development` for `npm run dev` and `production` for `npm run build`.

To keep local testing away from production data, create a second Firebase
project (e.g. `pm-app-react-dev`) and put its keys in `.env.development.local`.
`npm run dev` will then use the dev project, while `npm run build` uses `.env.local`
(or the variables set on the hosting platform).

---

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type aware lint rules:

- Configure the top-level `parserOptions` property like this:

```js
export default tseslint.config({
  languageOptions: {
    // other options...
    parserOptions: {
      project: ['./tsconfig.node.json', './tsconfig.app.json'],
      tsconfigRootDir: import.meta.dirname,
    },
  },
})
```

- Replace `tseslint.configs.recommended` to `tseslint.configs.recommendedTypeChecked` or `tseslint.configs.strictTypeChecked`
- Optionally add `...tseslint.configs.stylisticTypeChecked`
- Install [eslint-plugin-react](https://github.com/jsx-eslint/eslint-plugin-react) and update the config:

```js
// eslint.config.js
import react from 'eslint-plugin-react'

export default tseslint.config({
  // Set the react version
  settings: { react: { version: '18.3' } },
  plugins: {
    // Add the react plugin
    react,
  },
  rules: {
    // other rules...
    // Enable its recommended rules
    ...react.configs.recommended.rules,
    ...react.configs['jsx-runtime'].rules,
  },
})
```
