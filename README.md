# Claimable Balance Gifts

A REST API and web interface for creating, inspecting, and claiming **time-locked XLM gifts** on **Stellar Testnet** using native Stellar Claimable Balances.

## Features
- Lists pending claimable balances for any Stellar public key
- Creates time-locked claimable balances using `Operation.createClaimableBalance` with a `notBefore` recipient predicate and sender fallback
- Claims pending balances using `Operation.claimClaimableBalance`
- Basic web UI for viewing pending claimable balances

## Project Structure
- `server.js` — Express API for listing, creating, and claiming claimable balances
- `public/index.html` — Pending gifts viewer UI
- `package.json` — Project dependencies and scripts

## Setup & Run
```bash
npm install
npm start
```
Open `http://localhost:3107` in your browser.

## API Endpoints
- `GET /api/claimable/:publicKey` — List pending claimable balances for an account
- `POST /api/gift/create` — Body: `{ "senderSecret": "S...", "recipientPublicKey": "G...", "amountXLM": 10, "unlockAfterSeconds": 60 }`
- `POST /api/gift/claim` — Body: `{ "recipientSecret": "S...", "balanceId": "..." }`

## Network
- **Horizon:** `https://horizon-testnet.stellar.org`
