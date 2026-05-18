# **Project Brief: Sludox**

## **1\. Document Control**

* **Project Name:** Sludox  
* **Version:** 1.0  
* **Author:** Gemini (Business Analyst Mode)  
* **Status:** Finalized for Handoff

## **2\. Executive Summary**

Sludox is a Web3-native, multiplayer casual board game built on the Stellar blockchain. By combining the universally recognized gameplay loops of Ludo with micro-stakes staking (![][image1] XLM), rapid turn pacing, and an innovative "Loser's Rebate" pool, Sludox bridges the gap between Web2 casual mobile gaming and Web3 real-money mechanics. It resolves the high transaction friction typical of Web3 games through Stellar/Soroban smart contract session keys, providing a high-velocity, low-cost competitive environment.

## **3\. Product Strategy & Core Value Propositions**

* **Micro-Stakes Accessibility:** Native buy-ins capped at ![][image1] XLM per match for the base tier, limiting financial risk while enhancing competitive player tension.  
* **Web3-Native Twist (Token Capture Rewards):** Capturing an opponent's token instantly transfers a micro-payout (![][image2] XLM) from the opponent's stake to the capturer's wallet balance mid-game.  
* **Frictionless Gameplay:** Implementation of ephemeral, restricted session keys via Soroban smart contracts. Players authorize their wallet once per session, allowing the backend to sign moves automatically during the match.  
* **The Loser’s Rebate (Daily Pool):** A 5% table rake funds a decentralized daily pool. Defeated players earn "Loss Tickets" proportionate to tokens lost, giving them a chance to win back funds and ensuring long-term retention.

## **4\. Game Mechanics & Pacing (MVP Scope)**

* **Turn Timers:** Strict 15-second decision window for rolling and moving to prevent stalling.  
* **AI Failover:** If a player disconnects or expires their timer twice, an automated AI takes control of their pieces. Their stake remains in the pool to protect the integrity of the match for active players.  
* **Matchmaking:**  
  * **Global Queue:** Automated matchmaking by stake tier.  
  * **Private Lobbies:** Peer-to-peer custom rooms via shareable links.

## **5\. Economic Model**

| Metric | Specification |
| :---- | :---- |
| **Individual Buy-In** | **![][image1]** XLM |
| **Total Table Pot** | **![][image3]** XLM |
| **Platform Fee / Rake** | 5% (![][image4] XLM) — *Redirected to Daily Loss Pool* |
| **Capture Reward** | **![][image2]** XLM (Subtracted from the victim's remaining stake) |
| **Winner Payout** | Remaining balance of the table pot |

## **6\. Technical Framework**

* **Platform:** Mobile-First Progressive Web App (PWA).  
* **Blockchain:** Stellar Network (Soroban Smart Contracts for logic, escrow, and payouts).  
* **Wallet Integration:** Freighter and Albedo connectivity.  
* **Future Roadmap:** Support for Stellar-anchored stablecoins (![][image5], ![][image6]) for fiat-equivalent gaming.

## **7\. Development Handoff Notes**

* **State Management:** Developers should prioritize low-latency state synchronization between the off-chain game engine and the on-chain Soroban contract.  
* **Security:** Session keys must be strictly scoped to the specific game contract and match ID, with a short expiration time (e.g., 60 minutes).  
* **User Interface:** Focus on a high-velocity, vibrant UI that clearly displays real-time balance transfers during capture events.

[image1]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABcAAAAWCAYAAAArdgcFAAABa0lEQVR4Xu1Tu0rEQBQdWSwEcUEMYl6TxKCNjQSt/IEt3EI7/QwLP0Cs7CxFEFt/QGv9C1k7wcJ6C4U1nqMz8WZISCMIsgcuM/fMuSd3ZjJKTfFniKJoVWtdmpgEQRC6mjZAfytqR6B61WKapttcKIpiljlHI9ysRC1gI2EYLpq0x5y1WZb1KwHi/KdEqTiOr8C9Sc4FdjuE5h1Ga5ZDnprGnpXv+0tMYLYrC8Htkfc8b17yEmzIGD05PLmSk4FJBlLAj5FHd1uSdzADzUWe5wuSrMxhcswJxkIKrDniUPJdQDMbxu+u05zrku8CasZfXWNXv2rOI0JMFI0JYbIjhYKvXXQboN1HvNZIPpYmE23+FryBZck3ge8kSZJHyaH2xU5K7fznyC/JO9wBjNYlh1zD+F5yBLRjOznR32clFz8QRyJfMU1UH8TLnLNcQzxYHYtvDMlL4VjbidGMEGc2R8fXjqGMU1k7xT/AJxIqhkmhXOs7AAAAAElFTkSuQmCC>

[image2]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAWCAYAAAChWZ5EAAAB7ElEQVR4Xu1UsUoDQRC9oBaiIILhSHLJJbEQsZJDK0HbFDaW2ggWfoCgYGtpZyVBEAsRbe3EImhpq9jEwkILLYKCRYpT32xmLnPLaTpt7sGwO2/fzM4uu+M4KVIwisXiuO/7X2xhoVDwbM1PKJfLqyq2CapPr5dKpQD8E3QL2Wx2GPMcuH2MDSOoVCqzFBwEwQD5NHKyaZ0oCdDUYS3xJRem/cJxAVKg2KusU5IQthcRjgk6BNfWnA3P8wY52aTm4X/ATsSnAnD6C9oDtiYHNcjn82OUBKLFiHRMkiXi6co0r4Gk60kacNfEi88FHGlNBAhrfIqa5qkg4vE2ZjSvgfVL0riuO2TxDS4gQ/6vBWBxi28gsHhTAGxF8xpYe9QnVbwpADlGyec3cAMLMd/kuM4b6FUArWteo1cBsBz5fANXlqYNe/iTApKAtWMTqzaa0wLFxx6nhmzkqC+nefU4qS+Y9yCQgzvUcJI28vkX4F+7mtfA+ra1kfD6F2RornzRHEQcC2J9ICbocssoaEJ8Ko5j7T7wDrtTPmluLU23SEx2YKEl+IRtKD/HieyinmHn4ler1RHS6FZOTQg3PCW+6rR14SjRmZA8xm6ENU3YrkXTFb/BWtjolGIxzlsair33Ox33hfPbeVKk+B98A1uhwa8Jp+aUAAAAAElFTkSuQmCC>

[image3]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABcAAAAWCAYAAAArdgcFAAABeUlEQVR4Xu1TsUoDQRA9CwtRsPE4TS7ZSwxYy6GVP2Bhk04t/AQLQUHsLG1EECEELOwkrb0fYWlpb2VhEc/31rnz5XLBwkKQPBh2582bmb2dvSCY4s/QaDRWnXOZ2bBer8dlzSQkSbIrua9xHM8VwVartclAmqaz9LmacL0QTUCz2byBHeZ+FEXzzG2324ue4ElhV0VG4JNuwb0rVwUWquBOYQ9BrVZbogDFdkqCLvkwDBeUVzBGTafTCZW34gNutingqgI2I49ZbChfhuXycMdGzdD31wLyxIKpJuXFYfvKl5HPSw0DXvbBn4ozrnwVUOyg1ODaB35bHJonWJ97Xo006GmRLU0SfmTQCvc19Dfl7Bnz9WUBf5aqIpaY4U4j5RWIP7rSEyY4TF+csM8YEcHvF4Jvbg/N1sQfOL7ncfgX43fYnMOGGoX/ATsSf8UOUTTMT4iGLudMe4chXypxb8k9W8c+F9wz7EI5FElMz3t+sf2Zaqb4J/gEfg2Ixlivn6cAAAAASUVORK5CYII=>

[image4]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAWCAYAAAChWZ5EAAAB1ElEQVR4Xu1UsUoDQRC9oIKiIILhSHLJJrEQSzm0EqxTaGEjqIWd9haCraVgYSmCpWhrayH4B4LYxMIUaSyCgoWFxjdxZjM3JIpNqnsw7M2bdzvv9nY3CFKkYBSLxRnnXJvjs1AoRFbTD+VyeVu9Wwc1ZDUaURSNkdYTlUplkYg4jkcop5Enm/eiPoDmFNGSXObC47CSJYD6S8IAfTHiRGmCUql0Du5DcxbyJYg5zSN/R1xoToDV2kXcewP5fH6aEjRc0UJwa8Rns9kJzWtgop1eGnB3iS9k8Mo+ode+r+Ohxl9R02IyRDz2xoLmNVC/IU0YhuOGv+UGGcM3yUTCgCQYYy0WA4hNzWug9uwnSvIdA5hjSjis1jryLXr+lwGqa17jLwOIHOW89E2pD9wAxkfasFK3BqTRkggMn9icGtIoMEdOeNqc2EOrtPN1PWGALpxejRyfApzrUPMaqB9II8P7U4DxGHM3dLifY089G/JC25l7APmZd9nlNmBoVnIyx+/ae+AN8aA5DdddOU8ckiulIe4LsafyHDezppqIa8mr1eokaX67yh2vEH7NqCavuAFdrTQmVoQ1dcSRoTPgXhEtTHjJEy8bTQdqw/tfYTUpUgwc337KvhdgSyrGAAAAAElFTkSuQmCC>

[image5]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAAAaCAYAAAAHfFpPAAADCklEQVR4Xu2WMWtUQRSFNxhBUVHEsJrd7Gy2yQ9YFETtREyhhYooiZU/wSJoJYiVjdiLXUSJhcU2kmJREFEQG0GiQiJBC9EQsJGQxHOSezfjyby3iaZ8H1x23zl37sybNzPvlUoFBQVbzeDg4KkQwgfE/XK5vIsa/l/TvK2mVqudQT+vEJ/x/2SkX4jz1sEGiF+IZYuviHfuo8AVXC/Gfr1e3xfXINVqdb/5V3ndbDa34/93xDjim+ZDe2l9rdRFP188wlp/n5Dao20jepjDXIzpUV9f326KqDEKbQ5xHrGkjdaBBg3rsKWeQ1+1iF4bRF0Nq3tbdTI0NLTH/LZ6YJt5v9Ug6OogfU6YegTeuW731AFJN6xYZ+nEcCmHxFN04D1E/FCdQJ/hBKtOBgYGztogh9Uj0I/Sx82ejvVGo7HX9KlYV/Lu6S+QOMtk/O1Vj7AIJ0l1B95CzgTMqubAm2S/flYoXNI2Qe1Yx/WSjTdve6xMACZph+rrsE4WVHfgtbDHK6o7NgHs7Lp6eVi/mVsrmoAZ19DHTdNuxbkpwkb2P2/MCk6o53QrhBUy5jfjgYE+17wY21bMnVTPwRY5bDlvXPP6fuD9Nz54/B5Xj3AJwZ9WXUH7i/EEWCQPMAJv2HKS+5+g5gMb2xiv8YotW5vcB7IpUGyaRUs5+98HsFGigS739/cfUJ/Aa9PP2v8k2NbiocfraEW819x/ptuMhvz934sVcklFgnYjVvuQesS8zP3vk4j6r13Dg2hau3aUmgQ5i6olsYIvVHdCzuTY22FEdVJb/TJL3mB0uGXu/2AfSaXopI/adc6EFFgpJ9D/qOpJrGBbdQL9MZ7EEdUd+C3EPdUJ9I9srzoJax8pyf0P/Qn91PYIq1+Xma9A+wKdUz0TLLG7qYLQn4Yu3/DB3se+Rx17VWUuQXhv2U5Pcjy1YzYx86WMG/SPIE6Eeui3vqmbd9DojhXtRKVSqWpeDN8OiCmcDzu1LfRnmk/g/dRciYnUU0/Az+R5bY9+L2tiQUFBQUFBQUFBgj+87CK1vlhXKgAAAABJRU5ErkJggg==>

[image6]: <data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAAAaCAYAAAAHfFpPAAADC0lEQVR4Xu1XO2gUURSdQARFGz/rYnazsx8VlIjFoiJoIwgKauGnEEQEC/sUWluksdRCEMFC0gQ7BQstAjZik8aQRiGKGBBiUEzAaj1nvW89c3f2o+nkHbjMzjn33nffm3tnkiSJiIj4X1CtVjemaXqnUql8xPVJuVzeFDTcP1TfXMBpGtYaxsbGxnZYzAvYF9G+soCQs16v7wX3Q3UUeuTPqkkyPj5+3IrO5HDcPY1RwG9/8MPvS+SazeYG3L+DXYCtYM0bPq4nQjLPE5bYa6MWs+z4DqB9QnFbPa+gj+UeUR5Pcrfln1GeAPeYGg7xnNcIaKvUwwMbCDraYq+8FmBFdoDFD1nMXeUVPiYPlmPV89ba1DI5cP+AXK1WO6y8Avqkj+sLtgoD/ImmMkP4vea09ujgCdeVD7BD7XmgBDZRtE12zSpqmTBtJXAcI+Oeqq8HajoLn3nP9wSdmbhQKGwR7qjOUKPR2Bl+m95uM+UUjPUH6pHak8JBHMzRFkxLhePmWxxJ9fXgAfzT/LOtGAy7yfs+MzRiMUteCIA2rweaB/i8Zx7lrPX5ImsVi8XNgUdNx2zNRXFfP2T+32KRi7heh835whTwa1rMlNcC+sUHWA6OUXj7t78sOITLOb4vTRv+yQ6DPvPfmSG8kbdpN6DYR1Z4v/mf9bwCOUt2AJn5Rz2nrJ4J5VP7WsD2Kb9ucKNMrO3KeWc3iM8CLqNyv+75R/5bzOHnnxskjxy3Hf/BDmCX8h7szr/qEkvaczOlUmk79NfKWUzmq6BIf7+5M991D/gs2roZP3BTln9S+UFdFwCfz8mAtTuQ+Z/1WgA3A6s57nua8+0mUOAVvkQ972HrduUAt2TaaeXZlcZ3/WEUwHUHdV4GoQ1h572GGT1g2k+vIe4kNXaH4/n1eK5cHpB7j+We9hq4ZWr8Q4v3aOc3iY0f8t+nhuvVTFDSjpuB7zXP5wLOz6yAgcaXko8nUMQZ7ws74f0UfK/kxNA6HYZDLRv3DTbnN8U1cuLX9J+giIiIiIiIiIiIHvgFkuM7fNxVkjoAAAAASUVORK5CYII=>