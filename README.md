# NovaBank AI Frontend

Premium dark-mode mobile banking UI built with Expo, React Native, TypeScript, Expo Router, Reanimated, SVG charts, Zustand, and React Query.

The current app is a frontend prototype for a futuristic AI-powered neobank and crypto banking dashboard. It focuses on a polished startup-quality interface: dark navy background, glassmorphism cards, neon accents, animated balance card, crypto portfolio widgets, financial analytics, AI insights, transactions, and floating bottom navigation.

## Tech Stack

- React Native `0.81.5`
- Expo SDK `54`
- TypeScript
- Expo Router
- React Native Reanimated
- React Native SVG
- Expo Linear Gradient
- Expo Blur
- Zustand
- TanStack React Query
- Expo Vector Icons

## Project Structure

```text
src/
├── app/              # Expo Router routes and layouts
├── components/       # Reusable UI components
├── screens/          # Screen-level compositions
├── navigation/       # Reserved for navigation abstractions
├── services/         # API/data service layer
├── store/            # Zustand state
├── hooks/            # Reusable hooks
├── theme/            # Design tokens and palette
├── constants/        # Mock data and constants
├── types/            # Shared TypeScript types
└── utils/            # Reserved for helpers
```

Main screen:

- `src/screens/HomeDashboardScreen.tsx`

Main reusable fintech components:

- `src/components/fintech/BalanceCard.tsx`
- `src/components/fintech/CryptoAssetCard.tsx`
- `src/components/fintech/GlassCard.tsx`
- `src/components/fintech/MiniLineChart.tsx`
- `src/components/fintech/QuickActions.tsx`
- `src/components/fintech/InsightCard.tsx`
- `src/components/fintech/TransactionCard.tsx`

## Requirements

- Node.js compatible with Expo SDK 54. Recommended: Node `20.19.x`
- npm
- Expo Go app on iOS/Android, or an iOS Simulator/Android Emulator

## Install

```bash
npm install
```

## Run The App

Start Expo:

```bash
npm start
```

or:

```bash
npx expo start
```

After startup, Expo will show a QR code and keyboard shortcuts.

Common options:

- Press `i` to open iOS Simulator
- Press `a` to open Android Emulator
- Press `w` to open web
- Scan the QR code with Expo Go to open on a physical device

Run directly for web:

```bash
npm run web
```

Run directly for iOS:

```bash
npm run ios
```

Run directly for Android:

```bash
npm run android
```

## Stop The Running Expo Process

If Expo is running in the current terminal, stop it with:

```bash
Ctrl + C
```

Then start it again:

```bash
npm start
```

## Kill Expo If The Terminal Was Closed

If the dev server is still running in the background and you need to kill it, find the process using the port.

Default Metro port is usually `8081`:

```bash
lsof -i :8081
```

You will see a `PID`. Kill it:

```bash
kill -9 <PID>
```

Example:

```bash
kill -9 12345
```

Then start Expo again:

```bash
npm start
```

## Use Another Port

If port `8081` is busy, start Expo on another port:

```bash
npx expo start --port 8082
```

For web on another port:

```bash
npx expo start --web --port 8082
```

## Checks

Run TypeScript check:

```bash
npx tsc --noEmit
```

Run lint:

```bash
npm run lint
```

## Notes

- This is currently frontend-only.
- Market and dashboard data are mocked in `src/constants/finance-data.ts`.
- The mock service layer is in `src/services/market-service.ts`.
- React Query is already wired in `src/providers/app-providers.tsx`, so replacing mocked data with real API calls later should be straightforward.
