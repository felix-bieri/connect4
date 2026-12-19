# Vier Gewinnt (Connect Four)

A browser-based Connect Four game written in TypeScript, built as part of the
Web-based Engineering (WBE) course at ZHAW. This is the work of Felix Bieri (bierifel) and Béla Richartz (richabel).

Play it here: [https://felix-bieri.github.io/connect4/](https://felix-bieri.github.io/connect4/)

And the legacy version here: [https://felix-bieri.github.io/connect4/_old/connect4.html](https://felix-bieri.github.io/connect4/_old/connect4.html)

Source code: [https://github.com/felix-bieri/connect4](https://github.com/felix-bieri/connect4)

## Team

- Felix Bieri (bierifel) ([@felix-bieri](https://github.com/felix-bieri))
- Béla Richartz (richabel) ([@BRichartz](https://github.com/BRichartz))

## Features

- Two-player Connect Four on a 6×7 board with win and draw detection
- Undo of the last move (disabled when there is no move to undo)
- New game at any time
- Save and load via Local Storage
- Save and load via a REST API on the server
- Server storage buttons are disabled automatically when the API is unavailable
- Responsive layout

## Implementation Notes

- Pure TypeScript, compiled with `tsc` — no bundler required
- React 18 (UMD build); the game logic in `src/game.ts` is framework-independent
- Express server with API-key-protected in-memory storage (`src/api/`)
- On GitHub Pages there is no API server, so the server features show as unavailable

## Development

```bash
npm install        # install dependencies
npm run lint       # lint the TypeScript sources with ESLint
npm run build      # compile TypeScript
npm start          # build and serve locally
```

`npm start` compiles the TypeScript sources and starts the Express server,
which serves the game and its API at <http://localhost:3000/>. The server-side
save and load feature requires this local API.

> Note: the `test` script expects a Jasmine setup (`jasmine.json` and specs),
> which does not exist yet.
