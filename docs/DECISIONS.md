# Decisions

Choices made where `docs/SPEC.md` was silent. One line each: decision, then reason.

- `@inertiajs/core` is a dev dependency: pnpm does not hoist it, and TypeScript needs it to type the shared page props.
