import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  ReactNode,
} from 'react';
import { socketCoordinator, EphemeralSessionKey } from '../lib/socket';
import { soundController, BoardTheme } from '../lib/audio';

export type PlayerColor = 'red' | 'blue' | 'green' | 'yellow';
export type PlayerType = 'human' | 'ai';

export interface FrontendToken {
  id: number;
  position: number; // -1 = home, 0-51 = board, 52-56 = home column, 57 = goal
  stepCount: number;
  state: 'home' | 'active' | 'finished';
}

export interface Player {
  id: string;
  color: PlayerColor;
  type: PlayerType;
  publicKey?: string;
  currentStake: number;
  tokens: FrontendToken[];
  lossTickets: number;
  isConnected: boolean;
}

export interface GameState {
  gameId: string | null;
  players: Player[];
  currentTurn: number; // index
  currentTurnColor: PlayerColor;
  diceValue: number | null;
  turnTimeLeft: number;
  totalPot: number;
  dailyPoolBalance: number;
  isRolling: boolean;
  status: 'waiting' | 'started' | 'finished' | 'cancelled';
  winner: PlayerColor | null;
}

interface GameContextType {
  gameState: GameState;
  boardTheme: BoardTheme;
  setBoardTheme: (theme: BoardTheme) => void;
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
  connectionStatus: 'connected' | 'reconnecting' | 'disconnected';
  sessionKey: EphemeralSessionKey | null;
  showRulesModal: boolean;
  setShowRulesModal: (show: boolean) => void;
  showSessionDialog: boolean;
  setShowSessionDialog: (show: boolean) => void;
  rollDice: () => void;
  moveToken: (tokenId: number) => void;
  initializeGame: (gameId: string) => void;
  authorizeSessionKey: (gameId: string, walletAddress: string) => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

const createDefaultTokens = (): FrontendToken[] =>
  Array.from({ length: 4 }, (_, i) => ({
    id: i,
    position: -1,
    stepCount: 0,
    state: 'home',
  }));

const initialGameState: GameState = {
  gameId: null,
  players: [],
  currentTurn: 0,
  currentTurnColor: 'red',
  diceValue: null,
  turnTimeLeft: 15,
  totalPot: 0.8,
  dailyPoolBalance: 450.5,
  isRolling: false,
  status: 'waiting',
  winner: null,
};

export function GameProvider({ children }: { children: ReactNode }) {
  const [gameState, setGameState] = useState<GameState>(initialGameState);
  const [boardTheme, setBoardTheme] = useState<BoardTheme>('classic');
  const [soundEnabled, setSoundEnabledState] = useState<boolean>(true);
  const [connectionStatus, setConnectionStatus] = useState<
    'connected' | 'reconnecting' | 'disconnected'
  >('disconnected');
  const [sessionKey, setSessionKey] = useState<EphemeralSessionKey | null>(null);
  const [showRulesModal, setShowRulesModal] = useState<boolean>(false);
  const [showSessionDialog, setShowSessionDialog] = useState<boolean>(false);

  const setSoundEnabled = (enabled: boolean) => {
    setSoundEnabledState(enabled);
    soundController.setSoundEnabled(enabled);
  };

  // Wire SocketCoordinator status listener
  useEffect(() => {
    const unsub = socketCoordinator.onStatusChange((status) => {
      setConnectionStatus(status);
    });
    return unsub;
  }, []);

  // Wire game socket events
  useEffect(() => {
    const socket = socketCoordinator.getGameSocket();
    if (!socket) return;

    const handleMatchStarted = (data: { match: any }) => {
      const match = data.match;
      const formattedPlayers: Player[] = (match.players || []).map(
        (p: any, idx: number) => ({
          id: p.userId || String(idx + 1),
          color: p.color,
          type: p.seatType === 'ai' ? 'ai' : 'human',
          publicKey: p.walletAddress,
          currentStake: 0.2,
          tokens: (p.tokens || []).map((t: any) => ({
            id: t.id,
            position: t.position,
            stepCount: t.stepCount || 0,
            state: t.state || 'home',
          })),
          lossTickets: 0,
          isConnected: p.isConnected !== false,
        }),
      );

      setGameState((prev) => ({
        ...prev,
        gameId: match.id,
        players: formattedPlayers,
        currentTurn: match.currentTurnIndex || 0,
        currentTurnColor:
          match.players?.[match.currentTurnIndex]?.color || 'red',
        status: match.status || 'started',
        winner: match.winner || null,
        diceValue: null,
        isRolling: false,
      }));
    };

    const handleDiceResult = (data: { playerColor: PlayerColor; diceRoll: { value: number } }) => {
      soundController.playDiceRoll();
      setGameState((prev) => ({
        ...prev,
        isRolling: true,
      }));

      setTimeout(() => {
        setGameState((prev) => ({
          ...prev,
          diceValue: data.diceRoll.value,
          isRolling: false,
        }));
      }, 500);
    };

    const handleTokenMoved = (data: {
      playerColor: PlayerColor;
      tokenId: number;
      match: any;
    }) => {
      soundController.playTokenMove();
      if (data.match) {
        handleMatchStarted({ match: data.match });
      }
    };

    const handleTokenCaptured = (data: { capturer: PlayerColor; victim: PlayerColor }) => {
      soundController.playCapture();
    };

    const handleTurnChanged = (data: {
      currentTurn: PlayerColor;
      turnDeadline: number;
    }) => {
      setGameState((prev) => {
        const turnIdx = prev.players.findIndex((p) => p.color === data.currentTurn);
        return {
          ...prev,
          currentTurnColor: data.currentTurn,
          currentTurn: turnIdx !== -1 ? turnIdx : prev.currentTurn,
          diceValue: null,
          isRolling: false,
          turnTimeLeft: 15,
        };
      });
    };

    const handleMatchEnded = (data: { winner: PlayerColor; match: any }) => {
      soundController.playVictory();
      setGameState((prev) => ({
        ...prev,
        status: 'finished',
        winner: data.winner,
      }));
    };

    socket.on('match:started', handleMatchStarted);
    socket.on('game:dice', handleDiceResult);
    socket.on('game:token-moved', handleTokenMoved);
    socket.on('game:token-captured', handleTokenCaptured);
    socket.on('game:turn', handleTurnChanged);
    socket.on('match:ended', handleMatchEnded);

    return () => {
      socket.off('match:started', handleMatchStarted);
      socket.off('game:dice', handleDiceResult);
      socket.off('game:token-moved', handleTokenMoved);
      socket.off('game:token-captured', handleTokenCaptured);
      socket.off('game:turn', handleTurnChanged);
      socket.off('match:ended', handleMatchEnded);
    };
  }, []);

  const initializeGame = useCallback((gameId: string) => {
    socketCoordinator.setActiveMatchId(gameId);
    const existingSession = socketCoordinator.loadSessionKey(gameId);
    if (existingSession) {
      setSessionKey(existingSession);
    }

    const socket = socketCoordinator.getGameSocket();
    if (socket) {
      socket.emit('match:join', { matchId: gameId });
    }

    // Initialize mock fallback board state in case server is not currently hosting
    setGameState((prev) => {
      if (prev.gameId === gameId && prev.players.length > 0) return prev;
      const colors: PlayerColor[] = ['red', 'blue', 'green', 'yellow'];
      return {
        ...prev,
        gameId,
        players: colors.map((c, i) => ({
          id: String(i + 1),
          color: c,
          type: 'human',
          currentStake: 0.2,
          tokens: createDefaultTokens(),
          lossTickets: 0,
          isConnected: true,
        })),
        currentTurn: 0,
        currentTurnColor: 'red',
        status: 'started',
      };
    });
  }, []);

  const authorizeSessionKey = (gameId: string, walletAddress: string) => {
    const session = socketCoordinator.generateSessionKey(gameId, walletAddress);
    setSessionKey(session);

    // Send delegation to auth socket if connected
    const authSocket = socketCoordinator.getAuthSocket();
    if (authSocket) {
      authSocket.emit('auth:delegate-session', {
        walletAddress,
        sessionPublicKey: session.publicKey,
        matchId: gameId,
        walletSignature: 'mock_signature',
        delegationMessage: `Authorize ${session.publicKey} for ${gameId}`,
      });
    }
  };

  const rollDice = () => {
    if (gameState.isRolling || gameState.diceValue !== null) return;

    soundController.playDiceRoll();
    setGameState((prev) => ({ ...prev, isRolling: true }));

    const socket = socketCoordinator.getGameSocket();
    if (socket && gameState.gameId) {
      const payload: any = {
        matchId: gameState.gameId,
        playerColor: gameState.currentTurnColor,
      };

      const signed = socketCoordinator.signPayload({
        action: 'roll',
        matchId: gameState.gameId,
        playerColor: gameState.currentTurnColor,
      });

      if (signed) {
        payload.sessionPublicKey = signed.sessionPublicKey;
        payload.signature = signed.signature;
      }

      socket.emit('game:roll', payload);
    } else {
      // Local fallback simulation
      setTimeout(() => {
        const val = Math.floor(Math.random() * 6) + 1;
        setGameState((prev) => ({
          ...prev,
          diceValue: val,
          isRolling: false,
        }));
      }, 500);
    }
  };

  const moveToken = (tokenId: number) => {
    soundController.playTokenMove();
    const socket = socketCoordinator.getGameSocket();

    if (socket && gameState.gameId) {
      const payload: any = {
        matchId: gameState.gameId,
        playerColor: gameState.currentTurnColor,
        tokenId,
      };

      const signed = socketCoordinator.signPayload({
        action: 'move',
        matchId: gameState.gameId,
        playerColor: gameState.currentTurnColor,
        tokenId,
      });

      if (signed) {
        payload.sessionPublicKey = signed.sessionPublicKey;
        payload.signature = signed.signature;
      }

      socket.emit('game:move', payload);
    } else {
      // Local fallback simulation
      setGameState((prev) => {
        const updatedPlayers = prev.players.map((p) => {
          if (p.color !== prev.currentTurnColor) return p;
          const updatedTokens = p.tokens.map((t) => {
            if (t.id !== tokenId) return t;
            const newPos = t.position === -1 ? 0 : (t.position + (prev.diceValue || 1)) % 52;
            return {
              ...t,
              position: newPos,
              state: 'active' as const,
              stepCount: t.stepCount + (prev.diceValue || 1),
            };
          });
          return { ...p, tokens: updatedTokens };
        });

        const nextTurn = (prev.currentTurn + 1) % prev.players.length;
        return {
          ...prev,
          players: updatedPlayers,
          currentTurn: nextTurn,
          currentTurnColor: prev.players[nextTurn]?.color || 'red',
          diceValue: null,
          turnTimeLeft: 15,
        };
      });
    }
  };

  return (
    <GameContext.Provider
      value={{
        gameState,
        boardTheme,
        setBoardTheme,
        soundEnabled,
        setSoundEnabled,
        connectionStatus,
        sessionKey,
        showRulesModal,
        setShowRulesModal,
        showSessionDialog,
        setShowSessionDialog,
        rollDice,
        moveToken,
        initializeGame,
        authorizeSessionKey,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
}
