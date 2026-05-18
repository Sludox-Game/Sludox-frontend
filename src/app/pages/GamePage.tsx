import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { useWallet } from '../contexts/WalletContext';
import { useGame } from '../contexts/GameContext';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Progress } from '../components/ui/progress';
import { Badge } from '../components/ui/badge';
import { GameBoard } from '../components/GameBoard';
import { DiceRoller } from '../components/DiceRoller';
import { PlayerCard } from '../components/PlayerCard';
import { ArrowLeft, Trophy, Coins } from 'lucide-react';

export function GamePage() {
  const navigate = useNavigate();
  const { gameId } = useParams();
  const { connected } = useWallet();
  const { gameState, initializeGame, rollDice } = useGame();
  const [turnTimer, setTurnTimer] = useState(15);

  useEffect(() => {
    if (!connected) {
      navigate('/');
      return;
    }

    if (gameId) {
      initializeGame(gameId);
    }
  }, [connected, gameId, navigate, initializeGame]);

  useEffect(() => {
    // Turn timer countdown
    const interval = setInterval(() => {
      setTurnTimer((prev) => {
        if (prev <= 1) {
          // Auto-switch turn when timer expires
          return 15;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const currentPlayer = gameState.players[gameState.currentTurn];
  const isMyTurn = currentPlayer?.id === '1'; // Assume player 1 is the current user

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      {/* Header */}
      <header className="border-b border-white/10 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <Button
            variant="ghost"
            onClick={() => navigate('/matchmaking')}
            className="text-white hover:bg-white/10"
            size="sm"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Leave
          </Button>

          <div className="flex items-center gap-6">
            <div className="text-center">
              <div className="text-xs text-white/60">Total Pot</div>
              <div className="text-lg font-bold text-yellow-400 flex items-center gap-1">
                <Trophy className="w-4 h-4" />
                {gameState.totalPot.toFixed(2)} XLM
              </div>
            </div>
            <div className="text-center">
              <div className="text-xs text-white/60">Daily Pool</div>
              <div className="text-lg font-bold text-green-400 flex items-center gap-1">
                <Coins className="w-4 h-4" />
                {gameState.dailyPoolBalance.toFixed(2)} XLM
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Game Area */}
      <div className="container mx-auto px-4 py-4">
        <div className="grid lg:grid-cols-12 gap-4">
          {/* Left Sidebar - Players 1 & 2 */}
          <div className="lg:col-span-3 space-y-3">
            {gameState.players.slice(0, 2).map((player, index) => (
              <PlayerCard
                key={player.id}
                player={player}
                isActive={gameState.currentTurn === index}
              />
            ))}
          </div>

          {/* Center - Game Board */}
          <div className="lg:col-span-6">
            <Card className="bg-white/10 border-white/20 backdrop-blur-sm p-4">
              {/* Turn Indicator */}
              <div className="mb-4 text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Badge
                    className={`${
                      currentPlayer?.color === 'red'
                        ? 'bg-red-500'
                        : currentPlayer?.color === 'blue'
                        ? 'bg-blue-500'
                        : currentPlayer?.color === 'green'
                        ? 'bg-green-500'
                        : 'bg-yellow-500'
                    }`}
                  >
                    {currentPlayer?.color.toUpperCase()}'s Turn
                  </Badge>
                  {currentPlayer?.type === 'ai' && (
                    <Badge variant="secondary">AI</Badge>
                  )}
                </div>
                <div className="flex items-center gap-2 justify-center">
                  <span className="text-white/70 text-sm">Time Left:</span>
                  <span className="text-white font-bold">{turnTimer}s</span>
                </div>
                <Progress
                  value={(turnTimer / 15) * 100}
                  className="h-2 mt-2"
                />
              </div>

              {/* Game Board */}
              <GameBoard />

              {/* Dice Roller */}
              <div className="mt-4">
                <DiceRoller
                  value={gameState.diceValue}
                  isRolling={gameState.isRolling}
                  onRoll={rollDice}
                  disabled={!isMyTurn || gameState.diceValue !== null}
                />
              </div>

              {/* Game Instructions */}
              {isMyTurn && !gameState.diceValue && (
                <div className="mt-4 text-center">
                  <p className="text-yellow-400 font-bold animate-pulse">
                    Your turn! Roll the dice
                  </p>
                </div>
              )}
              {isMyTurn && gameState.diceValue && (
                <div className="mt-4 text-center">
                  <p className="text-green-400 font-bold">
                    Click a token to move
                  </p>
                </div>
              )}
            </Card>
          </div>

          {/* Right Sidebar - Players 3 & 4 */}
          <div className="lg:col-span-3 space-y-3">
            {gameState.players.slice(2, 4).map((player, index) => (
              <PlayerCard
                key={player.id}
                player={player}
                isActive={gameState.currentTurn === index + 2}
              />
            ))}
          </div>
        </div>

        {/* Game Stats Footer */}
        <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3">
          <Card className="bg-white/10 border-white/20 backdrop-blur-sm p-3">
            <div className="text-white/60 text-xs">Match Type</div>
            <div className="text-white font-bold">Base Tier</div>
          </Card>
          <Card className="bg-white/10 border-white/20 backdrop-blur-sm p-3">
            <div className="text-white/60 text-xs">Buy-in</div>
            <div className="text-yellow-400 font-bold">0.2 XLM</div>
          </Card>
          <Card className="bg-white/10 border-white/20 backdrop-blur-sm p-3">
            <div className="text-white/60 text-xs">Capture Reward</div>
            <div className="text-green-400 font-bold">0.05 XLM</div>
          </Card>
          <Card className="bg-white/10 border-white/20 backdrop-blur-sm p-3">
            <div className="text-white/60 text-xs">Platform Fee</div>
            <div className="text-white/60 font-bold">5%</div>
          </Card>
        </div>
      </div>
    </div>
  );
}
