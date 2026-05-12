# MCP Client

A TypeScript client that connects to `my-mcp-server` and calls its tools.

---

## How the Client Connects to the Server

The client uses **stdio transport** — it launches the server as a child process
and communicates through stdin/stdout. You do NOT need to manually start the
server; the client handles that automatically.

```
┌─────────────────┐   stdin/stdout   ┌─────────────────┐
│   mcp-client    │ ◄──────────────► │   mcp-server    │
│  (this project) │                  │  (child process) │
└─────────────────┘                  └─────────────────┘
```

---

## Prerequisites

- Node.js 18+
- The `mcp-server` must be **built first** (see Step 1 below)

---

## Setup Instructions

### Step 1 — Build the server first

The client needs the compiled server JS to exist before it can run.

```bash
cd /Users/lpkollagmail.com/Documents/codebase/mcp-server
npm install
npm run build
```

You should now have:
```
mcp-server/
└── build/
    └── index.js   ← the client will launch this
```

### Step 2 — Configure the server path in the client

Open `src/client.ts` and confirm this line matches your actual server path:

```typescript
const SERVER_PATH =
  "/Users/lpkollagmail.com/Documents/codebase/mcp-server/build/index.js";
```

Update it if you placed the server folder somewhere different.

### Step 3 — Install client dependencies

```bash
cd /Users/lpkollagmail.com/Documents/codebase/mcp-client
npm install
```

### Step 4 — Build the client

```bash
npm run build
```

### Step 5 — Run the client

```bash
npm start
```

---

## Expected Output

```
✅ Connected to MCP server

📦 Available tools:
   • echo — Echoes back the message you send. Useful for testing the connection.
   • calculator — Performs basic arithmetic operations: add, subtract, multiply, divide.
   • get-current-time — Returns the current date and time.

🔁 Calling: echo
   Result: Echo: Hello from the MCP client!

🧮 Calling: calculator (add)
   Result: 42 + 58 = 100

🧮 Calling: calculator (divide)
   Result: 100 ÷ 4 = 25

🧮 Calling: calculator (divide by zero)
   Result: Error: Cannot divide by zero.

🕐 Calling: get-current-time (UTC)
   Result: Current time (UTC): Saturday, May 9, 2026 at 12:00:00 PM UTC

🕐 Calling: get-current-time (Houston)
   Result: Current time (America/Chicago): Saturday, May 9, 2026 at 7:00:00 AM CDT

✅ All done!
```

---

## Troubleshooting

| Error | Fix |
|-------|-----|
| `Cannot find module` | Make sure you ran `npm run build` in the server folder |
| `ENOENT: no such file` | Check `SERVER_PATH` in `src/client.ts` points to the right location |
| `Connection refused` | The server path is wrong or the server build is missing |

---

## Project Structure

```
mcp-client/
├── src/
│   └── client.ts     # Client code — edit SERVER_PATH here
├── build/            # Compiled JS (generated after npm run build)
├── package.json
├── tsconfig.json
└── README.md
```
