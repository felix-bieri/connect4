# Vier Gewinnt (Connect Four)

A browser-based Connect Four game written in TypeScript, built as part of the
Web-based Engineering (WBE) course at ZHAW. This is the work of Felix Bieri (bierifel) and Béla Richartz (richabel).

Play it here: [https://felix-bieri.github.io/vier-gewinnt/](https://felix-bieri.github.io/connect4/) 

And the legacy version here: [https://felix-bieri.github.io/vier-gewinnt/_old/connect4.html](https://felix-bieri.github.io/connect4/_old/connect4.html)

## Team

- Felix Bieri (bierifel) ([@felix-bieri](https://github.com/felix-bieri))
- Béla Richartz (richabel) ([@BRichartz](https://github.com/BRichartz))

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
