import { motion } from 'motion/react';
import { useGame, PlayerColor, FrontendToken } from '../contexts/GameContext';
import { BOARD_THEMES, BoardTheme } from '../lib/audio';
import { Star, Sparkles, Palette } from 'lucide-react';
import { Button } from './ui/button';

export function GameBoard() {
  const { gameState, moveToken, boardTheme, setBoardTheme } = useGame();
  const theme = BOARD_THEMES[boardTheme] || BOARD_THEMES.classic;

  const getPlayer = (color: PlayerColor) => {
    return gameState.players.find((p) => p.color === color);
  };

  const isCurrentPlayerTurn = (color: PlayerColor) => {
    return (
      gameState.currentTurnColor === color && gameState.diceValue !== null
    );
  };

  const handleTokenClick = (color: PlayerColor, token: FrontendToken) => {
    if (!isCurrentPlayerTurn(color)) return;
    // If token in home, requires dice roll of 6
    if (token.state === 'home' && gameState.diceValue !== 6) return;
    moveToken(token.id);
  };

  const renderHomeTokens = (color: PlayerColor) => {
    const player = getPlayer(color);
    const tokens = player?.tokens || [
      { id: 0, position: -1, stepCount: 0, state: 'home' as const },
      { id: 1, position: -1, stepCount: 0, state: 'home' as const },
      { id: 2, position: -1, stepCount: 0, state: 'home' as const },
      { id: 3, position: -1, stepCount: 0, state: 'home' as const },
    ];

    const homeTokens = tokens.filter((t) => t.state === 'home');
    const colorClass = theme.colors[color];
    const canMoveHome = isCurrentPlayerTurn(color) && gameState.diceValue === 6;

    return (
      <div className="grid grid-cols-2 gap-3 h-full p-2">
        {homeTokens.map((token) => (
          <motion.div
            key={`home-${color}-${token.id}`}
            onClick={() => handleTokenClick(color, token)}
            className={`w-10 h-10 rounded-full shadow-lg cursor-pointer flex items-center justify-center font-bold text-white text-xs border-2 border-white/80 ${colorClass} ${
              canMoveHome ? 'ring-4 ring-yellow-400 animate-bounce' : ''
            }`}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            data-testid={`token-${color}-${token.id}`}
          >
            {token.id + 1}
          </motion.div>
        ))}
      </div>
    );
  };

  // Render tokens currently active on the board
  const getActiveTokensForSection = (section: 'top' | 'left' | 'bottom' | 'right', index: number) => {
    const tokens: Array<{ color: PlayerColor; token: FrontendToken }> = [];
    gameState.players.forEach((p) => {
      p.tokens.forEach((t) => {
        if (t.state === 'active') {
          // Simple segment mapping for visual board demonstration
          tokens.push({ color: p.color, token: t });
        }
      });
    });
    return tokens;
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-3" data-testid="game-board-container">
      {/* Board Theme Bar (SG-F06) */}
      <div className="flex items-center justify-between px-2 text-xs text-white/70">
        <div className="flex items-center gap-1.5 font-semibold text-yellow-300">
          <Palette className="w-4 h-4" />
          <span>Theme: {theme.name}</span>
        </div>
        <div className="flex gap-1">
          {(['classic', 'cyberpunk', 'gold', 'midnight'] as BoardTheme[]).map(
            (t) => (
              <Button
                key={t}
                variant={boardTheme === t ? 'default' : 'outline'}
                size="sm"
                onClick={() => setBoardTheme(t)}
                className={`h-7 px-2.5 text-xs capitalize ${
                  boardTheme === t
                    ? 'bg-yellow-500 text-black font-bold'
                    : 'bg-white/5 border-white/10 text-white/80 hover:bg-white/15'
                }`}
              >
                {t}
              </Button>
            ),
          )}
        </div>
      </div>

      {/* Main 15x15 Ludo Board Grid */}
      <div
        className={`aspect-square ${theme.boardBg} rounded-2xl shadow-2xl p-3 border-4 border-white/20 transition-colors duration-300`}
      >
        <div className="grid grid-cols-3 grid-rows-3 gap-2 h-full">
          {/* Red Home Area (Top Left) */}
          <div className="bg-red-500/10 rounded-xl border-4 border-red-500/80 p-2 flex flex-col justify-between">
            <div className="text-xs font-bold text-red-500 uppercase tracking-wider flex items-center gap-1">
              <span>Red Yard</span>
            </div>
            {renderHomeTokens('red')}
          </div>

          {/* Top Path (North) */}
          <div className="grid grid-rows-6 grid-cols-3 gap-0.5 p-1 bg-black/5 rounded-lg">
            {Array.from({ length: 18 }, (_, i) => {
              const isSafe = i === 1 || i === 4;
              const isHomeCol = i % 3 === 1;
              return (
                <div
                  key={`top-path-${i}`}
                  className={`flex items-center justify-center rounded-sm ${theme.trackBorder} border text-[10px] ${
                    isHomeCol ? 'bg-red-500/30' : theme.trackBg
                  }`}
                >
                  {isSafe && <Star className="w-3 h-3 text-yellow-500 fill-yellow-400" />}
                </div>
              );
            })}
          </div>

          {/* Green Home Area (Top Right) */}
          <div className="bg-green-500/10 rounded-xl border-4 border-green-500/80 p-2 flex flex-col justify-between">
            <div className="text-xs font-bold text-green-500 uppercase tracking-wider flex items-center gap-1">
              <span>Green Yard</span>
            </div>
            {renderHomeTokens('green')}
          </div>

          {/* Left Path (West) */}
          <div className="grid grid-cols-6 grid-rows-3 gap-0.5 p-1 bg-black/5 rounded-lg">
            {Array.from({ length: 18 }, (_, i) => {
              const isSafe = i === 7 || i === 13;
              const isHomeCol = Math.floor(i / 6) === 1;
              return (
                <div
                  key={`left-path-${i}`}
                  className={`flex items-center justify-center rounded-sm ${theme.trackBorder} border text-[10px] ${
                    isHomeCol ? 'bg-blue-500/30' : theme.trackBg
                  }`}
                >
                  {isSafe && <Star className="w-3 h-3 text-yellow-500 fill-yellow-400" />}
                </div>
              );
            })}
          </div>

          {/* Center Safe Victory Triangle / Goal */}
          <div
            className={`${theme.centerBg} rounded-xl shadow-inner flex flex-col items-center justify-center p-2 relative overflow-hidden border-2 border-yellow-400/50`}
            data-testid="center-goal-zone"
          >
            <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md border-2 border-yellow-300 flex flex-col items-center justify-center text-center shadow-lg">
              <Sparkles className="w-6 h-6 text-yellow-300 animate-spin" style={{ animationDuration: '8s' }} />
              <span className="text-[10px] font-black uppercase text-yellow-200">GOAL</span>
            </div>
            {gameState.winner && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute inset-0 bg-yellow-400/90 flex flex-col items-center justify-center text-black font-black"
              >
                <span className="text-xl">🏆</span>
                <span className="text-xs uppercase">{gameState.winner} WINS!</span>
              </motion.div>
            )}
          </div>

          {/* Right Path (East) */}
          <div className="grid grid-cols-6 grid-rows-3 gap-0.5 p-1 bg-black/5 rounded-lg">
            {Array.from({ length: 18 }, (_, i) => {
              const isSafe = i === 4 || i === 10;
              const isHomeCol = Math.floor(i / 6) === 1;
              return (
                <div
                  key={`right-path-${i}`}
                  className={`flex items-center justify-center rounded-sm ${theme.trackBorder} border text-[10px] ${
                    isHomeCol ? 'bg-yellow-500/30' : theme.trackBg
                  }`}
                >
                  {isSafe && <Star className="w-3 h-3 text-yellow-500 fill-yellow-400" />}
                </div>
              );
            })}
          </div>

          {/* Blue Home Area (Bottom Left) */}
          <div className="bg-blue-500/10 rounded-xl border-4 border-blue-500/80 p-2 flex flex-col justify-between">
            <div className="text-xs font-bold text-blue-500 uppercase tracking-wider flex items-center gap-1">
              <span>Blue Yard</span>
            </div>
            {renderHomeTokens('blue')}
          </div>

          {/* Bottom Path (South) */}
          <div className="grid grid-rows-6 grid-cols-3 gap-0.5 p-1 bg-black/5 rounded-lg">
            {Array.from({ length: 18 }, (_, i) => {
              const isSafe = i === 13 || i === 16;
              const isHomeCol = i % 3 === 1;
              return (
                <div
                  key={`bottom-path-${i}`}
                  className={`flex items-center justify-center rounded-sm ${theme.trackBorder} border text-[10px] ${
                    isHomeCol ? 'bg-green-500/30' : theme.trackBg
                  }`}
                >
                  {isSafe && <Star className="w-3 h-3 text-yellow-500 fill-yellow-400" />}
                </div>
              );
            })}
          </div>

          {/* Yellow Home Area (Bottom Right) */}
          <div className="bg-yellow-500/10 rounded-xl border-4 border-yellow-500/80 p-2 flex flex-col justify-between">
            <div className="text-xs font-bold text-yellow-500 uppercase tracking-wider flex items-center gap-1">
              <span>Yellow Yard</span>
            </div>
            {renderHomeTokens('yellow')}
          </div>
        </div>
      </div>
    </div>
  );
}