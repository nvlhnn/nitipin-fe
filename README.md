# Nitipin — Frontend

Web frontend for **Nitipin**, a peer-to-peer jastip (personal shopper) marketplace that connects travelers with shoppers. Built with [Next.js](https://nextjs.org/) and TypeScript.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 4 |
| UI Components | Radix UI + shadcn/ui |
| State Management | Zustand |
| Data Fetching | TanStack React Query + Axios |
| Icons | Lucide React |
| Notifications | react-hot-toast |
| Theming | next-themes |

## Features / Pages

- **Auth** — Login, register, Google OAuth
- **Onboarding** — New user setup flow
- **Marketplace** — Browse & search item requests
- **Dashboard**
  - **Trips** — Create & manage trips, view trip details
  - **Requests** — Manage item requests
  - **Wallet** — Balance, transactions, top-up
  - **Settings** — Profile & account settings
- **Messages** — Real-time chat interface
- **Admin** — Admin management panel

## Prerequisites

- **Node.js** ≥ 18
- **Backend API** running (see [nitipin-be](https://github.com/nvlhnn/nitipin-be))

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/nvlhnn/nitipin-fe.git
cd nitipin-fe
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run test` | Run smoke tests |

## Project Structure

```
src/
├── app/
│   ├── (auth)/          # Login & register pages
│   ├── (marketplace)/   # Public marketplace browse
│   ├── admin/           # Admin panel
│   ├── dashboard/       # User dashboard (trips, requests, wallet, settings)
│   ├── messages/        # Chat / messaging
│   ├── onboarding/      # New user onboarding
│   ├── welcome/         # Welcome / landing
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Home page
│   └── globals.css      # Global styles
├── components/          # Reusable UI components (shadcn/ui based)
├── lib/
│   ├── api/             # API client & service functions
│   ├── auth/            # Auth utilities (Google OAuth)
│   ├── stores/          # Zustand stores
│   ├── types/           # TypeScript type definitions
│   └── utils.ts         # Shared utilities
└── proxy.ts             # API proxy configuration
```

## Related

- **Backend**: [nitipin-be](https://github.com/nvlhnn/nitipin-be)
