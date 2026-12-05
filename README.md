# Connect Four Lab

A small, mobile-first prototype for the Unlimited Games project. Play Connect Four against a local opponent and inspect why the engine recommends a move.

- **Play:** Download or clone this repository and open `index.html`. No dependencies, network requests, or API keys.
- **Explore:** “Explain a move” points out an immediate win, a forced block, or the best-scoring move in a four-ply search.
- **Test:** Run `node test.cjs`. Checks cover gravity, invalid and full columns, wins, tactical hints, and unchanged board state after search.
- **Implementation:** Plain HTML/CSS/JavaScript with minimax and alpha–beta pruning. The engine is deterministic and local; it does not call an LLM.

This is an AI-assisted demonstration for the project, not the production Telegram app. It was prepared with ChatGPT; it was not built with Grok.
