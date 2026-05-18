import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Trophy, Coins, Target, Users } from 'lucide-react';

interface GameStatsProps {
  totalPot: number;
  dailyPool: number;
  matchesPlayed?: number;
  winRate?: number;
}

export function GameStats({ totalPot, dailyPool, matchesPlayed = 0, winRate = 0 }: GameStatsProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-white text-sm flex items-center gap-2">
            <Trophy className="w-4 h-4 text-yellow-400" />
            Total Pot
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-yellow-400">
            {totalPot.toFixed(2)} XLM
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-white text-sm flex items-center gap-2">
            <Coins className="w-4 h-4 text-green-400" />
            Daily Pool
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-green-400">
            {dailyPool.toFixed(2)} XLM
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-white text-sm flex items-center gap-2">
            <Users className="w-4 h-4 text-blue-400" />
            Matches
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-white">
            {matchesPlayed}
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-white text-sm flex items-center gap-2">
            <Target className="w-4 h-4 text-purple-400" />
            Win Rate
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-purple-400">
            {winRate}%
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
