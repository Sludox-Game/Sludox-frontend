import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Player } from '../contexts/GameContext';
import { Bot, User, Coins, Home, Play, Trophy, Mic } from 'lucide-react';

interface PlayerCardProps {
  player: Player;
  isActive: boolean;
  isSpeaking?: boolean;
}

export function PlayerCard({ player, isActive, isSpeaking = false }: PlayerCardProps) {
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

  const tokens = player.tokens || [];
  const tokensInHome = tokens.filter((t) => t.state === 'home').length;
  const tokensInPlay = tokens.filter((t) => t.state === 'active').length;
  const tokensFinished = tokens.filter((t) => t.state === 'finished').length;

  return (
    <Card
      data-testid={`player-card-${player.color}`}
      className={`bg-white/10 border-white/20 backdrop-blur-sm transition-all ${
        isActive ? `border-4 ${getColorBorder(player.color)} shadow-lg scale-102` : ''
      }`}
    >
      <CardHeader className="pb-2 pt-3 px-3">
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="relative">
              <Avatar
                className={`bg-gradient-to-br ${getColorClass(player.color)} transition-all ${
                  isSpeaking
                    ? 'ring-4 ring-emerald-400 ring-offset-2 ring-offset-slate-900 shadow-[0_0_12px_rgba(52,211,153,0.8)]'
                    : ''
                }`}
                data-testid={`player-avatar-${player.color}`}
              >
                <AvatarFallback className="bg-transparent">
                  {player.type === 'ai' ? (
                    <Bot className="w-5 h-5 text-white" />
                  ) : (
                    <User className="w-5 h-5 text-white" />
                  )}
                </AvatarFallback>
              </Avatar>
              {isSpeaking && (
                <div
                  className="absolute -bottom-1 -right-1 bg-emerald-500 text-white rounded-full p-0.5 shadow animate-pulse"
                  data-testid="speaking-indicator"
                >
                  <Mic className="w-2.5 h-2.5" />
                </div>
              )}
            </div>
            <div>
              <div className="text-white font-bold text-sm capitalize flex items-center gap-1.5">
                <span>{player.color}</span>
                {isActive && (
                  <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                )}
              </div>
              {player.publicKey && (
                <div className="text-[10px] text-white/60">
                  {player.publicKey.slice(0, 5)}...{player.publicKey.slice(-4)}
                </div>
              )}
            </div>
          </div>
          <div className="flex items-center gap-1">
            {player.type === 'ai' && (
              <Badge variant="secondary" className="text-[10px] h-5 px-1.5 bg-purple-500/30 text-purple-200">
                AI BOT
              </Badge>
            )}
            {!player.isConnected && (
              <Badge variant="destructive" className="text-[10px] h-5 px-1.5">
                Offline
              </Badge>
            )}
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 px-3 pb-3">
        {/* Current Stake */}
        <div className="flex items-center justify-between bg-white/5 rounded-lg py-1 px-2.5">
          <div className="flex items-center gap-1.5 text-white/70 text-xs">
            <Coins className="w-3.5 h-3.5 text-yellow-400" />
            <span>Stake</span>
          </div>
          <span className="text-yellow-400 font-bold text-xs">
            {(player.currentStake ?? 0.2).toFixed(2)} XLM
          </span>
        </div>

        {/* Token Status */}
        <div className="grid grid-cols-3 gap-1.5 text-xs">
          <div className="bg-white/5 rounded-lg p-1.5 text-center">
            <Home className="w-3.5 h-3.5 mx-auto mb-0.5 text-white/60" />
            <div className="text-white/60 text-[10px]">Home</div>
            <div className="text-white font-bold">{tokensInHome}</div>
          </div>
          <div className="bg-white/5 rounded-lg p-1.5 text-center">
            <Play className="w-3.5 h-3.5 mx-auto mb-0.5 text-blue-400" />
            <div className="text-white/60 text-[10px]">Track</div>
            <div className="text-white font-bold">{tokensInPlay}</div>
          </div>
          <div className="bg-white/5 rounded-lg p-1.5 text-center">
            <Trophy className="w-3.5 h-3.5 mx-auto mb-0.5 text-yellow-400" />
            <div className="text-white/60 text-[10px]">Goal</div>
            <div className="text-white font-bold">{tokensFinished}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
