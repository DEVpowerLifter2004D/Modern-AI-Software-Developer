# Nihongo Quick

Japanese vocabulary learning app built with React + Vite + TypeScript (client) and Node.js + Express + TypeScript + Prisma + SQLite (server).

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy the environment example and fill in values:
   ```bash
   cp .env.example .env
   ```
3. Set up the database:
   ```bash
   cd server
   npx prisma migrate dev --name init
   npx prisma generate
   cd ..
   ```
4. Run the app (client + server):
   ```bash
   npm run dev
   ```

- Client: http://localhost:5173
- Server: http://localhost:3000

## Test
```bash
npm test
```

## Tech stack
- React + Vite + TypeScript
- Node.js + Express + TypeScript
- Prisma ORM with SQLite
- zod validation
