# SkillChain UI

## Overview
A React + TypeScript + Vite frontend for interacting with SkillChain smart contracts (SkillToken, StakingNFT, LicenseNFT) via ethers.js and MetaMask.

## Project Architecture
- **Framework**: React 19 with TypeScript
- **Build Tool**: Vite 7
- **Blockchain**: ethers.js v6 for Ethereum contract interaction
- **Components**: `LicenseRequest`, `Staketool`
- **Hooks**: `useContract`, `useWallets`
- **Config**: `src/configs.ts` – contract addresses, backend URL, chain config

## Key Files
- `vite.config.ts` – Vite config (port 5000, all hosts allowed)
- `src/main.tsx` – App entry point
- `src/configs.ts` – Contract addresses and environment config
- `src/abi/` – Contract ABI JSON files

## Environment Variables
- `VITE_BACKEND_URL` – Backend API URL (defaults to http://localhost:8080)

## Recent Changes
- 2026-02-16: Initial Replit setup
  - Configured Vite to use port 5000 with `host: 0.0.0.0` and `allowedHosts: true`
  - Fixed `process.env` usage to `import.meta.env` for Vite compatibility
  - Configured static deployment (build output in `dist/`)
