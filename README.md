# NannyNest

Production-ready React Native CLI app for discovering and booking trusted nannies.

## Stack

- React Native 0.76 (CLI) + TypeScript
- Redux Toolkit (auth, theme, favorites)
- React Query (server state)
- React Navigation (auth stack + tabs + modal stacks)
- React Hook Form + Zod
- React Native Paper (MD3) with light/dark/system themes
- Reanimated + MMKV
- Atomic Design (`atoms` → `molecules` → `organisms` → `templates` → `screens`)

## Getting started

```bash
npm install
# iOS
cd ios && bundle install && bundle exec pod install && cd ..
npm run ios
# Android
npm run android
```

## Demo login

- Email: `parent@nannynest.com`
- Password: `Password123!`

Mock API data lives in `src/services/mock` and is used by default (`USE_MOCK = true` in `src/services/api/index.ts`). Point `API_BASE_URL` in `src/constants` at your backend and flip the flag when ready.

## Project structure

```
src/
  atoms/          # AppText, AppButton, AppInput, Avatar, IconButton
  molecules/      # FormField, NannyCard, BookingCard, SearchBar, EmptyState
  organisms/      # ScreenHeader, HomeHero, NannyList
  templates/      # ScreenTemplate
  screens/        # Auth, Home, Search, Bookings, Messages, Profile, Common
  navigation/     # Auth, Tabs, Root
  store/          # Redux Toolkit slices
  services/api/   # Axios client + domain APIs
  hooks/          # React Query hooks + theme/auth helpers
  theme/          # Colors, typography, spacing, Paper themes
  storage/        # MMKV persistence
```

## Features

- Splash → onboarding → login/register/forgot password
- Home dashboard with upcoming bookings + nearby nannies
- Search with filters, favorites, nanny detail + reviews
- Bookings list/detail/create + cancel
- Conversations + chat composer
- Profile, edit profile, settings (theme mode), notifications
- Responsive layouts via `react-native-responsive-screen` helpers
- Dark mode: light / dark / system

## Scripts

| Script | Description |
| --- | --- |
| `npm start` | Metro bundler |
| `npm run ios` | Run on iOS simulator |
| `npm run android` | Run on Android emulator/device |
| `npm test` | Jest |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript `--noEmit` |
