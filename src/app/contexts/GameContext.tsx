import { createContext, useContext, useState, ReactNode } from 'react';

export type PlayerColor = 'red' | 'blue' | 'green' | 'yellow';
export type PlayerType = 'human' | 'ai';

export interface Player {
  id: string;
  color: PlayerColor;
  type: PlayerType;
  publicKey?: string;
  currentStake: number;
  tokensInHome: number;
  tokensInPlay: number;
  tokensFinished: number;
  lossTickets: number;
}

export interface GameState {
  gameId: string | null;
  players: Player[];
  currentTurn: number;
  diceValue: number | null;
  turnTimeLeft: number;
  totalPot: number;
  dailyPoolBalance: number;
  isRolling: boolean;
}

interface GameContextType {
  gameState: GameState;
  rollDice: () => void;
  moveToken: (tokenId: number) => void;
  setCurrentTurn: (turn: number) => void;
  initializeGame: (gameId: string) => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

const initialGameState: GameState = {
  gameId: null,
  players: [],
  currentTurn: 0,
  diceValue: null,
  turnTimeLeft: 15,
  totalPot: 0,
  dailyPoolBalance: 450.5, // Mock daily pool
  isRolling: false,
};

export function GameProvider({ children }: { children: ReactNode }) {
  const [gameState, setGameState] = useState<GameState>(initialGameState);

  const initializeGame = (gameId: string) => {
    const mockPlayers: Player[] = [
      {
        id: '1',
        color: 'red',
        type: 'human',
        publicKey: 'GXXXXXXXXXXXSTELLAR',
        currentStake: 0.2,
        tokensInHome: 4,
        tokensInPlay: 0,
        tokensFinished: 0,
        lossTickets: 0,
      },
      {
        id: '2',
        color: 'blue',
        type: 'human',
        currentStake: 0.2,
        tokensInHome: 4,
        tokensInPlay: 0,
        tokensFinished: 0,
        lossTickets: 0,
      },
      {
        id: '3',
        color: 'green',
        type: 'human',
        currentStake: 0.2,
        tokensInHome: 4,
        tokensInPlay: 0,
        tokensFinished: 0,
        lossTickets: 0,
      },
      {
        id: '4',
        color: 'yellow',
        type: 'human',
        currentStake: 0.2,
        tokensInHome: 4,
        tokensInPlay: 0,
        tokensFinished: 0,
        lossTickets: 0,
      },
    ];

    setGameState({
      ...initialGameState,
      gameId,
      players: mockPlayers,
      totalPot: 0.8, // 4 players × 0.2 XLM
      currentTurn: 0,
      turnTimeLeft: 15,
    });
  };

  const rollDice = () => {
    if (gameState.isRolling) return;

    setGameState((prev) => ({ ...prev, isRolling: true }));

    // Simulate dice roll
    setTimeout(() => {
      const value = Math.floor(Math.random() * 6) + 1;
      setGameState((prev) => ({
        ...prev,
        diceValue: value,
        isRolling: false,
      }));
    }, 600);
  };

  const moveToken = (tokenId: number) => {
    // Mock token movement logic
    console.log(`Moving token ${tokenId}`);
  };

  const setCurrentTurn = (turn: number) => {
    setGameState((prev) => ({
      ...prev,
      currentTurn: turn,
      turnTimeLeft: 15,
      diceValue: null,
    }));
  };

  return (
    <GameContext.Provider
      value={{
        gameState,
        rollDice,
        moveToken,
        setCurrentTurn,
        initializeGame,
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
