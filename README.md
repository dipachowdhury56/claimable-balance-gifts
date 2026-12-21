# 07. Claimable Balance Gifts

> **Status:** Incomplete / Starter Project (Intentional TODOs for developers to complete)  
> **Network:** Stellar Testnet (`https://horizon-testnet.stellar.org`)  
> **Faucet:** `https://friendbot.stellar.org?addr=<PUBLIC_KEY>`

## Overview
REST API for creating and claiming time-locked XLM gift links using Stellar Claimable Balances.

## Project Structure
- `server.js`
- `package.json`

## Setup & Run
```bash
npm install
npm start
```

## Incomplete Parts / Known Issues (Developer Tasks)
Please inspect the codebase and resolve the following items to complete this project:

1. **Implement `POST /api/gift/create`** — `server.js`
   - Use `Operation.createClaimableBalance` with a time-locked `Claimant` predicate for the recipient and a clawback predicate for the sender.
2. **Implement `POST /api/gift/claim`** — `server.js`
   - Submit `Operation.claimClaimableBalance({ balanceId })` signed by the recipient.
3. **Add minimal HTML frontend** — `public/index.html`
   - Create a simple page to view pending claimable balances and trigger create/claim.

## Optional Stretch Goals
- Add shareable gift link URL encoding the balanceId
