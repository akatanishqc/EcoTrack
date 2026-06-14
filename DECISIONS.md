# EcoTrack – Architecture Decision Log

## ADR-001: Expo Managed Workflow

- Chosen over bare React Native to avoid native build complexity
- Constraint: MetaMask SDK requires Expo bare or development build; noted as Phase 4 upgrade

## ADR-002: NativeWind for Styling

- Tailwind-based utility classes for consistency and speed
- Avoids StyleSheet boilerplate

## ADR-003: Zustand over Redux

- Minimal boilerplate; sufficient for auth and habit state
- TanStack Query handles server-side caching; Zustand only for UI/client state
