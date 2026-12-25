# Private chess web — implementation snapshot

`/chess/` is a standalone guest-match page in the website's Satoshi / neutral /
aqua design language. It uses the fixed `https://api.okemovail.com/api/chess`
origin, without account tokens, cookies, custom backend settings or redirects.
Deploying static files does **not** deploy or start the chess API.

Implemented: untimed private creation, invitation claiming, durable claim and
seat recovery, Ready, authoritative legal moves, keyboard navigation, promotion,
flip, draw actions, resignation confirmation, move history, light/dark mode,
single-flight visible polling and identical-payload mutation retries. New private
challenges preserve the old game; they are not automatic mutual rematches.

Not included: bot play/checkpoints/training, timed games, account linking/history,
automatic rematch creation, public API routing or a production migration. Bot
play is visibly disabled. No other engine is substituted.

## Guest privacy

The first script removes invitation fragments before stylesheet and deferred
scripts load. Joining requires a read-back-verified durable claim before the POST.
The claim survives a lost response/reload; retries use the identical secret.
Seats and pending action payloads are stored under `okemo_chess_<game UUID>` in
this browser. Clearing storage loses access. Invitations are copied only on an
explicit click, never inserted into the DOM. This page loads no analytics.

## Verification

With repository dependencies installed:

```sh
npm run test:chess
npm run test:chess-browser
npm test
```

`CHESS_NODE_MODULES` can point at an existing dependency directory, and
`CHESS_CHROMIUM` can select an already installed Chromium executable. Browser
checks use a temporary loopback static server and mocked fixed-origin transport,
cover 320/390/768/1440 widths in both themes, verify pieces fit their squares, and
save screenshots to `/tmp/opencode/chess-web-screenshots` by default.

Optional real-service checks require all of these explicit settings:

- `CHESS_TEST_DATABASE_URL`: **disposable, already migrated** PostgreSQL database.
- `CHESS_PYTHON`: isolated Python interpreter with chess service dependencies.
- `CHESS_BACKEND_DIR`: directory containing the separately published service.

That check starts only the isolated chess app at `127.0.0.1:18082`, bridges browser
requests to it, exercises two separate guest browsers through create/join/Ready/
move/resign/reload, and stops its child process. It never migrates a database,
uses live accounts, starts training, or restarts any existing service.

## Launch gates

The backend feature snapshot must separately be integrated and reviewed for
public routing, proxy admission/auth boundaries and rules-library licensing.
Until then this frontend is source-ready but friend matches are not publicly
available. Publish only `chess/`, the two chess test files, the two scoped npm
scripts, and the chess-scoped addition to `src/site.css`.
