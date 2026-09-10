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
import { SessionKeyDialog } from '../components/SessionKeyDialog';
import { GameRulesModal } from '../components/tutorial/GameRulesModal';
import { VoiceMesh } from '../components/voice/VoiceMesh';
import {
  ArrowLeft,
  Trophy,
  Coins,
  Shield,
  HelpCircle,
  Wifi,
  WifiOff,
  RefreshCw,
} from 'lucide-react';

export function GamePage() {
  const navigate = useNavigate();
  const { gameId } = useParams();
  const { connected } = useWallet();
  const {
    gameState,
    initializeGame,
    rollDice,
    connectionStatus,
    sessionKey,
    showRulesModal,
    setShowRulesModal,
    showSessionDialog,
    setShowSessionDialog,
  } = useGame();

  const [turnTimer, setTurnTimer] = useState(15);
  const [speakingMap, setSpeakingMap] = useState<Record<string, boolean>>({});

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
    const interval = setInterval(() => {
      setTurnTimer((prev) => {
        if (prev <= 1) return 15;
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const currentPlayer = gameState.players[gameState.currentTurn];
  const isMyTurn =
    currentPlayer?.color === gameState.currentTurnColor ||
    currentPlayer?.id === '1';

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-purple-950 text-white pb-8">
      {/* Header Bar */}
      <header className="border-b border-white/10 backdrop-blur-md bg-black/30 sticky top-0 z-40">
        <div className="container mx-auto px-4 py-2.5 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              onClick={() => navigate('/matchmaking')}
              className="text-white hover:bg-white/10 h-8 px-2.5"
              size="sm"
            >
              <ArrowLeft className="w-4 h-4 mr-1" />
              Lobby
            </Button>

            {/* Connection Status Badge (SG-F03) */}
            <Badge
              variant="outline"
              data-testid="connection-status-badge"
              className={`text-xs gap-1 py-0.5 px-2 ${
                connectionStatus === 'connected'
                  ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-300'
                  : connectionStatus === 'reconnecting'
                  ? 'border-amber-500/50 bg-amber-500/10 text-amber-300 animate-pulse'
                  : 'border-red-500/50 bg-red-500/10 text-red-300'
              }`}
            >
              {connectionStatus === 'connected' ? (
                <>
                  <Wifi className="w-3 h-3 text-emerald-400" />
                  <span>Online</span>
                </>
              ) : connectionStatus === 'reconnecting' ? (
                <>
                  <RefreshCw className="w-3 h-3 text-amber-400 animate-spin" />
                  <span>Reconnecting...</span>
                </>
              ) : (
                <>
                  <WifiOff className="w-3 h-3 text-red-400" />
                  <span>Offline</span>
                </>
              )}
            </Badge>
          </div>

          {/* Pot & Pool Stats */}
          <div className="flex items-center gap-5">
            <div className="text-center">
              <div className="text-[10px] uppercase text-white/60">Total Pot</div>
              <div className="text-sm md:text-base font-black text-yellow-400 flex items-center gap-1">
                <Trophy className="w-3.5 h-3.5 text-yellow-400" />
                <span>{gameState.totalPot.toFixed(2)} XLM</span>
              </div>
            </div>
            <div className="text-center">
              <div className="text-[10px] uppercase text-white/60">Daily Pool</div>
              <div className="text-sm md:text-base font-black text-emerald-400 flex items-center gap-1">
                <Coins className="w-3.5 h-3.5 text-emerald-400" />
                <span>{gameState.dailyPoolBalance.toFixed(2)} XLM</span>
              </div>
            </div>
          </div>

          {/* Quick Actions (Session Key & Rules) */}
          <div className="flex items-center gap-1.5">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowSessionDialog(true)}
              data-testid="open-session-dialog-btn"
              className={`h-8 px-2.5 text-xs font-semibold ${
                sessionKey
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                  : 'bg-yellow-500/20 text-yellow-300 border-yellow-500/40 hover:bg-yellow-500/30'
              }`}
            >
              <Shield className="w-3.5 h-3.5 mr-1" />
              <span>{sessionKey ? 'Key Active' : 'Session Key'}</span>
            </Button>

            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowRulesModal(true)}
              data-testid="open-rules-modal-btn"
              className="text-white hover:bg-white/10 h-8 px-2"
              title="Game Rules & Tutorial"
            >
              <HelpCircle className="w-4 h-4 text-white/80" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Game Interface */}
      <div className="container mx-auto px-3 py-4 max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-4 items-start">
          {/* Left Column - Players 1 & 2 */}
          <div className="lg:col-span-3 space-y-3">
            {gameState.players.slice(0, 2).map((player, index) => (
              <PlayerCard
                key={player.id}
                player={player}
                isActive={gameState.currentTurn === index}
                isSpeaking={!!speakingMap[player.color]}
              />
            ))}

            {/* In-Game WebRTC Voice Mesh (SG-F04) */}
            <VoiceMesh onSpeakingChange={setSpeakingMap} />
          </div>

          {/* Center Column - Board & Dice */}
          <div className="lg:col-span-6 space-y-3">
            <Card className="bg-white/5 border-white/15 backdrop-blur-md p-3.5 shadow-2xl">
              {/* Turn Banner */}
              <div className="mb-3 flex items-center justify-between bg-black/30 p-2 rounded-xl border border-white/10">
                <div className="flex items-center gap-2">
                  <Badge
                    className={`font-black text-xs px-2 py-0.5 capitalize shadow ${
                      gameState.currentTurnColor === 'red'
                        ? 'bg-red-500 text-white'
                        : gameState.currentTurnColor === 'blue'
                        ? 'bg-blue-500 text-white'
                        : gameState.currentTurnColor === 'green'
                        ? 'bg-green-500 text-white'
                        : 'bg-yellow-500 text-black'
                    }`}
                  >
                    {gameState.currentTurnColor}'s Turn
                  </Badge>
                  {currentPlayer?.type === 'ai' && (
                    <Badge variant="secondary" className="text-[10px] bg-purple-600/40 text-purple-200">
                      AI Turn
                    </Badge>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-white/60 text-xs">Clock:</span>
                  <span className="text-yellow-400 font-extrabold text-sm">
                    {turnTimer}s
                  </span>
                  <div className="w-16">
                    <Progress value={(turnTimer / 15) * 100} className="h-1.5" />
                  </div>
                </div>
              </div>

              {/* Ludo Game Board Canvas (SG-F01) */}
              <GameBoard />

              {/* Dice Roller (SG-F01, SG-F06) */}
              <div className="mt-3">
                <DiceRoller
                  value={gameState.diceValue}
                  isRolling={gameState.isRolling}
                  onRoll={rollDice}
                  disabled={!isMyTurn || gameState.diceValue !== null}
                />
              </div>
            </Card>
          </div>

          {/* Right Column - Players 3 & 4 */}
          <div className="lg:col-span-3 space-y-3">
            {gameState.players.slice(2, 4).map((player, index) => (
              <PlayerCard
                key={player.id}
                player={player}
                isActive={gameState.currentTurn === index + 2}
                isSpeaking={!!speakingMap[player.color]}
              />
            ))}

            {/* Match Economics Summary */}
            <Card className="bg-white/5 border-white/10 p-3 text-xs space-y-2">
              <div className="font-bold text-yellow-300">Match Escrow Info</div>
              <div className="flex justify-between text-white/70">
                <span>Buy-in Stake:</span>
                <span className="font-semibold text-white">0.20 XLM</span>
              </div>
              <div className="flex justify-between text-white/70">
                <span>Capture Bounty:</span>
                <span className="font-semibold text-emerald-400">+0.05 XLM</span>
              </div>
              <div className="flex justify-between text-white/70">
                <span>Platform Rake:</span>
                <span className="font-semibold text-white">5%</span>
              </div>
              <div className="flex justify-between text-white/70 border-t border-white/10 pt-1.5">
                <span>Winner Payout:</span>
                <span className="font-bold text-yellow-400">0.76 XLM</span>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Session Key Delegation Modal (SG-F02) */}
      <SessionKeyDialog
        open={showSessionDialog}
        onCancel={() => setShowSessionDialog(false)}
        onAuthorize={() => setShowSessionDialog(false)}
      />

      {/* Game Rules Tutorial Modal (SG-F07) */}
      <GameRulesModal
        open={showRulesModal}
        onClose={() => setShowRulesModal(false)}
      />
    </div>
  );
}
