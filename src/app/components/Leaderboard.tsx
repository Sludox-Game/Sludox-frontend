import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { Trophy, Medal, TrendingUp } from 'lucide-react';

interface LeaderboardEntry {
  rank: number;
  publicKey: string;
  wins: number;
  totalEarnings: number;
  winRate: number;
}

const mockLeaderboard: LeaderboardEntry[] = [
  { rank: 1, publicKey: 'GXXXSTELLAR1', wins: 45, totalEarnings: 15.6, winRate: 78 },
  { rank: 2, publicKey: 'GXXXSTELLAR2', wins: 38, totalEarnings: 12.2, winRate: 72 },
  { rank: 3, publicKey: 'GXXXSTELLAR3', wins: 32, totalEarnings: 10.8, winRate: 68 },
  { rank: 4, publicKey: 'GXXXSTELLAR4', wins: 28, totalEarnings: 9.4, winRate: 65 },
  { rank: 5, publicKey: 'GXXXSTELLAR5', wins: 24, totalEarnings: 8.1, winRate: 62 },
];

export function Leaderboard() {
  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Trophy className="w-5 h-5 text-yellow-400" />;
    if (rank === 2) return <Medal className="w-5 h-5 text-gray-400" />;
    if (rank === 3) return <Medal className="w-5 h-5 text-orange-600" />;
    return <span className="text-white/60 font-bold">#{rank}</span>;
  };

  const getRankColor = (rank: number) => {
    if (rank === 1) return 'bg-yellow-500/20 border-yellow-500/50';
    if (rank === 2) return 'bg-gray-400/20 border-gray-400/50';
    if (rank === 3) return 'bg-orange-600/20 border-orange-600/50';
    return 'bg-white/5 border-white/10';
  };

  return (
    <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <TrendingUp className="w-6 h-6 text-yellow-400" />
          Leaderboard
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {mockLeaderboard.map((entry) => (
            <div
              key={entry.rank}
              className={`flex items-center justify-between p-3 rounded-lg border ${getRankColor(
                entry.rank
              )}`}
            >
              <div className="flex items-center gap-3">
                <div className="w-8 flex justify-center">
                  {getRankIcon(entry.rank)}
                </div>
                <Avatar className="bg-gradient-to-br from-purple-500 to-pink-500">
                  <AvatarFallback className="bg-transparent text-white font-bold">
                    {entry.publicKey.slice(0, 2)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="text-white font-bold text-sm">
                    {entry.publicKey.slice(0, 6)}...{entry.publicKey.slice(-4)}
                  </div>
                  <div className="text-white/60 text-xs">
                    {entry.wins} wins
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-green-400 font-bold">
                  {entry.totalEarnings.toFixed(2)} XLM
                </div>
                <Badge variant="secondary" className="text-xs">
                  {entry.winRate}% WR
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
