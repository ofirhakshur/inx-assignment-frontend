# INX Order Book Frontend

React app for real-time BTC/USD order book visualization.

## What it does

- Fetches order book data from backend
- Displays top 10 bids and asks
- Shows Price / Amount / Total
- Highlights best bid and best ask
- Updates every 1 second

---

## Tech Stack

- React
- TypeScript
- Vite

---

## How to run

npm install
npm run dev

---

## Backend dependency

Backend must be running on:

http://localhost:3000

---

## API used

GET /api/orderbook

Response:

{
"bids": [[price, amount]],
"asks": [[price, amount]]
}

---

## Data flow

- Fetch backend every 1 second
- Sort bids descending
- Sort asks ascending
- Render top 10 levels

---

## UI

- Bids on left
- Asks on right
- Columns: Price | Amount | Total
- Best bid highlighted in green
- Best ask highlighted in red

---

## Notes

- No WebSocket in frontend
- All real-time updates come from backend API
- UI optimized using memoized sorting
