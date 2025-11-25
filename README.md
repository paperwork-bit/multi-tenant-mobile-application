## Multi-Tenant Mobile (Expo)

This folder contains the first native mobile version of the xTechs Renewables control center. It is built with Expo + React Native so the same codebase runs on iOS, Android, and the Expo web preview.

### Prerequisites

- Node.js 18+
- npm 9+ (or pnpm/yarn if you prefer)
- Expo CLI (`npm install -g expo-cli`, optional – `npx expo` also works)

### Install dependencies

```bash
cd mobile-app
npm install
```

### Run locally

```bash
npm start         # open Expo Dev Tools
```

Then:

- Press `i` to launch the iOS simulator (requires Xcode)
- Press `a` to launch the Android emulator (requires Android Studio)
- Scan the QR code with the Expo Go app for physical devices

### Project structure

- `App.tsx` – entry point that wires up navigation + session context
- `src/context` – session management + persistence
- `src/navigation` – stack + drawer navigators with role-aware routes
- `src/screens` – dashboard, module detail view, auth, subcontractor + inspector experiences
- `src/data` – seed/sample data so the UI is populated without backend wiring yet

### Role-aware experience

- Retailers sign in, pick their team (Sales, On-Field, Project Management, Operations) and only see the modules that apply to that team. The drawer automatically refreshes when they switch teams.
- Subcontractors get a slimmed-down “My Jobs” view plus a schedule page so they can focus on the work assigned to their crews.
- Inspectors land in their inspection queue and drill into the Inspection module for deeper context.
- The auth screen enforces guaranteed team choices for specific addresses (for example `neil@xtechsrenewables.com.au` → Project Management, `james@xtechsrenewables.com.au` → Sales, `paperwork@xtechsrenewables.com.au` → Operations, `ashley@xtechsrenewables.com.au` and `liam@xtechsrenewables.com.au` → On-Field). Use those demo emails to see how the UI changes per tenant.

### Environment configuration

`app.json` already ships with bundle identifiers (`com.xtechs.multitenant`). Update them if you later publish to App/Play stores. Splash/icon assets are placeholders—replace them with brand-approved artwork before shipping.

### Linting & type checking

```bash
npm run lint
npm run typecheck
```

### Next steps

- Hook the session context into the production auth API.
- Replace the mocked data sources in `src/data/sampleData.ts` with live API calls (React Query fits nicely here).
- Connect device features such as offline caching, camera uploads for site visits, and push notifications for approvals.

