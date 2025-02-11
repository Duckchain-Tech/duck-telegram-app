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

