# BundleLab — AWT practical
React + TypeScript + Vite frontend; Node + Express + TypeScript backend. No database needed.

## Local execution (two VS Code terminals)
Backend: `cd backend`, `npm install`, `npm run dev`.
Frontend: `cd frontend`, `npm install`, `npm run dev`. Open the Vite URL.

## Production verification
Frontend: `npm run build`, `npm run preview`. Production env defaults to local API for preview; keep backend running. Inspect dist/assets and browser Network requests when opening Analytics and Reports. Vite automatically minifies and tree-shakes production output. No claimed percentage reduction; measure actual output.
Backend: `npm run build`, `npm start` (stop dev server first).

## Deployment
Push root folder to a new GitHub repository. Render Web Service: Node, root backend, build `npm install --include=dev && npm run build`, start `npm start`, free instance if available. Test /api/health. Vercel: import same repo, root frontend, Vite, build npm run build, output dist, install npm install. Set VITE_API_URL to actual Render base URL in Vercel environment variables before deploying (overrides local production default). No secrets in VITE_ variables. Test Overview API button and lazy tabs. Render free cold starts may delay requests.

## Screenshots
Overview, successful API test, Analytics, Reports, production build terminal showing separate chunks, Network panel showing lazy chunk requests, deployment dashboards. Submit actual GitHub/Vercel/Render links.
