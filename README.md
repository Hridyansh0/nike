# Nike Store - 3D E-Commerce Experience

A modern Nike e-commerce website built with Next.js 16, featuring 3D animated elements, interactive product cards with holographic effects, and a fully functional shopping cart.

## Tech Stack

- **Framework**: Next.js 16 (App Router, TypeScript)
- **Styling**: Tailwind CSS 4
- **Database**: Neon PostgreSQL (serverless)
- **ORM**: Drizzle ORM
- **State Management**: Zustand (persisted cart)
- **3D/Animations**: Three.js, React Three Fiber, React Three Drei, Framer Motion
- **Linting**: ESLint

## Pages

1. **Home** (`/`) — 3D animated hero, featured drops, all products grid
2. **Men** (`/men`) — Men's + unisex shoes
3. **Women** (`/women`) — Women's + unisex shoes
4. **About** (`/about`) — 360° rotating 3D shoe, store info, Google Maps embed
5. **Cart** (`/cart`) — Full cart management with quantity controls

## Features

- 3D interactive hero scene with floating geometric shapes
- Holographic product cards with mouse-tracking parallax
- 360° rotating 3D shoe model on About page
- Animated counters for company stats
- Persistent shopping cart (localStorage via Zustand)
- Server Components for data fetching (Drizzle → Neon PostgreSQL)
- Responsive design with mobile navigation
- Dark theme throughout

## Getting Started

### Prerequisites

- Node.js 20+
- A [Neon](https://neon.tech) PostgreSQL database

### Setup

1. Clone the repo and install dependencies:

```bash
npm install
```

2. Copy `.env.example` to `.env` and add your Neon database URL:

```bash
cp .env.example .env
# Edit .env with your DATABASE_URL
```

3. Push the schema and seed the database:

```bash
npm run db:push
npm run db:seed
```

4. Start the dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Database Schema

The `products` table stores Nike shoe data:

| Column      | Type          | Description                        |
|-------------|---------------|------------------------------------|
| id          | serial (PK)   | Auto-incrementing ID               |
| name        | text          | Product name                       |
| slug        | text (unique) | URL-safe identifier                |
| description | text          | Product description                |
| price       | numeric(10,2) | Price in USD                       |
| gender      | enum          | men / women / unisex               |
| color       | text          | Color name                         |
| color_hex   | text          | Hex color code                     |
| sizes       | text[]        | Available sizes                    |
| image_url   | text          | Nike CDN image URL                 |
| category    | text          | running / lifestyle / jordan / etc |
| in_stock    | boolean       | Availability flag                  |
| featured    | boolean       | Featured on homepage               |
| created_at  | timestamp     | Creation timestamp                 |

20 sample Nike products are seeded including Air Max 90, Air Force 1, Dunk Low, Jordan 1, Pegasus 41, Vaporfly, and more.
