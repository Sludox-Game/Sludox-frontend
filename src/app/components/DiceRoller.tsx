import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Dices, Volume2, VolumeX } from 'lucide-react';
import { useGame } from '../contexts/GameContext';

interface DiceRollerProps {
  value: number | null;
  isRolling: boolean;
  onRoll: () => void;
  disabled: boolean;
}

export function DiceRoller({
  value,
  isRolling,
  onRoll,
  disabled,
}: DiceRollerProps) {
  const { soundEnabled, setSoundEnabled, gameState } = useGame();

  const renderDiceDots = (num: number) => {
    const dotPositions: { [key: number]: string[] } = {
      1: ['center'],
      2: ['top-left', 'bottom-right'],
      3: ['top-left', 'center', 'bottom-right'],
      4: ['top-left', 'top-right', 'bottom-left', 'bottom-right'],
      5: ['top-left', 'top-right', 'center', 'bottom-left', 'bottom-right'],
      6: [
        'top-left',
        'top-right',
        'middle-left',
        'middle-right',
        'bottom-left',
        'bottom-right',
      ],
    };

    const positions = dotPositions[num] || [];

    const getDotPosition = (position: string) => {
      const positionMap: { [key: string]: string } = {
        'top-left': 'top-2 left-2',
        'top-right': 'top-2 right-2',
        'middle-left': 'top-1/2 left-2 -translate-y-1/2',
        'middle-right': 'top-1/2 right-2 -translate-y-1/2',
        'bottom-left': 'bottom-2 left-2',
        'bottom-right': 'bottom-2 right-2',
        center: 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
      };
      return positionMap[position] || '';
    };

    return (
      <div
        className="relative w-24 h-24 bg-gradient-to-br from-white via-slate-100 to-slate-200 rounded-2xl shadow-2xl border-4 border-slate-300 transform transition-transform"
        data-testid={`dice-value-${num}`}
      >
        {positions.map((pos, index) => (
          <div
            key={index}
            className={`absolute w-4 h-4 bg-slate-900 rounded-full shadow-inner ${getDotPosition(
              pos,
            )}`}
          />
        ))}
      </div>
    );
  };

  return (
    <div
      className="flex flex-col items-center gap-3 p-3 bg-black/20 rounded-2xl border border-white/10 backdrop-blur-md"
      data-testid="dice-roller-container"
    >
      {/* Sound Toggle Bar (SG-F06) */}
      <div className="w-full flex justify-between items-center text-xs text-white/60 px-2">
        <span className="font-semibold text-yellow-400">
          Turn: {gameState.currentTurnColor.toUpperCase()}
        </span>
        <button
          onClick={() => setSoundEnabled(!soundEnabled)}
          className="flex items-center gap-1 hover:text-white transition-colors"
          title="Toggle Game Audio"
          data-testid="sound-toggle-btn"
        >
          {soundEnabled ? (
            <>
              <Volume2 className="w-3.5 h-3.5 text-green-400" />
              <span>Audio On</span>
            </>
          ) : (
            <>
              <VolumeX className="w-3.5 h-3.5 text-red-400" />
              <span>Muted</span>
            </>
          )}
        </button>
      </div>

      {/* Dice Face with Motion */}
      <motion.div
        animate={
          isRolling
            ? {
                rotate: [0, 180, 360, 540, 720],
                scale: [1, 1.2, 0.9, 1.15, 1],
              }
            : { scale: 1 }
        }
        transition={{ duration: 0.55, ease: 'easeInOut' }}
        className="cursor-pointer"
        onClick={() => !disabled && !isRolling && !value && onRoll()}
      >
        {value ? (
          renderDiceDots(value)
        ) : (
          <div
            className="w-24 h-24 bg-gradient-to-br from-white/95 to-slate-200 rounded-2xl shadow-2xl border-4 border-slate-300 flex items-center justify-center hover:scale-105 transition-transform"
            data-testid="dice-placeholder"
          >
            <Dices className="w-12 h-12 text-slate-700 animate-pulse" />
          </div>
        )}
      </motion.div>

      {/* Action Controls */}
      {!value ? (
        <Button
          onClick={onRoll}
          disabled={disabled || isRolling}
          data-testid="roll-dice-btn"
          className="w-48 h-11 bg-gradient-to-r from-yellow-400 via-amber-500 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-black font-extrabold shadow-lg shadow-orange-500/20 disabled:opacity-40"
        >
          {isRolling ? 'Rolling...' : 'Roll Dice'}
        </Button>
      ) : (
        <div className="flex flex-col items-center">
          <div className="text-yellow-300 font-extrabold text-lg flex items-center gap-1.5 animate-pulse">
            <span>Rolled a {value}!</span>
          </div>
          <span className="text-white/70 text-xs mt-0.5">
            Select a highlighted token to advance
          </span>
        </div>
      )}
    </div>
  );
}
