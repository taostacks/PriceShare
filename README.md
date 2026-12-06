# PriceShare frontend

This directory contains the PriceShare React single-page application, including public, signed-in, messaging, escalation, and admin screens. It communicates with the Laravel API through the Axios client in `src/services/api.js`.

For the complete feature inventory, API contract, data model, configuration, and deployment notes, see the [project documentation](../README.md).

## Run locally

```powershell
Copy-Item .env.example .env
npm install
npm start
```

The development server runs at `http://localhost:3000`. Set `REACT_APP_API_URL` in `.env` to the backend API base URL if it is not `http://localhost:8000/api`.

## Scripts

- `npm start` — start the development server.
- `npm test` — run Create React App tests.
- `npm run build` — create a production build in `build/`.
- `npm run deploy` — publish the build using the configured `gh-pages` script.
