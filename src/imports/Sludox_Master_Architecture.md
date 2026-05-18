# **Sludox Master Architecture Document**

## **1\. Technical Summary**

Sludox is a Web3-native multiplayer Ludo game built on the Stellar blockchain. The architecture is designed to overcome traditional blockchain friction (latency and constant wallet prompts) by utilizing a **Hybrid State Machine** (Authoritative NestJS backend) combined with **Soroban Session Keys**. This ensures \<1s perceived gameplay latency while maintaining on-chain financial integrity for micro-stakes (0.2 XLM buy-ins and 0.05 XLM capture payouts).

## **2\. High-Level System Overview**

The system follows a modular Monorepo structure. A NestJS backend manages the real-time game loop and WebRTC signaling, while a Soroban smart contract handles the escrow and atomic payouts.

graph TB  
    %% Clients  
    Client1\["Game Client 1 (Next.js)"\]  
    Client2\["Game Client 2 (Next.js)"\]  
      
    subgraph Live\_App\_Layer \["Live App Layer (State & Audio)"\]  
        Gateway\["NestJS Gateway Server"\]  
        Redis\[("Redis Cache")\]  
        Signaling\["WebRTC Signaling Service"\]  
    end

    subgraph Audio\_Mesh\_Layer \["Audio Mesh Layer"\]  
        Client1 \<--\> |"Direct P2P WebRTC Audio Streams"| Client2  
    end

    subgraph Persistence\_Blockchain \["Persistence & Blockchain"\]  
        Postgres\[("PostgreSQL DB")\]  
        TxQueue\["BullMQ Worker"\]  
        Soroban\["Soroban Smart Contracts"\]  
    end

    %% Interactions  
    Client1 \-- "WebSocket: Moves & Signaling" \--\> Gateway  
    Client2 \-- "WebSocket: Moves & Signaling" \--\> Gateway  
    Gateway \<--\> Redis  
    Gateway \-- "Match Logs" \--\> Postgres  
    Gateway \-- "Dispatch Events" \--\> TxQueue  
    TxQueue \-- "On-chain Settlement" \--\> Soroban

## **3\. Technology Stack Specification**

| Layer | Technology | Version | Rationale |
| :---- | :---- | :---- | :---- |
| **Frontend** | Next.js (App Router) | 14.x | React-based high-performance UI. |
| **Backend** | NestJS (TypeScript) | 10.x | Modular, authoritative state engine. |
| **Smart Contracts** | Soroban Rust SDK | v21.x | Stellar-native micro-stakes execution. |
| **Voice Chat** | WebRTC (Native) | P2P | Zero-server-cost audio streaming. |
| **Real-time** | Socket.io | 4.x | Signaling and low-latency state sync. |
| **Cache** | Redis | 7.x | Turn timers (15s) and matchmaking. |
| **Database** | PostgreSQL | 16.x | Historical auditing and Loss Tickets. |

## **4\. Key Architectural Decisions (ADRs)**

* **ADR 01: Session Key Delegation:** Users sign a one-time approval via Freighter. The backend uses an ephemeral session key to sign roll\_dice and move\_token transactions, eliminating mid-game pop-ups.  
* **ADR 02: 15s AI Failover Loop:** The server tracks turn timers in Redis. If a player exceeds 15s, a deterministic AI move is executed to keep the game velocity high.  
* **ADR 03: P2P Voice Mesh:** To avoid high server costs, audio is routed Peer-to-Peer. The NestJS server only acts as the "Signaling Server" to exchange WebRTC SDP/ICE candidates.  
* **ADR 04: Async Financial Settlement:** Mid-game payouts (0.05 XLM) are triggered by the server but processed via an async queue (BullMQ) to ensure game UI doesn't wait for ledger confirmation.

## **5\. Project Structure (AI-Agent Optimized)**

sludox-workspace/  
├── contracts/             \# Soroban Rust Logic  
│   └── src/  
│       ├── lib.rs         \# Contract Entry (initialize\_match, execute\_capture)  
│       └── types.rs       \# Shared enums and error codes  
├── backend/               \# Authoritative State Engine  
│   └── src/  
│       ├── auth/          \# Session Key Handshake  
│       ├── match/         \# Ludo Rules & Failover Logic  
│       ├── voice/         \# WebRTC Signaling Gateway  
│       └── blockchain/    \# Soroban Bridge & Tx Queue  
└── frontend/              \# Game UI  
    └── src/  
        ├── hooks/         \# useWallet, useGameSocket, useVoiceChat  
        └── components/    \# Board, Dice, AudioControls  
