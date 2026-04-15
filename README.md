# Kitchen + Kocktails Clone

A full-stack Next.js 14 restaurant site with a working reservation flow, persistent to-go ordering, checkout storage, and order recall.

## Stack

- Next.js 14 App Router
- TypeScript
- Tailwind CSS
- Prisma + SQLite
- Lucide React
- Framer Motion

## Features

- Browse the menu by category and add items to a cart
- Persist cart data in the browser while building an order
- Submit reservations to the database and receive a confirmation code
- Submit to-go orders through checkout and store full order details
- Recall saved orders later using the generated order number
- Manage menu items, locations, reservations, and orders through Prisma

## Getting Started

1. Install dependencies

```bash
npm install
```

2. Create your environment file

```bash
copy .env.example .env
```

3. Push the Prisma schema and generate the client

```bash
npx prisma db push
npx prisma generate
```

4. Seed the local database

```bash
npm run db:seed
```

5. Start the dev server

```bash
npm run dev
```

Open `http://localhost:3000` or pass a custom port such as `npm run dev -- --port 3001`.

## Main Routes

| Route | Purpose |
| --- | --- |
| `/` | Marketing homepage |
| `/menu` | Live menu with cart builder |
| `/checkout` | Checkout form that stores orders |
| `/orders` | Order lookup page |
| `/orders/[orderNumber]` | Saved order details |
| `/reservations` | Reservation form with confirmation code |
| `/admin` | Internal dashboard for recent orders and reservations |
| `/locations` | Restaurant locations |
| `/catering` | Catering inquiry form |
| `/gift-cards` | Gift card landing page |

## API Routes

| Endpoint | Method | Purpose |
| --- | --- | --- |
| `/api/menu` | `GET` | List available menu items |
| `/api/locations` | `GET` | List locations |
| `/api/reservations` | `GET`, `POST` | Read and create reservations |
| `/api/orders` | `GET`, `POST` | Read and create orders |
| `/api/orders/[orderNumber]` | `GET` | Fetch one saved order |
| `/api/catering` | `POST` | Save a catering inquiry |

## Repo Notes

- `.env`, SQLite database files, logs, and build output are ignored in `.gitignore`
- Use `.env.example` as the starting point for local setup
- Run `npm run lint` and `npm run build` before pushing changes
