# **Sludox Product Requirements Document (PRD)**

## **Intro**

Sludox is a Web3-native, multiplayer casual board game built on the Stellar blockchain. By combining the universally recognized gameplay loops of Ludo with micro-stakes staking, rapid turn pacing, and an innovative "Loser's Rebate" pool, Sludox bridges the gap between Web2 casual mobile gaming and Web3 real-money mechanics.

The platform resolves the high transaction friction typical of Web3 games through Stellar/Soroban smart contract session keys, providing a high-velocity, low-cost competitive environment.

## **Goals and Context**

* **Project Objectives:** Create an accessible, frictionless, real-money casual gaming experience that leverages blockchain mechanics without sacrificing the fast-paced nature of mobile multiplayer games.  
* **Measurable Outcomes:** \* Frictionless transaction experience with under 1-second perceived latency during game moves.  
  * High player retention driven by micro-incentives and rebate mechanics.  
* **Success Criteria:** Complete delivery of an MVP allowing global matchmaking, real-time token capture payouts, automated AI failover, and automated daily rebate calculations.  
* **Key Performance Indicators (KPIs):**  
  * Average time to match cross-players in global queue \< 30 seconds.  
  * Smart contract execution fee cost per move \< 0.0001 XLM.  
  * Session key authorization success rate \> 99%.

## **Scope and Requirements (MVP / Current Version)**

### **Functional Requirements (High-Level)**

* **Wallet Authentication & Session Management:**  
  * Integrate with Freighter and Albedo wallets.  
  * Implement ephemeral, restricted session keys via Soroban smart contracts valid for 60 minutes per match to sign actions automatically.  
* **Matchmaking & Lobbies:**  
  * **Global Queue:** Automated player pairing based on selected micro-stake tiers (Base Tier \= 0.2 XLM).  
  * **Private Lobbies:** Ability to create peer-to-peer rooms accessible via a shareable link.  
* **Core Gameplay Loop (Ludo Ruleset):**  
  * 4-player turn-based board mechanics synchronized in real time.  
  * Strict 15-second turn timer for roll/move choices.  
  * **AI Failover:** Automatic AI takeover if a player disconnects or expires their turn timer twice. Their stake stays in the table pool.  
* **Economic Mechanics:**  
  * **Mid-Game Capture Payouts:** Capturing an opponent’s token instantly transfers **0.05 XLM** from the victim's remaining stake to the capturer's wallet.  
  * **Platform Rake:** 5% (**0.04 XLM** per player base tier) collected into a Daily Loss Pool.  
  * **Winner Payout:** The remaining balance of the table pot awarded automatically upon match completion.  
* **The Loser's Rebate:**  
  * Generation of "Loss Tickets" for defeated players proportional to tokens lost, granting entries into a decentralized daily pool distribution.

### **Non-Functional Requirements (NFRs)**

* **Performance:** High-velocity state synchronization between the off-chain game state engine and the on-chain Soroban contract to ensure sub-second UI update feedback loops.  
* **Scalability:** Concurrent support for up to 10,000 active game channels.  
* **Reliability/Availability:** Automated session key recovery and secure transaction escrow management via smart contracts.  
* **Security:** Cryptographic containment of session keys scoped exclusively to the specific game contract and match ID.  
* **Usability/Accessibility:** Mobile-First Progressive Web App (PWA) framework focusing on a high-velocity interface that highlights real-time balance changes.

### **Economic Matrix Summary**

| Metric | Base Tier Specification |
| :---- | :---- |
| **Individual Buy-In** | 0.2 XLM |
| **Total Table Pot** | 0.8 XLM |
| **Platform Fee / Rake** | 5% (0.04 XLM) — Redirected to Daily Loss Pool |
| **Capture Reward** | 0.05 XLM (Subtracted from victim's remaining stake) |
| **Winner Payout** | Remaining balance of the table pot |

## **Initial Architect Prompt**

Based on the requirements analysis for the Sludox application, I've compiled the following technical guidance to inform your architectural and smart contract decisions:

### **Technical Infrastructure**

* **Hosting/Deployment:** Cloud infrastructure supporting a low-latency WebSockets layer alongside a Mobile-First Progressive Web App (PWA).  
* **Blockchain Core:** Stellar Network using Soroban Smart Contracts written in Rust for the game escrow, match logic, session verification, and rewards distribution.  
* **Wallet Infrastructure:** Web3 integration with Freighter and Albedo browser/mobile wallet extensions.

### **Technical Constraints**

* **Session Keys:** Design an ephemeral key system utilizing Soroban smart contracts. The user signs once at table entry, generating a session key scoped tightly to that specific contract instance and Match ID, automatically expiring after 60 minutes.  
* **State Synchronization:** Build a hybrid state management architecture. The heavy frame-by-frame turn-timer actions must resolve off-chain via a secure real-time server layer, with critical state alterations (buy-ins, token captures, game completion) securely anchored and settled on the Soroban smart contract.  
* **Transactional Atomicity:** Capture rewards (0.05 XLM) must be immediately deducible from the victim's escrowed stake and credited to the capturer's address in a safe, atomic contract routine mid-game.

### **Local Development & Testing Requirements**

* Comprehensive local workspace mirroring Soroban network conditions (Stellar Quickstart Docker image recommended).  
* Mock environment scripts capable of simulating multi-party wallet interactions, sudden player disconnects to test AI failover state machines, and rapid-fire transaction loads.

# **Epic 1: Core Framework, Wallet Auth & Session Keys**

**Goal:** Establish the underlying infrastructure, Stellar/Soroban connectivity, and ephemeral session key mechanics.

### **Story 1.1: Web3 Wallet Integration (Freighter & Albedo)**

* **User Story:** As a player, I want to connect my Freighter or Albedo wallet so that I can authenticate and fund my sessions.  
* **Requirements:**  
  * Build UI connection components for Freighter and Albedo.  
  * Implement public key derivation and balance validation.  
* **Acceptance Criteria:**  
  * AC1: User can pick wallet provider via a prompt.  
  * AC2: Successful connection displays accurate XLM balance.

### **Story 1.2: Ephemeral Session Key Generation**

* **User Story:** As a player, I want to authorize an ephemeral session key once per session so that I do not have to manually approve every single roll or move.  
* **Requirements:**  
  * Architect client-side key pair generation upon match confirmation.  
  * Scope permissions to Match ID with a 60-minute expiration.  
* **Acceptance Criteria:**  
  * AC1: Session registration maps the ephemeral key to the player's primary address on the contract.  
  * AC2: Calls signed by the key after 60 minutes are rejected.

# **Epic 2: Matchmaking & Lobby Management**

**Goal:** Provide systems for pairing players globally or via custom links.

### **Story 2.1: Global Matchmaking Queue**

* **User Story:** As a player, I want to queue for a Base Tier match so that the engine pools me with three other players at the 0.2 XLM stake.  
* **Requirements:**  
  * Global pooling manager separating entries by tier.  
* **Acceptance Criteria:**  
  * AC1: When 4 players fill the bucket, the match room instance is triggered.

### **Story 2.2: Private Peer-to-Peer Lobbies**

* **User Story:** As a player, I want to create a custom room and invite friends via a link.  
* **Requirements:**  
  * Generate shareable URLs with room identity tokens.  
* **Acceptance Criteria:**  
  * AC1: Visiting the deep link channels the player directly into the lobby.

# **Epic 3: Core Real-Time Gameplay Engine**

**Goal:** Implement the physical board, turn synchronization, and AI fail-safes.

### **Story 3.1: Synchronized Board Engine & Turn Timers**

* **User Story:** As a player, I want rapid Ludo movements governed by a 15-second clock.  
* **Requirements:**  
  * 4-color grid matrix config.  
  * Server-side clock for turn allocation.  
* **Acceptance Criteria:**  
  * AC1: Countdown clocks display to all active viewers.

### **Story 3.2: AI Failover State Machine**

* **User Story:** As a player, I want an AI to take over if an opponent stalls or drops.  
* **Requirements:**  
  * Track timer strikes; shift seat to AI after 2 strikes or total socket drop.  
* **Acceptance Criteria:**  
  * AC1: Seat shifts to AI seamlessly without pausing the game.

# **Epic 4: On-Chain Escrow & Economic Logic**

**Goal:** Encode the smart contract logic for buy-ins, captures, and rebates.

### **Story 4.1: Smart Contract Escrow**

* **User Story:** As a player, I want my 0.2 XLM buy-in held securely in escrow to guarantee the prize pool.  
* **Requirements:**  
  * Soroban method to lock 0.2 XLM.  
* **Acceptance Criteria:**  
  * AC1: Escrow successfully locks 0.8 XLM total for a 4-player match.

### **Story 4.2: Real-Time Token Capture Payouts**

* **User Story:** As a player, when I capture an opponent, I want an immediate 0.05 XLM mid-game payout.  
* **Requirements:**  
  * Detect collisions; trigger atomic transfer of 0.05 XLM from victim stake to capturer.  
* **Acceptance Criteria:**  
  * AC1: Contract reflects the balance shift mid-game.

### **Story 4.3: Platform Rake & Loser's Rebate**

* **User Story:** As a loser, I want Loss Tickets based on tokens lost to enter the daily rebate pool.  
* **Requirements:**  
  * Deduct 5% rake to Daily Loss Pool.  
  * Calculate and issue Loss Tickets upon match completion.  
* **Acceptance Criteria:**  
  * AC1: Rake is routed correctly; defeated players receive ticket balance updates.

# **PM Requirements Validation Summary**

| Category | Status | Notes |
| :---- | :---- | :---- |
| 1\. Problem Definition | PASS | Clearly defined Web3 casual gaming niche. |
| 2\. MVP Scope Definition | PASS | Focused on Base Tier (0.2 XLM) and core loops. |
| 4\. Functional Requirements | PASS | Covered in detail across Epics 1-4. |
| 7\. Technical Guidance | PASS | Detailed Architect prompt included. |

**Final Decision: READY FOR ARCHITECT**