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
- Use terse variable names and minimal inline comments in scratch work
- Prefer single tool calls over multiple exploratory ones; read only what is needed

## Commands

```bash
npm start            # Start Expo dev server (scan QR with Expo Go or simulator)
npm run ios          # Start with iOS simulator
npm run android      # Start with Android emulator
npm run web          # Start with web browser
npm run lint         # Run ESLint via expo lint
```

There are no automated tests configured yet.

## Architecture

**Expo SDK 54** app using **expo-router v6** (file-based routing). All screens live under `app/`. The entry point is `expo-router/entry` (set in `package.json#main`), which bootstraps routing from `app/_layout.tsx`.

**Routing** — `app/_layout.tsx` defines the root navigator (currently a bare `<Stack />`). Add new screens as files inside `app/`; nested layouts use `_layout.tsx` within subdirectories. Typed routes are enabled (`experiments.typedRoutes: true`), so `expo-router` generates type-safe `href` values.

**Styling** — [NativeWind v5](https://www.nativewind.dev/) (Tailwind CSS for React Native). Import `global.css` once at the top of the app entry (`app/index.tsx`). Use Tailwind utility classes via the `className` prop on React Native primitives. The CSS entry point is `global.css` (imports tailwindcss theme/preflight/utilities + nativewind theme).

**Path alias** — `@/*` resolves to the project root (configured in `tsconfig.json`). Use `@/global.css`, `@/components/…`, etc.

**New Architecture** is enabled (`newArchEnabled: true` in `app.json`). The **React Compiler** is also active (`experiments.reactCompiler: true`), so manual `useMemo`/`useCallback` optimizations are generally unnecessary.

**TypeScript** — strict mode. Extend `expo/tsconfig.base.json`.
