import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Player } from '../contexts/GameContext';
import { Bot, User, Coins, Home, Play, Trophy } from 'lucide-react';

interface PlayerCardProps {
  player: Player;
  isActive: boolean;
}

export function PlayerCard({ player, isActive }: PlayerCardProps) {
  const getColorClass = (color: string) => {
    const colors = {
      red: 'from-red-500 to-red-600',
      blue: 'from-blue-500 to-blue-600',
      green: 'from-green-500 to-green-600',
      yellow: 'from-yellow-500 to-yellow-600',
    };
    return colors[color as keyof typeof colors] || 'from-gray-500 to-gray-600';
  };

  const getColorBorder = (color: string) => {
    const colors = {
      red: 'border-red-500',
      blue: 'border-blue-500',
      green: 'border-green-500',
      yellow: 'border-yellow-500',
    };
    return colors[color as keyof typeof colors] || 'border-gray-500';
  };

  return (
    <Card
      className={`bg-white/10 border-white/20 backdrop-blur-sm transition-all ${
        isActive ? `border-4 ${getColorBorder(player.color)} shadow-lg scale-105` : ''
      }`}
    >
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Avatar className={`bg-gradient-to-br ${getColorClass(player.color)}`}>
              <AvatarFallback className="bg-transparent">
                {player.type === 'ai' ? (
                  <Bot className="w-5 h-5 text-white" />
                ) : (
                  <User className="w-5 h-5 text-white" />
                )}
              </AvatarFallback>
            </Avatar>
            <div>
              <div className="text-white font-bold capitalize">{player.color}</div>
              {player.publicKey && (
                <div className="text-xs text-white/60">
                  {player.publicKey.slice(0, 6)}...{player.publicKey.slice(-4)}
                </div>
              )}
            </div>
          </div>
          {player.type === 'ai' && (
            <Badge variant="secondary" className="text-xs">
              AI
            </Badge>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {/* Current Stake */}
        <div className="flex items-center justify-between bg-white/5 rounded-lg p-2">
          <div className="flex items-center gap-2 text-white/70 text-sm">
            <Coins className="w-4 h-4" />
            <span>Stake</span>
          </div>
          <span className="text-yellow-400 font-bold">
            {player.currentStake.toFixed(2)} XLM
          </span>
        </div>

        {/* Token Status */}
        <div className="grid grid-cols-3 gap-2 text-xs">
          <div className="bg-white/5 rounded-lg p-2 text-center">
            <Home className="w-4 h-4 mx-auto mb-1 text-white/60" />
            <div className="text-white/60">Home</div>
            <div className="text-white font-bold">{player.tokensInHome}</div>
          </div>
          <div className="bg-white/5 rounded-lg p-2 text-center">
            <Play className="w-4 h-4 mx-auto mb-1 text-blue-400" />
            <div className="text-white/60">Play</div>
            <div className="text-white font-bold">{player.tokensInPlay}</div>
          </div>
          <div className="bg-white/5 rounded-lg p-2 text-center">
            <Trophy className="w-4 h-4 mx-auto mb-1 text-yellow-400" />
            <div className="text-white/60">Done</div>
            <div className="text-white font-bold">{player.tokensFinished}</div>
          </div>
        </div>

        {/* Loss Tickets (if any) */}
        {player.lossTickets > 0 && (
          <div className="flex items-center justify-between bg-purple-500/20 rounded-lg p-2 border border-purple-500/50">
            <div className="text-purple-300 text-sm">Loss Tickets</div>
            <span className="text-purple-300 font-bold">{player.lossTickets}</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
