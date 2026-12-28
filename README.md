# Hugis — local mini shop

Small React + TypeScript shop dashboard with a local Express API.

## Project layout

- `src/main.tsx` mounts the React app.
- `src/App.tsx` switches between login and dashboard.
- `src/LoginScreen.tsx`, `src/DashboardPage.tsx` are the two screens.
- `src/ProductCard.tsx`, `src/ProductFormModal.tsx` are reusable UI pieces.
- `src/apiClient.ts`, `src/authApi.ts`, `src/productApi.ts` keep API calls out of the UI.
- `sharedTypes.ts` defines the data shapes shared by frontend and backend.
- `server/index.ts` starts the API; `server/app.ts` mounts routes.
- `server/authRoutes.ts`, `server/productRoutes.ts` handle HTTP endpoints.
- `server/authService.ts`, `server/productService.ts` hold app logic and local demo data.
- `server/requireAuth.ts` checks the local login token.

## Run locally

```powershell
npm install
npm run dev
```

Open the local Vite address printed in the terminal (usually `http://127.0.0.1:5173`).

Demo login: `admin@hugis.local` / `hugis123`.

The API keeps products and sessions in memory. Restarting the API resets them. This demo login is for local learning only, not production authentication.


//tạo ra thử pr 
PR practice: review changes before merging them into main.