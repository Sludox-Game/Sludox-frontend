// ──────────────────────────────────────────────
// Sludox WebSocket & Session Coordinator (SG-F01, SG-F02, SG-F03)
// ──────────────────────────────────────────────

import { io, Socket } from 'socket.io-client';
import { Keypair } from 'stellar-sdk';

export const WS_BASE_URL =
  (import.meta as any).env?.VITE_WS_URL || 'http://localhost:3001';

export interface EphemeralSessionKey {
  publicKey: string;
  secret: string;
  matchId: string;
  expiresAt: number;
}

class SocketCoordinator {
  private gameSocket: Socket | null = null;
  private authSocket: Socket | null = null;
  private voiceSocket: Socket | null = null;

  private activeMatchId: string | null = null;
  private activeSessionKey: EphemeralSessionKey | null = null;

  private reconnectAttempts = 0;
  private maxReconnectAttempts = 8;
  private connectionStatus: 'connected' | 'reconnecting' | 'disconnected' =
    'disconnected';

  private statusListeners: Array<(status: 'connected' | 'reconnecting' | 'disconnected') => void> = [];

  constructor() {
    this.initSockets();
  }

  private initSockets() {
    if (typeof window === 'undefined') return;

    // ── /game Gateway ──
    this.gameSocket = io(`${WS_BASE_URL}/game`, {
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionAttempts: this.maxReconnectAttempts,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 8000,
      autoConnect: true,
    });

    this.gameSocket.on('connect', () => {
      this.reconnectAttempts = 0;
      this.updateStatus('connected');
      // Rehydrate match state if reconnecting
      if (this.activeMatchId) {
        this.gameSocket?.emit('match:join', { matchId: this.activeMatchId });
      }
    });

    this.gameSocket.on('disconnect', () => {
      this.updateStatus('disconnected');
    });

    this.gameSocket.on('reconnect_attempt', (attempt) => {
      this.reconnectAttempts = attempt;
      this.updateStatus('reconnecting');
    });

    // ── /auth Gateway ──
    this.authSocket = io(`${WS_BASE_URL}/auth`, {
      transports: ['websocket', 'polling'],
      autoConnect: true,
    });

    // ── /voice Gateway ──
    this.voiceSocket = io(`${WS_BASE_URL}/voice`, {
      transports: ['websocket', 'polling'],
      autoConnect: true,
    });
  }

  private updateStatus(status: 'connected' | 'reconnecting' | 'disconnected') {
    this.connectionStatus = status;
    this.statusListeners.forEach((l) => l(status));
  }

  onStatusChange(listener: (status: 'connected' | 'reconnecting' | 'disconnected') => void) {
    this.statusListeners.push(listener);
    listener(this.connectionStatus);
    return () => {
      this.statusListeners = this.statusListeners.filter((l) => l !== listener);
    };
  }

  getGameSocket(): Socket | null {
    return this.gameSocket;
  }

  getAuthSocket(): Socket | null {
    return this.authSocket;
  }

  getVoiceSocket(): Socket | null {
    return this.voiceSocket;
  }

  setActiveMatchId(matchId: string) {
    this.activeMatchId = matchId;
    this.loadSessionKey(matchId);
  }

  getActiveMatchId(): string | null {
    return this.activeMatchId;
  }

  // ──────────────────────────────────────────────
  // Ephemeral Session Key Management (SG-F02)
  // ──────────────────────────────────────────────

  generateSessionKey(matchId: string, walletAddress: string): EphemeralSessionKey {
    const keypair = Keypair.random();
    const session: EphemeralSessionKey = {
      publicKey: keypair.publicKey(),
      secret: keypair.secret(),
      matchId,
      expiresAt: Date.now() + 60 * 60 * 1000, // 60 mins
    };

    this.activeSessionKey = session;
    if (typeof window !== 'undefined') {
      sessionStorage.setItem(`sludox_sk_${matchId}`, JSON.stringify(session));
    }
    return session;
  }

  loadSessionKey(matchId: string): EphemeralSessionKey | null {
    if (typeof window === 'undefined') return null;
    const raw = sessionStorage.getItem(`sludox_sk_${matchId}`);
    if (raw) {
      try {
        const parsed: EphemeralSessionKey = JSON.parse(raw);
        if (Date.now() < parsed.expiresAt) {
          this.activeSessionKey = parsed;
          return parsed;
        }
      } catch {
        // ignore
      }
    }
    return null;
  }

  getActiveSessionKey(): EphemeralSessionKey | null {
    return this.activeSessionKey;
  }

  signPayload(payload: object): { sessionPublicKey: string; signature: string } | null {
    if (!this.activeSessionKey) return null;
    try {
      const keypair = Keypair.fromSecret(this.activeSessionKey.secret);
      const data = Buffer.from(JSON.stringify(payload), 'utf8');
      const sig = keypair.sign(data).toString('base64');
      return {
        sessionPublicKey: this.activeSessionKey.publicKey,
        signature: sig,
      };
    } catch {
      return null;
    }
  }
}

export const socketCoordinator = new SocketCoordinator();
