# RAD

RAD is one Docker image with a stateless Sails.js (TypeScript) API under `/api` and the React SPA on the same origin. Users sign in with Microsoft Entra ID (federated with UTS Okta). There is no database and no session.

## Setup

1. Install Node.js 20 and run `npm ci` at the repo root.
2. Copy `.env.example` to `.env` and fill in values. Never commit `.env`.
3. Backend: `npm run dev -w backend`. Frontend: `npm run dev -w frontend` (proxies `/api` to port 1337).
4. Checks: `npm run lint`, `npm run typecheck`, `npm run test`.
5. Docker: `docker build -t rad .` then run with the env file on port 1337.

## Environment variables

All variables are listed in `.env.example`. They are read only in `backend/lib/env.ts` and `backend/config/`.

## Conventions

- Controllers must be actions2 actions. Classic controllers are forbidden.
- Errors are always `{error:{code,message}}` with no stack traces or tokens.

## Role-based access

- Config location: `backend/config/custom.ts`, key `auth.roleRequirements` (`sails.config.custom.auth.roleRequirements`). It is not set by environment variables.
- Key format: the Sails action identity, `<area>/<verb>`, matching the `action` in `config/routes.ts` (for example the projects list action).
- Value: a list of role strings.
- Semantics: any-of. A request passes if the user holds at least one listed role. Matching is exact after trimming.
- No entry or an empty list: no role is required; a valid token is enough.
- Default: the map is empty, so no action requires a role.
- Order: `isAuthenticated` runs first, so a missing or invalid token returns 401 before roles are checked.
- Denial: HTTP 403 with body `{error:{code:'forbidden', message}}`. Denials are logged with oid and action only.
- Role source: `req.me.roles` is the deduplicated union of the token's `roles` claim (Entra app roles) and `groups` claim (group object IDs). Use group object IDs, not names, for group-based rules.
- Implementation: policy `backend/api/policies/hasRequiredRole.ts`, helpers in `backend/lib/roles.ts`.
