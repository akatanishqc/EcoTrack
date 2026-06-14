# EcoTrack

EcoTrack is an Expo managed workflow mobile app for tracking eco-friendly habits, reducing CO2e, and preparing milestone-based on-chain events in a future phase.

## Tech Stack

- Expo SDK 51
- React Native
- TypeScript
- Zustand
- TanStack Query v5
- Supabase JS v2
- Expo Router v3
- NativeWind v4
- React Native Reanimated 3
- AsyncStorage
- Lucide React Native

## Project Status

This repository is currently a scaffold. UI screens are intentionally minimal while the backend, state, and navigation foundation are established.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create your local environment file:

```bash
cp .env.example .env
```

3. Fill in your Supabase values in `.env`:

- `EXPO_PUBLIC_SUPABASE_URL`
- `EXPO_PUBLIC_SUPABASE_ANON_KEY`

4. Start the app:

```bash
npm run start
```

## Available Scripts

- `npm run start` - Start Expo development server
- `npm run android` - Open Android build
- `npm run ios` - Open iOS build
- `npm run web` - Open web preview
- `npm run typecheck` - Run TypeScript type checking

## Supabase Backend

The SQL schema and RLS setup are stored in [supabase/ecotrack_schema.sql](supabase/ecotrack_schema.sql).

Before auth flows are enabled, make sure the following are configured in Supabase:

- Google OAuth provider is enabled
- Redirect URI includes `https://<your-project-ref>.supabase.co/auth/v1/callback`
- Auth Site URL is set to `ecotrack://`
- Auth redirect URL includes `ecotrack://auth/callback`
- Confirm email is disabled for development, then re-enabled before release

## Repository Structure

- `app/` - Expo Router routes
- `lib/` - Supabase client and shared utilities
- `store/` - Zustand state
- `types/` - Shared TypeScript types
- `supabase/` - SQL schema and backend setup files

## Notes

- This project uses strict TypeScript mode.
- React Native screens are intentionally not fleshed out yet.
- The app expects Supabase environment variables at runtime.
