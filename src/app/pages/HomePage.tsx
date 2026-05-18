import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useWallet } from '../contexts/WalletContext';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../components/ui/dialog';
import { Wallet, Coins, Trophy, Users, Zap, Shield, Clock } from 'lucide-react';
import { toast } from 'sonner';
import { Leaderboard } from '../components/Leaderboard';
import { DailyPoolInfo } from '../components/DailyPoolInfo';

export function HomePage() {
  const navigate = useNavigate();
  const { connected, publicKey, balance, connect, disconnect } = useWallet();
  const [showWalletDialog, setShowWalletDialog] = useState(false);
  const [connecting, setConnecting] = useState(false);

  const handleConnect = async (provider: 'freighter' | 'albedo') => {
    setConnecting(true);
    try {
      await connect(provider);
      toast.success('Wallet connected successfully!');
      setShowWalletDialog(false);
    } catch (error) {
      toast.error('Failed to connect wallet');
    } finally {
      setConnecting(false);
    }
  };

  const handlePlayNow = () => {
    if (!connected) {
      setShowWalletDialog(true);
    } else {
      navigate('/matchmaking');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      {/* Header */}
      <header className="border-b border-white/10 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center">
              <Trophy className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-white">Sludox</h1>
          </div>

          {connected ? (
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-sm text-white/60">Balance</div>
                <div className="text-lg font-bold text-white">{balance.toFixed(2)} XLM</div>
              </div>
              <Button variant="outline" onClick={disconnect} className="border-white/20 text-white hover:bg-white/10">
                <Wallet className="w-4 h-4 mr-2" />
                {publicKey?.slice(0, 6)}...{publicKey?.slice(-4)}
              </Button>
            </div>
          ) : (
            <Button onClick={() => setShowWalletDialog(true)} className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-black font-bold">
              <Wallet className="w-4 h-4 mr-2" />
              Connect Wallet
            </Button>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <div className="container mx-auto px-4 py-20">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Play Ludo,
            <br />
            <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-transparent bg-clip-text">
              Win Real XLM
            </span>
          </h2>
          <p className="text-xl text-white/80 mb-8">
            The first Web3-native multiplayer Ludo game on Stellar blockchain.
            Micro-stakes, instant payouts, and zero friction.
          </p>
          <Button
            size="lg"
            onClick={handlePlayNow}
            className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-black font-bold text-lg px-8 py-6"
          >
            Play Now
          </Button>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
            <CardHeader>
              <Coins className="w-10 h-10 text-yellow-400 mb-2" />
              <CardTitle className="text-white">Micro-Stakes</CardTitle>
              <CardDescription className="text-white/70">
                Buy-in at just 0.2 XLM per match
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
            <CardHeader>
              <Zap className="w-10 h-10 text-yellow-400 mb-2" />
              <CardTitle className="text-white">Instant Payouts</CardTitle>
              <CardDescription className="text-white/70">
                Earn 0.05 XLM for each token captured
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
            <CardHeader>
              <Trophy className="w-10 h-10 text-yellow-400 mb-2" />
              <CardTitle className="text-white">Loser's Rebate</CardTitle>
              <CardDescription className="text-white/70">
                Daily pool rewards for defeated players
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
            <CardHeader>
              <Users className="w-10 h-10 text-yellow-400 mb-2" />
              <CardTitle className="text-white">Fast Matchmaking</CardTitle>
              <CardDescription className="text-white/70">
                Global queue & private lobbies
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* Leaderboard and Daily Pool Section */}
        {connected && (
          <div className="grid md:grid-cols-2 gap-6 mb-16">
            <Leaderboard />
            <DailyPoolInfo
              poolBalance={450.5}
              myLossTickets={12}
              totalTickets={240}
              timeUntilDraw="18h 32m"
            />
          </div>
        )}

        {/* How It Works */}
        <Card className="bg-white/10 border-white/20 backdrop-blur-sm mb-16">
          <CardHeader>
            <CardTitle className="text-white text-2xl">How It Works</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-white/80">
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-yellow-400 text-black flex items-center justify-center font-bold flex-shrink-0">
                1
              </div>
              <div>
                <h4 className="font-bold text-white mb-1">Connect Your Wallet</h4>
                <p>Link your Freighter or Albedo wallet to start playing</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-yellow-400 text-black flex items-center justify-center font-bold flex-shrink-0">
                2
              </div>
              <div>
                <h4 className="font-bold text-white mb-1">Join a Match</h4>
                <p>Choose global matchmaking or create a private lobby with friends</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-yellow-400 text-black flex items-center justify-center font-bold flex-shrink-0">
                3
              </div>
              <div>
                <h4 className="font-bold text-white mb-1">Play & Earn</h4>
                <p>Roll dice, capture tokens, and earn instant XLM rewards mid-game</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-yellow-400 text-black flex items-center justify-center font-bold flex-shrink-0">
                4
              </div>
              <div>
                <h4 className="font-bold text-white mb-1">Win or Get Rebate</h4>
                <p>Winners take the pot, losers earn tickets for the daily pool</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Web3 Features */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
            <CardHeader>
              <Shield className="w-10 h-10 text-blue-400 mb-2" />
              <CardTitle className="text-white">Session Keys</CardTitle>
              <CardDescription className="text-white/70">
                Sign once per session. No constant wallet pop-ups during gameplay.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
            <CardHeader>
              <Zap className="w-10 h-10 text-yellow-400 mb-2" />
              <CardTitle className="text-white">Low Latency</CardTitle>
              <CardDescription className="text-white/70">
                Under 1-second perceived latency for all game moves on Stellar.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
            <CardHeader>
              <Clock className="w-10 h-10 text-green-400 mb-2" />
              <CardTitle className="text-white">15s Turn Timer</CardTitle>
              <CardDescription className="text-white/70">
                Fast-paced gameplay with AI failover for disconnected players.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* Footer Info */}
        <div className="text-center text-white/60 text-sm">
          <p>Built on Stellar blockchain • Powered by Soroban smart contracts</p>
          <p className="mt-2">Mobile-first PWA • Freighter & Albedo wallet support</p>
        </div>
      </div>

      {/* Wallet Connection Dialog */}
      <Dialog open={showWalletDialog} onOpenChange={setShowWalletDialog}>
        <DialogContent className="bg-gray-900 text-white border-white/20">
          <DialogHeader>
            <DialogTitle>Connect Wallet</DialogTitle>
            <DialogDescription className="text-white/70">
              Choose your preferred Stellar wallet to connect
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            <Button
              onClick={() => handleConnect('freighter')}
              disabled={connecting}
              className="w-full bg-white/10 hover:bg-white/20 text-white border border-white/20"
              size="lg"
            >
              <Wallet className="w-5 h-5 mr-2" />
              Freighter Wallet
            </Button>
            <Button
              onClick={() => handleConnect('albedo')}
              disabled={connecting}
              className="w-full bg-white/10 hover:bg-white/20 text-white border border-white/20"
              size="lg"
            >
              <Wallet className="w-5 h-5 mr-2" />
              Albedo Wallet
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}