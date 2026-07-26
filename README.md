# ⚒️ StellarForge

<div align="center">

**A Decentralized Freelance Marketplace on Stellar**

*Post gigs, deliver milestones, and get paid instantly — secured by Soroban smart contracts*

[![Network](https://img.shields.io/badge/Network-Stellar_Testnet-06b6d4?style=for-the-badge&logo=stellar)](https://stellar.expert/explorer/testnet)
[![Built for RiseIn](https://img.shields.io/badge/Built_for-RiseIn_Level_3-10b981?style=for-the-badge)](https://www.risein.com/)

</div>

---

## 📌 Submission Links

| Resource | Link |
|----------|------|
| **🌍 Live Demo App** | [stellarforge.netlify.app](https://stellarforge.netlify.app/) |
| **🎥 Demo Video** | [Watch on Google Drive](https://drive.google.com/file/d/1v3pDnLrf_hNgqLtRHn33UgUV64BfRDxL/view?usp=sharing) |

---

## 📋 Table of Contents

1. [Overview](#-overview)
2. [Why Stellar?](#-why-stellar)
3. [Features](#-features)
4. [Architecture](#-architecture)
5. [Smart Contracts](#-smart-contracts)
6. [Technology Stack](#-technology-stack)
7. [Folder Structure](#-folder-structure)
8. [Local Development](#-local-development)
9. [Environment Variables](#-environment-variables)
10. [Smart Contract Deployment](#-smart-contract-deployment)
11. [Testing](#-testing)
12. [Roadmap](#-roadmap)

---

## 🔴 Overview

Freelancers and clients struggle with trust. Traditional platforms charge high fees, hold payments indefinitely, and act as centralized intermediaries.

**StellarForge** eliminates the middleman using programmable Soroban smart contracts. Clients lock payment in an on-chain escrow vault before work begins. Funds are released automatically per milestone upon approval — no platform fees, no payment delays, no trust required.

---

## 🖼️ Application UI

<div align="center">
  <img src="submission%20assets/ui.png" alt="StellarForge Dashboard UI" width="800" />
  <br/>
  <br/>
  <img src="submission%20assets/ui2.png" alt="StellarForge Gig UI" width="800" />
  <br/>
  <br/>
  <img src="submission%20assets/ui3.png" alt="StellarForge Escrow UI" width="800" />
</div>

---

## 🌟 Why Stellar?

| Stellar Property | StellarForge Benefit |
|-----------------|---------------------|
| **~5 second finality** | Freelancers receive payouts instantly |
| **Sub-cent fees ($0.00001)** | Enables micro-milestone payments |
| **Soroban Inter-Contract Calls** | Gig Contract securely commands the Escrow Contract |

---

## ✨ Features

- **On-Chain Escrow**: Funds locked in a Soroban vault until milestones are approved
- **Milestone Payments**: Break complex projects into individually funded deliverables
- **On-Chain Reputation**: Reviews and ratings stored on the Stellar ledger
- **Wallet Integration**: Freighter, xBull, and Albedo support via Stellar Wallets Kit
- **Real-Time Events**: Live event streaming from Soroban contracts
- **Dashboard Analytics**: Track earnings, spending, active gigs, and reputation
- **Responsive Design**: Mobile-first UI with glassmorphism and gradient accents
- **Error Monitoring**: Sentry integration for production stability
- **Product Analytics**: PostHog for usage tracking

---

## 🏗️ Architecture

StellarForge uses three Soroban smart contracts communicating via Inter-Contract Calls (ICC):

```
Step 1:  Client calls create_job()          → Gig created with status: Open
Step 2:  Client calls fund_job()            → Escrow locks XLM
                                              Escrow ICCs → Gig mark_funded()
Step 3:  Freelancer calls accept_job()      → Gig status: InProgress
Step 4:  Freelancer calls submit_milestone() → Gig status: UnderReview
Step 5:  Client calls approve_milestone()   → Gig ICCs → Escrow release_milestone()
```

---

## 📜 Smart Contracts

### Gig Contract (Job Manager)
Manages the lifecycle of freelance gigs on-chain.
- `create_job()`: Client posts a new gig with milestones.
- `accept_job()`: Freelancer accepts a funded gig.
- `submit_milestone()`: Freelancer submits a deliverable for review.
- `approve_milestone()`: Client approves, triggering escrow release.

### Escrow Contract
Holds XLM in a secure vault, releasing only on instruction from the Gig Contract.
- `fund_job()`: Client locks XLM for a gig.
- `release_milestone()`: Transfers milestone payment to the freelancer.
- `refund()`: Returns remaining XLM to the client if cancelled.

### Reputation Contract
Tracks on-chain reviews and trust scores.
- `submit_review()`: Leave a rating and comment after gig completion.
- `get_reputation()`: Fetch aggregate stats for any address.
- `get_reviews()`: Retrieve all reviews received by an address.

---

## 🛠️ Technology Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, TypeScript, Vite |
| Styling | Tailwind CSS, Inter font |
| Blockchain | Stellar Soroban, Stellar SDK |
| Wallet | Stellar Wallets Kit (Freighter, xBull, Albedo) |
| Smart Contracts | Rust, soroban-sdk 22.0.5 |
| Charts | Recharts |
| Animations | Framer Motion |
| Analytics | PostHog |
| Error Tracking | Sentry |
| Testing | Vitest (frontend), Cargo test (contracts) |
| Deployment | Netlify |

---

## 📁 Folder Structure

```
├── contracts/
│   ├── job-contract/       # Gig lifecycle management (Rust)
│   ├── escrow-contract/    # XLM escrow vault (Rust)
│   └── reputation-contract/ # On-chain reviews (Rust)
├── src/
│   ├── components/
│   │   ├── dashboard/      # ActivityFeed, EarningsChart
│   │   ├── escrow/         # EscrowStatus
│   │   ├── jobs/           # JobCard, MilestoneTimeline, etc.
│   │   ├── layout/         # Navbar, Footer, NotificationBell
│   │   ├── ui/             # Button, Badge, Modal, Skeleton, etc.
│   │   └── wallet/         # WalletButton
│   ├── hooks/              # useWallet, useJobs, useEscrow, etc.
│   ├── lib/
│   │   ├── contracts/      # TypeScript clients for each contract
│   │   ├── constants.ts    # Contract IDs, network config
│   │   ├── stellar.ts      # StellarHelper class
│   │   ├── types.ts        # TypeScript interfaces
│   │   └── analytics.ts    # PostHog wrapper
│   ├── pages/              # Home, Jobs, CreateJob, JobDetail, Dashboard
│   ├── App.tsx             # Router and layout
│   └── main.tsx            # Entry point
├── __tests__/              # Frontend test suite
├── index.html              # HTML entry with SEO meta
├── tailwind.config.js      # Design tokens
├── vite.config.ts          # Build configuration
└── package.json
```

---

## 🚀 Local Development

```bash
# Clone the repository
git clone <repo-url>
cd <repo-folder>

# Install dependencies
npm install

# Copy environment template
cp .env.example .env.local

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`.

---

## 🔐 Environment Variables

Create a `.env.local` file in the project root:

```env
# Contract IDs (deployed on Stellar Testnet)
VITE_GIG_CONTRACT_ID=CBH4SZU7EOPQSXS7U6EI2BQIQ63FCRZUJZGK4HR6NDHGCJFOTIRHCMG3
VITE_ESCROW_CONTRACT_ID=CBTAHRQZH7ML7Z4YSOESJHJPGSVVB6IXC7XZQ5KNN7SNOOG7XUBTDRYA
VITE_REPUTATION_CONTRACT_ID=CBKMFJLPQF3KI72GT5VJXFU56AE2V5JPZC2F44OUM4T67SL52VV4EKSH

# Stellar RPC
VITE_STELLAR_RPC_URL=https://soroban-testnet.stellar.org
```

---

## 🔗 Smart Contract Deployment

Deploy each contract to Stellar Testnet using the Soroban CLI:

```bash
# Build contracts
cd contracts/job-contract && cargo build --target wasm32-unknown-unknown --release
cd ../escrow-contract && cargo build --target wasm32-unknown-unknown --release
cd ../reputation-contract && cargo build --target wasm32-unknown-unknown --release

# Deploy (replace with your secret key)
soroban contract deploy \
  --wasm target/wasm32-unknown-unknown/release/gig_contract.wasm \
  --source <YOUR_SECRET_KEY> \
  --network testnet

# Copy the returned contract IDs to your .env.local
```

---

## ⚙️ CI/CD Pipeline

StellarForge uses automated continuous integration and deployment pipelines to ensure code quality and seamless releases.

<div align="center">
  <img src="submission%20assets/cicd.png" alt="StellarForge CI/CD Pipeline" width="800" />
</div>

---

## 🧪 Testing

```bash
# Frontend tests
npm run test

# Smart contract tests
cd contracts/job-contract && cargo test
cd ../escrow-contract && cargo test
cd ../reputation-contract && cargo test
```

---

## 🗺️ Roadmap

### ✅ Level 3 — Complete
- Three Soroban smart contracts with Inter-Contract Communication
- React + TypeScript frontend with wallet support
- Testnet deployment pipeline
- On-chain reputation system
- Dashboard with analytics and activity feed

### 🔜 Future Plans
- Mainnet deployment
- Dispute resolution mechanism
- Multi-token support (USDC, custom tokens)
- Freelancer profile pages with portfolio
- Gig bidding and negotiation system
- Mobile-optimized PWA

---

## 👨‍💻 Author

**Rohit Ghosh**
*Built for the [RiseIn Stellar dApp Development Program](https://www.risein.com/)*
