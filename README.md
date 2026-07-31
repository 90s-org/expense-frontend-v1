# expense-frontend-v1

Spec 3 of 3 — React (Vite) frontend for the 3-tier Expense Tracker.
Manages categories (with icons) and expenses against the `expense-backend-v1` API.

## Run (dev)

```bash
cp .env.example .env   # set VITE_API_URL to the backend's reachable address
npm install
npm run dev            # serves on :5173
```

## Build & serve (EC2 demo)

```bash
npm run build          # outputs dist/
npm run preview        # serves dist/ on :4173, or use any static file server
```

`VITE_API_URL` must be the backend EC2's **reachable** address (its public IP:8080 if the
browser is outside the VPC), and the backend's security group must allow inbound 8080 from
wherever the browser runs.

## Structure
```
src/
  api.js                # all fetch calls, reads VITE_API_URL
  icons.js              # curated lucide icon set + name→component map
  components/
    CategorySection.jsx
    IconPicker.jsx
    ExpenseForm.jsx
    ExpenseList.jsx
    ExpenseRow.jsx       # display + inline edit
  App.jsx
  main.jsx
  app.css
```

## Behavior
- Categories and expenses load on startup; loading and empty states are shown.
- Creating/editing/deleting either updates React state directly — no page reload.
- Amount input blocks zero, negative, empty, and non-numeric values before submit.
- A 409 on category delete (category still has expenses) shows a friendly inline message
  instead of a raw error; network failures show "Couldn't reach the server".
- Every category and expense row displays its lucide icon.
