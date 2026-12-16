# RAD

RAD is a single Docker image that hosts a stateless Sails.js (TypeScript) REST API under `/api` and serves the built React SPA from the same origin.

- Users sign in with Microsoft Entra ID single sign-on, which is federated with UTS Okta. The SPA uses MSAL (Auth Code + PKCE).
- The API validates `Authorization: Bearer` access tokens with jose. User groups and roles in the Entra token drive authorisation.
- An embedded Copilot panel uses SSO and page context through a Direct Line token for the signed-in user.
- News sources, tools, the knowledge base and categories are kept in the RAD configuration file (`backend/config/rad.ts`).
- There is no database, no session and no server-side state.

See `docs/ARCHITECTURE.md` for the approved architecture.

## Repository layout

- `backend/` - Sails app (TypeScript). `tsc` compiles it to `backend/dist/`, which keeps the Sails layout.
- `frontend/` - React 18 + Vite 5 SPA.
- `Dockerfile` - multi-stage production image.
- `.env.example` - documents every environment variable.

The project uses npm workspaces (`backend` and `frontend`).

## Local development

Requirements: Node.js 20 LTS and npm.

```bash
npm ci
cp .env.example .env   # then fill in the values
```

Root scripts run against both workspaces:

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

The Vite dev server proxies `/api` to `http://localhost:1337`.

## Environment variables

All configuration comes from runtime environment variables. Read them only through `backend/lib/env.ts` (`requireEnv` / `optionalEnv`) and `sails.config.custom`. `.env.example` lists every variable with placeholder values only.

`requireEnv` **fails fast at lift**: if a required variable is missing, Sails does not start and logs:

```
Missing required environment variable: NAME
```

Never commit `.env`. `.gitignore` and `.dockerignore` both exclude it.

## Backend conventions

- **Every controller must be an actions2 action** (`friendlyName`, `description`, `inputs`, `exits`, `fn`) under `backend/api/controllers/<area>/<verb>.ts`. Classic controllers are forbidden.
- Every route is declared explicitly in `backend/config/routes.ts`. Blueprints are off.
- SPA routes (`GET /`, `GET /dashboard`) map to `spa/serve-index`. Add each new client route to `routes.ts`, otherwise it returns 404.
- Error bodies are always `{ "error": { "code", "message" } }`.
- Put shared logic in `backend/api/helpers`.

## Docker

The root `Dockerfile` builds one production image on `node:20-alpine` in three stages:

1. `frontend-build` - `npm ci`, then `npm run build -w frontend` (Vite). Output: `frontend/dist`.
2. `backend-build` - `npm ci`, then `npm run build -w backend` (tsc). Output: `backend/dist`, with the Sails layout and `.sailsrc`.
3. `runtime` - backend production dependencies only (`npm ci --omit=dev --workspace=backend`), `backend/dist`, and the SPA copied into `backend/public`. It runs as `USER node`, exposes `1337`, starts with `node dist/app.js` from `/app/backend`, and has a `HEALTHCHECK` on `GET /api/health`.

No secrets, `.env` files or app settings are baked into the image. The only `ENV` is the non-secret `NODE_ENV=production` default. All other configuration is injected at runtime. No database is required or defined.

### Build

```bash
docker build -t rad .
```

### Run

Create `.env` from `.env.example` and fill in the required variables, then run:

```bash
docker run --rm -p 1337:1337 --env-file .env rad
```

Adding `--init` gives clean signal handling, for example on Ctrl+C:

```bash
docker run --rm --init -p 1337:1337 --env-file .env rad
```

The application is then available at:

- `http://localhost:1337/` and `http://localhost:1337/dashboard` - the SPA (`index.html`)
- `http://localhost:1337/assets/*` - SPA static assets
- `http://localhost:1337/api/health` - health check (public)
- `http://localhost:1337/api/client-config` - public client configuration (no secrets)
- Protected `/api/*` routes - these require `Authorization: Bearer <token>` and return 401 without it.

**Missing variables:** `requireEnv` fails fast at lift. If any required variable from `.env.example` is missing, the container exits with `Missing required environment variable: NAME`.

**Custom port:** if you set `PORT` to another value, map that port instead, for example `-p 8080:8080 -e PORT=8080`. The healthcheck follows `PORT`.

### Health and inspection

```bash
docker ps                                   # STATUS shows (healthy) after the start period
docker inspect rad --format '{{.Config.User}} {{json .Config.ExposedPorts}} {{json .Config.Healthcheck}}'
docker inspect rad --format '{{json .Config.Env}}'   # no secret-bearing entries
docker history rad                          # no secrets in any layer
docker run --rm --entrypoint sh rad -c 'whoami; ls -a /app/backend; ls /app/node_modules | grep -E "^(typescript|mocha|vite)$" || echo "no dev deps"'
```

### Future split into separate containers

The single image is structured so it can later be split into two containers:

- a **frontend (static) container**: the `frontend-build` stage output (`frontend/dist`) served by a static web server or CDN
- an **API container**: the `runtime` stage without the copy into `backend/public`

Each stage is self-contained and commented in the `Dockerfile` to make that split straightforward.
