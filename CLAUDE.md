# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

Always use Context7 when I need library/API documentation, code generation, setup or configuration steps without me having to explicitly ask.

## Token Efficiency

Use the **caveman** skill at all times to minimize token usage and reduce API costs:

- Write responses in short, dense, primitive language — no filler, no pleasantries, no restating the question
- Omit explanations unless explicitly asked; show code, not commentary
- Never summarize what you just did; the diff speaks for itself
- Skip preamble ("Sure!", "Great question", "Let me help you with that")
- Prefer single tool calls over multiple exploratory ones; read only what is needed

## Commands

```bash
npm start            # Start Expo dev server
npm run ios          # iOS simulator
npm run android      # Android emulator
npm run web          # Web browser
npm run lint         # ESLint via expo lint
npx tsc --noEmit    # TypeScript check
```

No automated tests configured.

## Architecture

**Expo SDK 54**, **expo-router v6** (file-based routing), **NativeWind v5** (Tailwind), **Firebase Auth**, **React Compiler** active (skip manual `useMemo`/`useCallback`), TypeScript strict mode.

### Layer structure — Feature-Driven Clean Architecture

All business logic lives under `src/`. The `app/` directory is **routing only** — each screen file is a one-liner re-export:

```
src/
├── core/
│   ├── di/
│   │   ├── DependenciesContext.ts   — IDependencies interface + useDependencies() hook
│   │   └── DependenciesProvider.tsx — instantiates repos, wraps app, configures GoogleSignin
│   └── types/result.ts              — Result<T> = ok(value) | fail(error)
├── features/
│   └── [feature]/
│       ├── domain/   — TypeScript interfaces (IRepository) + domain models. NO SDK imports.
│       ├── data/     — Repository implementations (Firebase, REST, Mock). All SDK imports here.
│       ├── hooks/    — State management (like Flutter Cubit). Calls repos via useDependencies().
│       └── UI/       — Dumb components. Receives state/callbacks from hooks only.
└── shared/
    ├── components/   — SocialButton, ListHeading
    └── utils/formatters.ts
```

Current features: `auth`, `settings`, `home`, `subscriptions`.

### Adding a new feature

1. `domain/` — define `I[Feature]Repository` interface + models (no SDK imports)
2. `data/` — implement `Firebase[Feature]Repository implements I[Feature]Repository`
3. `core/di/DependenciesContext.ts` — add field to `IDependencies`
4. `core/di/DependenciesProvider.tsx` — instantiate and wire
5. `hooks/` — `use[Feature].ts` consuming `useDependencies()`
6. `UI/` — pure visual component consuming the hook
7. `app/` — one-liner: `export { default } from "@/src/features/[feature]/UI/[Screen]"`

### Key rules

- **Firebase SDK** (`@react-native-firebase/*`, Google, Apple auth) imports allowed ONLY in `src/features/*/data/`.
- `useDependencies()` is the only way to access repositories in hooks. No direct class instantiation.
- Swap test: if replacing Firebase with REST requires touching anything outside `data/`, the architecture is broken.

### Routing

`app/_layout.tsx` — `DependenciesProvider` wraps a `RootNavigator` child (split needed so `useAuthState` can consume the context). Font loading + SplashScreen also here. `global.css` imported here.

Route groups: `(auth)` for unauthenticated screens, `(tabs)` for main tab navigator. `useAuthState` hook handles all route protection and email-verification polling.

### Styling

NativeWind v5. `global.css` defines both Tailwind utilities and custom component classes (e.g. `auth-card`, `sub-card`). Add new component classes there. `constants/theme.ts` holds the color/spacing tokens referenced in `@theme`.

### Path alias

`@/*` → project root. `@/src/features/auth/...`, `@/constants/icons`, `@/global.css`, etc.
