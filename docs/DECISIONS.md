# Decisions

Choices made where `docs/SPEC.md` was silent. One line each: decision, then reason.

- `@inertiajs/core` is a dev dependency: pnpm does not hoist it, and TypeScript needs it to type the shared page props.
- TypeScript runs side by side: `tsc` is version 7 and the `typescript` package is the version 6 API, because typescript-eslint cannot load TypeScript 7 (no JS API).
- ESLint stays on version 9: `eslint-plugin-react` does not support version 10 yet.
- ESLint and Prettier ignore Wayfinder output (`actions`, `routes`, `wayfinder`) because it is generated code.
