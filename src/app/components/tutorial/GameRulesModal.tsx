import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog';
import { Button } from '../ui/button';
import { Star, ShieldAlert, Trophy, Coins, Compass, ArrowRight } from 'lucide-react';
import { useGame } from '../../contexts/GameContext';

interface GameRulesModalProps {
  open: boolean;
  onClose: () => void;
}

export function GameRulesModal({ open, onClose }: GameRulesModalProps) {
  const { gameState } = useGame();

  const rules = [
    {
      icon: <Compass className="w-5 h-5 text-sky-400" />,
      title: 'Roll 6 to Exit the Yard',
      description:
        'Tokens start in your color yard. You must roll a 6 on your turn to enter the starting square (0, 13, 26, or 39).',
    },
    {
      icon: <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />,
      title: '8 Safe Star Squares',
      description:
        'The 4 starting squares and 4 star squares (0, 8, 13, 21, 26, 34, 39, 47) provide 100% immunity. Tokens on safe squares cannot be captured.',
    },
    {
      icon: <ShieldAlert className="w-5 h-5 text-rose-400" />,
      title: 'Collisions & 0.05 XLM Bounty',
      description:
        "Landing on an opponent on any non-safe track square captures their piece, sends it back to their yard, and transfers 0.05 XLM instantly to your wallet!",
    },
    {
      icon: <Trophy className="w-5 h-5 text-amber-400" />,
      title: 'Home Column & Exact Finish',
      description:
        'Travel 51 squares clockwise and turn into your private home column (squares 52-56). You need an exact roll to land on the Goal (square 57). Overshooting is not allowed.',
    },
    {
      icon: <Coins className="w-5 h-5 text-emerald-400" />,
      title: 'Soroban Escrow & 95% Winner Pot',
      description:
        'All player buy-ins (0.2 XLM) are securely locked in Soroban smart contracts. The winner claims 95% of the total pot, with 5% allocated to tournament prize staking.',
    },
  ];

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent
        className="bg-slate-950 text-white border-white/20 sm:max-w-lg max-h-[85vh] overflow-y-auto"
        data-testid="game-rules-modal"
      >
        <DialogHeader>
          <DialogTitle className="text-xl font-black text-yellow-400 flex items-center gap-2">
            <span>🎲 How to Play Sludox Ludo</span>
          </DialogTitle>
          <DialogDescription className="text-white/70">
            Rules, safe zones, on-chain mechanics, and prize distribution.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3 py-2">
          {rules.map((rule, idx) => (
            <div
              key={idx}
              className="flex items-start gap-3 p-3 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-colors"
            >
              <div className="p-2 bg-black/40 rounded-lg shrink-0 mt-0.5">
                {rule.icon}
              </div>
              <div className="space-y-0.5">
                <h4 className="font-bold text-sm text-white">{rule.title}</h4>
                <p className="text-xs text-white/70 leading-relaxed">
                  {rule.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-2 flex justify-end">
          <Button
            onClick={onClose}
            className="w-full bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-500 hover:to-amber-600 text-black font-extrabold"
          >
            <span>Got It, Let's Play</span>
            <ArrowRight className="w-4 h-4 ml-1.5" />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
