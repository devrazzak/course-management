# Decisions

Choices made where `docs/SPEC.md` was silent. One line each: decision, then reason.

- `@inertiajs/core` is a dev dependency: pnpm does not hoist it, and TypeScript needs it to type the shared page props.
- TypeScript runs side by side: `tsc` is version 7 and the `typescript` package is the version 6 API, because typescript-eslint cannot load TypeScript 7 (no JS API).
- ESLint stays on version 9: `eslint-plugin-react` does not support version 10 yet.
- ESLint and Prettier ignore Wayfinder output (`actions`, `routes`, `wayfinder`) because it is generated code.
- `SubmissionStatus` is an enum next to the three named in `CLAUDE.md`: the four student statuses need one typed home.
- The users table has no `remember_token`, `email_verified_at` or password reset table: the spec has no remember-me, email verification or email reset.
- Admin credentials are read through `config('course.admin')`, so the seeder still works when the config is cached.
- `Model::shouldBeStrict()` is on outside production: lazy loading throws, so tests catch N+1 queries.
- The default Laravel example tests were removed or replaced: they tested nothing of this project.
