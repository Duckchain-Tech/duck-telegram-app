# DuckChain Telegram Mini App — Frontend

> **The chain where AI agents live, earn, and grow.**

DuckChain is a Telegram Mini App (TMA) that serves as the primary user interface for the DuckChain ecosystem — an EVM-compatible blockchain built for AI agents. This repository contains the Next.js-based frontend that runs inside Telegram's WebApp environment, providing users with access to quests, airdrops, staking, ISO participation, NFT cards, referrals, leaderboards, and AI-powered features.

---

## Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Project Structure](#project-structure)
- [Pages & Features](#pages--features)
- [Wallet Integrations](#wallet-integrations)
- [API Layer](#api-layer)
- [State Management](#state-management)
- [Styling System](#styling-system)
- [Animations & Media](#animations--media)
- [Build & Deployment](#build--deployment)
- [Development Notes](#development-notes)

---

## Overview

The DuckChain TMA frontend is designed to run exclusively inside the Telegram WebApp container. It authenticates users via Telegram's `initData` mechanism, renders a mobile-first UI constrained to a maximum width of 480 px (with a desktop preview wrapper for wider screens), and communicates with the DuckChain backend over a standard REST API.

Key characteristics:

- **Telegram-native** — all auth flows rely on `Telegram.WebApp.initData`; the app does not function outside Telegram without the `DEV` env flag.
- **Static export** — built with `next export` (`output: "export"`), producing a purely static bundle that can be hosted on any CDN without a Node.js server.
- **Multi-wallet** — supports TON Connect, OKX Wallet (EVM + TON), and Tomo Wallet for on-chain interactions across the DuckChain and TON networks.
- **Responsive root font scaling** — the root `font-size` is dynamically adjusted based on viewport width to achieve `rem`-based fluid layouts on all mobile devices.

---

## Tech Stack

| Category | Library / Tool | Version |
|---|---|---|
| Framework | Next.js | 14.2.5 |
| Language | TypeScript | ^5 |
| UI | React | ^18 |
| Styling | Tailwind CSS | ^3.4.1 |
| State — global | Zustand | ^4.5.2 |
| State — server | SWR | ^2.2.5 |
| TON Wallet | @tonconnect/ui-react | ^2.0.9 |
| OKX Wallet | @okxconnect/ui | ^1.6.9 |
| Tomo Wallet | @tomo-inc/tomo-telegram-sdk | 1.0.14-beta |
| TON SDK | @ton/ton + @ton/core | ^13 / ^0.56 |
| EVM | ethers (via @ethersproject/*) | ^5.7 |
| EVM | web3 | ^4.12.1 |
| Particle Network | @particle-network/aa + auth-core-modal | 1.5.x |
| Telegram SDK | @telegram-apps/sdk-react | ^1.1.3 |
| Date/Time | dayjs | ^1.11.13 |
| Animations | lottie-web | ^5.12.2 |
| SVGA Player | svgaplayerweb | ^2.3.2 |
| i18n | @lingui/core + react + macro | ^4.11.1 |
| Class merging | tailwind-merge + cva | ^2.3.0 / 1.0.0-beta |
| Clipboard | copy-to-clipboard | ^3.3.3 |
| Debug | vconsole | ^3.15.1 |
| Package manager | pnpm | — |

---

## Prerequisites

Before running this project locally, ensure you have:

- **Node.js** >= 18.x (LTS recommended)
- **pnpm** >= 8.x — install via `npm install -g pnpm`
- A **Telegram account** and a test bot with WebApp configured (for real device testing)
- Access to the DuckChain backend API (or a mock server)

---

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd tg-duck-fe
```

### 2. Install dependencies

```bash
pnpm install
```

### 3. Configure environment variables

Copy the appropriate env file and fill in the values (see [Environment Variables](#environment-variables) for details):

```bash
cp .env.test .env.local
```

### 4. Start the development server

```bash
# Standard dev server on port 4008
pnpm dev

# Dev server with TEST environment flag
pnpm dev:test
```

Open [http://localhost:4008](http://localhost:4008) in your browser.

> **Note:** Because the app reads `Telegram.WebApp.initData` for authentication, running in a regular browser will fail unless `NEXT_PUBLIC_ENV=DEV` and `NEXT_PUBLIC_TG_INITDATA` are set. In `DEV` mode the `authorization` header is injected from the env variable instead of from the Telegram WebApp context.

---

## Environment Variables

Three environment files are used, selected by the `NODE_ENV` value passed to Next.js:

| File | Purpose |
|---|---|
| `.env.production` | Production build |
| `.env.test` | Test / staging build (`pnpm build:test`) |
| `.env.development` | Local dev (created manually from `.env.test`) |

### Required variables

```env
# Base URL for all API requests (without trailing slash)
NEXT_PUBLIC_DAPP_HTTPS_URL=https://api.duckchain.io

# Environment identifier — controls auth injection
# Accepted values: DEV | TEST | PROD
NEXT_PUBLIC_ENV=DEV

# Telegram initData string used when NEXT_PUBLIC_ENV=DEV
# Copy from Telegram DevTools or a bot test session
NEXT_PUBLIC_TG_INITDATA=query_id=...&user=...
```

> **Security note:** Never commit real `NEXT_PUBLIC_TG_INITDATA` values or production API secrets to version control. The `.env.production` file is listed in `.gitignore` — keep it that way.

---

## Project Structure

```
tg-duck-fe/
├── public/                     # Static assets served at root
│   ├── box.svga                # SVGA animation — box opening
│   ├── change.svga             # SVGA animation — item change
│   └── reward.mp3              # Audio — reward sound effect
│
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── (home)/             # Route group — pages with bottom nav
│   │   │   ├── home/           # Home: ecosystem, applications, exploration
│   │   │   ├── star/           # Star balance & DuckStar actions
│   │   │   ├── event/          # Mainnet events & World prize pool
│   │   │   ├── quests/         # Earn: quest tasks & campaigns
│   │   │   └── airdrop/        # Airdrop token claim & withdrawal
│   │   │
│   │   ├── friends/            # Friends list & referral rewards
│   │   ├── leaderboard/        # Global leaderboard rankings
│   │   ├── explore/            # DApp exploration directory
│   │   ├── card/               # NFT card viewer
│   │   ├── guide/              # New user onboarding guide
│   │   ├── quack-ai/           # Quack AI agent integration
│   │   ├── iso-list/           # ISO project listing
│   │   ├── iso-detail/         # ISO project detail & participation
│   │   ├── iso-reward/         # ISO reward claim
│   │   ├── star-records/       # Star transaction history
│   │   ├── star-notice/        # Star notification center
│   │   ├── box-records/        # Mystery box open history
│   │   ├── egg-records/        # Egg reward history
│   │   ├── deposite-rank/      # Deposit leaderboard
│   │   ├── earned-rewards/     # Earned rewards overview
│   │   ├── assets/             # App-scoped static assets
│   │   │   ├── fonts/          # Exo2, Kavoon, Poppins font files
│   │   │   ├── images/         # Shared image assets
│   │   │   └── json/           # Duck data JSON files
│   │   ├── globals.css         # Global CSS, font-face declarations, keyframes
│   │   ├── layout.tsx          # Root layout — metadata, Telegram script, fonts
│   │   ├── page.tsx            # Entry point — loading screen & route guard
│   │   ├── favicon.svg
│   │   └── type.d.ts           # Global type declarations (Telegram, SVG imports)
│   │
│   ├── components/             # Primitive reusable UI components
│   │   ├── Button/             # Primary action button with loading state
│   │   ├── Clipboard/          # Copy-to-clipboard with feedback
│   │   ├── Countdown/          # Countdown timer display
│   │   └── Popover/            # Toast notification system (success/error/warn)
│   │
│   ├── hooks/                  # Custom React hooks
│   │   ├── api/                # SWR-based API data hooks (one file per domain)
│   │   │   ├── useInfo.ts      # User profile & duck name
│   │   │   ├── useHome.ts      # Ecosystem & application data
│   │   │   ├── useStar.ts      # Star balance & actions
│   │   │   ├── useAirdrop.ts   # Airdrop data & claim
│   │   │   ├── useEvent.ts     # Events & world prize pool
│   │   │   ├── useIso.ts       # ISO projects
│   │   │   ├── useRank.ts      # Leaderboard data
│   │   │   ├── useBox.ts       # Mystery box operations
│   │   │   ├── useCard.ts      # NFT card data
│   │   │   ├── useEgg.ts       # Egg rewards
│   │   │   ├── useCode.ts      # Invite code
│   │   │   ├── useQuackAi.ts   # Quack AI
│   │   │   └── ...             # Other domain hooks
│   │   │
│   │   ├── useDevice.ts        # Viewport width detection
│   │   ├── useInterval.ts      # Safe setInterval hook
│   │   ├── useSwiper.ts        # Touch swipe gesture detection
│   │   ├── useSign.ts          # Wallet message signing
│   │   ├── useNFT.ts           # NFT contract interactions
│   │   ├── useErc20.ts         # ERC-20 token operations
│   │   ├── useABIHandle.ts     # Generic contract call helper
│   │   ├── useSmartAccount.ts  # Particle Network smart account (ERC-4337)
│   │   └── useAAOption.ts      # AA transaction options
│   │
│   ├── provider/               # Wallet context providers
│   │   ├── OkxProvider.tsx     # OKX EVM wallet provider
│   │   ├── OkxTonProvider.tsx  # OKX TON wallet provider
│   │   └── TomProvider.tsx     # Tomo wallet provider
│   │
│   ├── sections/               # Complex feature-level UI sections
│   │   ├── footer/             # Bottom navigation bar (5 tabs)
│   │   ├── wallet/             # Wallet connection modal & button
│   │   ├── AirdropTokens/      # Airdrop token claim UI
│   │   ├── AirdropWithdrawal/  # Withdrawal to external wallet
│   │   ├── AirModal/           # Airdrop info modal
│   │   ├── ISOSetion/          # ISO participation section
│   │   ├── Partner/            # Partner section (with hooks)
│   │   ├── QuestEvent/         # Quest event display
│   │   ├── QuestsCampaign/     # Campaign quest list
│   │   ├── Notice/             # Announcement notice
│   │   ├── Describe/           # Star tip description
│   │   ├── card/               # NFT card display
│   │   ├── input/              # Styled input field
│   │   ├── layout.tsx          # Root layout wrapper (SWR config, TonConnect)
│   │   └── ...                 # Modal, Mask, Empty, Error, Icon, Item, etc.
│   │
│   ├── utils/                  # Pure utility functions
│   │   ├── request.ts          # Fetch wrapper with auth & error handling
│   │   ├── formatNum.ts        # Number formatting (K/M, commas, fixed)
│   │   ├── formatTime.ts       # Timestamp & countdown utilities
│   │   ├── formatAddress.ts    # Wallet address truncation
│   │   ├── formatLever.ts      # Level/tier formatting
│   │   └── share.ts            # Telegram share & external link helpers
│   │
│   └── constants/
│       └── particle.ts         # Particle Network config constants
│
├── next.config.mjs             # Next.js config — static export, webpack polyfills
├── tailwind.config.ts          # Tailwind theme — custom animations, shadows, colors
├── postcss.config.mjs          # PostCSS config
├── tsconfig.json               # TypeScript config
├── package.json
└── pnpm-lock.yaml
```

---

## Pages & Features

### Entry & Onboarding

| Route | Description |
|---|---|
| `/` | Loading screen with animated progress bar. Reads `/user/info` — redirects new users to `/guide`, returning users to `/quests`. |
| `/guide` | Step-by-step onboarding: set duck name, connect TON wallet, bind invite code. |

### Main Tab Navigation (Bottom Nav)

The five-tab bottom navigation is rendered by `src/sections/footer/index.tsx` and is visible on all `(home)` group pages.

| Tab | Route | Description |
|---|---|---|
| Home | `/home` | Ecosystem overview, DApp applications grid, and partner ecosystem carousel. |
| Star | `/star` | DuckStar balance display, star-to-point conversion actions, and records shortcut. |
| Mainnet | `/event/event` | Spin wheel reward event, daily earn panel, referral sharing. |
| Earn | `/quests` | Task & campaign list, level progress, OKX/TON/Tomo wallet-gated tasks. |
| Airdrop | `/airdrop/tokens` | DUCK token airdrop overview; withdrawal to CEX or on-chain address. |

### Secondary Pages

| Route | Description |
|---|---|
| `/friends` | Friends list, referral link sharing, mystery box rewards from referrals. |
| `/leaderboard` | Global top-user ranking with podium display. |
| `/explore` | Curated DApp directory within the DuckChain ecosystem. |
| `/card` | User's NFT card with rarity and attribute details. |
| `/quack-ai` | Quack AI agent interface — bind, configure, and interact with an AI agent. |
| `/iso-list` | Listing of all active and upcoming ISO (Initial Service Offering) projects. |
| `/iso-detail` | Project detail: timeline, tasks, and ticket exchange. |
| `/iso-reward` | Claim ISO participation rewards. |
| `/star-records` | Full history of star transactions (earned, spent, transferred). |
| `/star-notice` | Notification center for star-related announcements. |
| `/box-records` | History of mystery box openings with item details. |
| `/egg-records` | History of egg reward events. |
| `/deposite-rank` | Leaderboard ranked by deposit volume. |
| `/earned-rewards` | Summary of all earned rewards across campaigns. |
| `/event/world` | World event: global prize pool progress and upcoming/ongoing events. |

---

## Wallet Integrations

### TON Connect

Integrated via `@tonconnect/ui-react`. The `TonConnectUIProvider` wraps the entire application in `src/sections/layout.tsx`, pointing to the manifest at `https://duckchain.io/tonconnect-manifest.json`. Used primarily for:

- TON wallet address binding in quests
- Staking and on-chain token operations on the TON network

### OKX Wallet

Integrated via `@okxconnect/ui`. Two providers are available:

- `OkxProvider` (`src/provider/OkxProvider.tsx`) — EVM wallet on the DuckChain network
- `OkxTonProvider` (`src/provider/OkxTonProvider.tsx`) — OKX's TON wallet adapter

Currently imported but conditionally enabled; the providers are commented out in the root layout for most environments and can be re-enabled per deployment requirement.

### Tomo Wallet

Integrated via `@tomo-inc/tomo-telegram-sdk`. Loaded as a dynamic import (`ssr: false`) via `src/provider/TomProvider.tsx` to avoid SSR conflicts with the Telegram WebApp environment. Used for Tomo wallet-gated quest tasks.

### Particle Network (Legacy / Disabled)

`@particle-network/auth-core-modal` and `@particle-network/aa` are present in the dependency tree for ERC-4337 smart account support on DuckChain. The provider and all related hooks (`useSmartAccount.ts`, `useAAOption.ts`) are currently commented out pending re-integration. The `src/constants/particle.ts` file contains the project credentials needed to re-enable them.

---

## API Layer

### Request Utility — `src/utils/request.ts`

All API calls are routed through a central `request<T>()` function that:

1. **Builds the full URL** — relative paths are prefixed with `NEXT_PUBLIC_DAPP_HTTPS_URL`; absolute URLs (`https://...`) are passed through unchanged.
2. **Injects the `authorization` header** — in `DEV` mode uses `NEXT_PUBLIC_TG_INITDATA`; otherwise reads `Telegram.WebApp.initData` at call time.
3. **Supports multiple body encodings** — `rawJson` (application/json), `formUrlencoded`, `formData`, and GET `body` (appended as query string).
4. **Handles response codes** — accepts `200` and `"0000"` as success; maps specific error messages to user-facing `showError()` toasts for known endpoints (wallet bind, airdrop collect).
5. **Returns typed data or `false`** — callers check for `false` to detect errors without throwing.

### SWR Data Hooks — `src/hooks/api/`

Each feature domain has a dedicated hook file. All hooks use SWR with the global fetcher configured in `src/sections/layout.tsx`:

```ts
fetcher: ([url, options, deps]) => {
  if (!deps || deps.every(Boolean)) return request(url, options);
  return false; // suspends fetch until all deps are truthy
}
```

This pattern allows conditional fetching by passing a dependency array as the third element of the SWR key:

```ts
// Only fetch when walletAddress is available
useSWR<TokenBalance>(["/token/balance", {}, [walletAddress]])
```

Mutation hooks use `swr/mutation` with `useSWRMutation` for POST/write operations (e.g., `useBindName`, `useBindCode`).

---

## State Management

Client-side global state is managed with **Zustand** stores, co-located with their related API hooks.

| Store | Location | Purpose |
|---|---|---|
| `useQuackData` | `hooks/api/useInfo.ts` | Duck name, decibel level, eggs, invite code, Particle address |
| `useHome` | `hooks/api/useHome.ts` | Ecosystem tab list for the Home page |

Zustand stores are created with `create()` and accessed directly in components without a Provider — the standard Zustand pattern for React 18. All state setters are included in the store definition alongside the data fields.

---

## Styling System

### Tailwind CSS

The project uses Tailwind CSS 3 with custom extensions defined in `tailwind.config.ts`:

- **Custom animations** — `scalc` (pulse scale), `event_scalc` (breathe effect), `opacity_l` / `opacity_r` (particle float animations for the Star page)
- **Custom box shadows** — `box` (inset bottom shadow for cards), `detail-shadow` (FFDA00 gold glow for ISO detail)
- Classes are merged safely using **`tailwind-merge`** (`twMerge()`) throughout the codebase to prevent conflicting utility class collisions.

### Dynamic Root Font Scaling

`src/sections/layout.tsx` sets the root `font-size` on mount and on every viewport resize:

```ts
document.documentElement.style.fontSize =
  ((clientWidth <= 765 ? clientWidth : 480) / 375) * 16 + "px";
```

This scales the entire UI proportionally across all phone sizes while capping at 480 px on desktop. All components that use `rem` units adapt automatically without any additional breakpoint logic.

### Custom Fonts

Font files are bundled in `src/app/assets/fonts/` and declared with `@font-face` rules in `globals.css`:

| Font | Weights / Styles | Usage |
|---|---|---|
| Exo2 | Regular through Black (+ Italic variants) | Primary UI font (`font-[EXO2]`) |
| Exo | Regular, Medium, SemiBold, Black, ExtraLight | Supplementary headings |
| Kavoon | Regular | Decorative display text |
| Poppins | Medium, SemiBold, Bold | Secondary text elements |

---

## Animations & Media

### SVGA Animations

Two `.svga` files in `public/` are rendered using `svgaplayerweb`:

- `box.svga` — mystery box opening animation (`src/sections/SageBox.tsx`)
- `change.svga` — item swap / change animation (`src/sections/SageChange.tsx`)

The section components manage the SVGA player lifecycle (init, play, destroy) with React `useEffect`.

### Lottie Animations

`lottie-web` is available for JSON-based Lottie animations, used in loading states and reward flows.

### Audio

`public/reward.mp3` is played on reward and spin events via the browser `Audio` API.

---

## Build & Deployment

### Build Commands

```bash
# Production build
pnpm build

# Dev environment build (uses .env.development overrides)
pnpm build:dev

# Test / staging build
pnpm build:test
```

All builds produce a static export in the `out/` directory (configured via `output: "export"` in `next.config.mjs`). Images are unoptimized (`images.unoptimized: true`) for compatibility with static hosting environments.

### Webpack Polyfills

`next.config.mjs` disables the following Node.js built-ins via `resolve.fallback` to prevent bundling errors from crypto and network packages (ethers, TON SDK, web3, etc.):

```
fs, os, path, child_process, net, tls, http2
```

### Deployment

Deploy the `out/` directory to any static hosting service (Vercel static, AWS S3 + CloudFront, Nginx, Cloudflare Pages, etc.). Ensure:

1. **SPA routing** — since there is no server, configure your CDN or reverse proxy to return `index.html` for all paths that do not match a static file.
2. **Telegram Bot WebApp URL** — the bot's menu button URL must point to the hosted domain over HTTPS.
3. **CORS** — the backend API must allow requests from the Telegram WebApp origin (typically `https://web.telegram.org`).

### Lingui i18n (Optional)

The project includes `@lingui/core` for internationalization. The SWC macro plugin is configured but currently commented out in `next.config.mjs`.

```bash
# Extract translatable strings from source
pnpm extract

# Compile message catalogs into runtime format
pnpm compile
```

---

## Development Notes

### Running Outside Telegram

Set the following in your `.env.local` to enable browser-based development without the Telegram WebApp context:

```env
NEXT_PUBLIC_ENV=DEV
NEXT_PUBLIC_TG_INITDATA=<your-test-initdata-string>
```

A valid `initData` string can be obtained from Telegram's test environment via BotFather, or by logging `Telegram.WebApp.initData` from a real device session in a test bot.

### Desktop Preview Mode

When the viewport width exceeds 765 px, the layout renders a centered 480 px container with a yellow-to-gold gradient background. This is purely cosmetic — it mirrors what a desktop user browsing the Telegram web client would see, and is useful for design review without a mobile device.

### Telegram Back Button

The Telegram native back button is shown and hidden automatically based on the current pathname (see `src/sections/layout.tsx`). Pages reached via the bottom tab bar (home, star, event, quests, airdrop) hide the back button. All sub-pages (friends, leaderboard, ISO detail, box records, etc.) show it and wire the `backButtonClicked` event to `router.back()`.

### Adding a New API Hook

1. Create `src/hooks/api/useMyFeature.ts`
2. Define the TypeScript response type interface
3. Return `useSWR<ResponseType>(["/api/endpoint"])` for GET requests
4. Use `useSWRMutation` for POST or write operations
5. If shared global state is needed, add a co-located Zustand store in the same file

### Adding a New Page

1. Create `src/app/my-page/page.tsx` with the `"use client"` directive
2. If the bottom nav should be **hidden** on that page, add the route to the `pathArr` array in `src/sections/footer/index.tsx`
3. If the page should display the Telegram back button, add the route to the `pathname` check array in the `useEffect` inside `src/sections/layout.tsx`

### Toast Notifications

Use the `showError`, `showSuccess`, and `showWarning` helpers from `src/components/Popover/show.ts` to display user-facing feedback. These are global imperative calls that do not require a component to be mounted in the tree.

```ts
import { showError, showSuccess } from "@/components/Popover/show";

showSuccess("Wallet connected successfully.");
showError("Binding failed. Address already linked.");
```

---

## License

Private repository — all rights reserved. Not licensed for public use or redistribution.
