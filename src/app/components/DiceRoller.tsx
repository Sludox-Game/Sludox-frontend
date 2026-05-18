import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Dices } from 'lucide-react';

interface DiceRollerProps {
  value: number | null;
  isRolling: boolean;
  onRoll: () => void;
  disabled: boolean;
}

export function DiceRoller({ value, isRolling, onRoll, disabled }: DiceRollerProps) {
  const renderDiceDots = (num: number) => {
    const dotPositions: { [key: number]: string[] } = {
      1: ['center'],
      2: ['top-left', 'bottom-right'],
      3: ['top-left', 'center', 'bottom-right'],
      4: ['top-left', 'top-right', 'bottom-left', 'bottom-right'],
      5: ['top-left', 'top-right', 'center', 'bottom-left', 'bottom-right'],
      6: ['top-left', 'top-right', 'middle-left', 'middle-right', 'bottom-left', 'bottom-right'],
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
        'center': 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
      };
      return positionMap[position] || '';
    };

    return (
      <div className="relative w-20 h-20 bg-white rounded-xl shadow-2xl border-2 border-gray-300">
        {positions.map((pos, index) => (
          <div
            key={index}
            className={`absolute w-3 h-3 bg-black rounded-full ${getDotPosition(pos)}`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Dice Display */}
      <motion.div
        animate={isRolling ? { rotate: [0, 360, 720, 1080] } : {}}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        {value ? (
          renderDiceDots(value)
        ) : (
          <div className="w-20 h-20 bg-white rounded-xl shadow-2xl border-2 border-gray-300 flex items-center justify-center">
            <Dices className="w-10 h-10 text-gray-400" />
          </div>
        )}
      </motion.div>

      {/* Roll Button */}
      {!value && (
        <Button
          onClick={onRoll}
          disabled={disabled || isRolling}
          className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-black font-bold"
        >
          {isRolling ? 'Rolling...' : 'Roll Dice'}
        </Button>
      )}

      {value && (
        <div className="text-white font-bold text-xl">
          You rolled a {value}!
        </div>
      )}
    </div>
  );
}
