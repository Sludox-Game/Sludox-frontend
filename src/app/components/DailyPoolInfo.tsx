import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Coins, Clock, Gift, Users } from 'lucide-react';

interface DailyPoolInfoProps {
  poolBalance: number;
  myLossTickets: number;
  totalTickets: number;
  timeUntilDraw: string;
}

export function DailyPoolInfo({
  poolBalance,
  myLossTickets,
  totalTickets,
  timeUntilDraw,
}: DailyPoolInfoProps) {
  const myChance = totalTickets > 0 ? ((myLossTickets / totalTickets) * 100).toFixed(2) : '0';

  return (
    <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <Gift className="w-6 h-6 text-purple-400" />
          Loser's Rebate Pool
        </CardTitle>
        <CardDescription className="text-white/70">
          Daily pool funded by platform rake (5%)
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Pool Balance */}
        <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-white/70">Pool Balance</span>
            <Coins className="w-5 h-5 text-purple-400" />
          </div>
          <div className="text-3xl font-bold text-purple-300">
            {poolBalance.toFixed(2)} XLM
          </div>
        </div>

        {/* Time Until Draw */}
        <div className="flex items-center justify-between bg-white/5 rounded-lg p-3">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-white/60" />
            <span className="text-white/70 text-sm">Next Draw</span>
          </div>
          <span className="text-white font-bold">{timeUntilDraw}</span>
        </div>

        {/* My Tickets */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-white/60" />
              <span className="text-white/70 text-sm">Your Loss Tickets</span>
            </div>
            <span className="text-white font-bold">
              {myLossTickets} / {totalTickets}
            </span>
          </div>
          <Progress value={parseFloat(myChance)} className="h-2" />
          <div className="text-right text-sm text-white/70">
            {myChance}% chance to win
          </div>
        </div>

        {/* How It Works */}
        <div className="bg-white/5 rounded-lg p-3 text-sm text-white/70">
          <h4 className="font-bold text-white mb-2">How it works:</h4>
          <ul className="space-y-1 list-disc list-inside">
            <li>5% rake from each game funds this pool</li>
            <li>Earn tickets for tokens lost in games</li>
            <li>Daily random draw distributes the pool</li>
            <li>More losses = more tickets = higher chance</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
