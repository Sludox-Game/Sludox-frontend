import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router';
import { useWallet } from '../contexts/WalletContext';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Avatar, AvatarFallback } from '../components/ui/avatar';
import { Badge } from '../components/ui/badge';
import { ArrowLeft, Copy, Crown, User } from 'lucide-react';
import { toast } from 'sonner';

interface LobbyPlayer {
  id: string;
  publicKey: string;
  color: 'red' | 'blue' | 'green' | 'yellow';
  isHost: boolean;
  ready: boolean;
}

export function LobbyPage() {
  const navigate = useNavigate();
  const { lobbyId } = useParams();
  const { connected, publicKey } = useWallet();
  const [players, setPlayers] = useState<LobbyPlayer[]>([]);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (!connected) {
      navigate('/');
      return;
    }

    // Mock: Add current player as host
    setPlayers([
      {
        id: '1',
        publicKey: publicKey || 'GXXXSTELLAR',
        color: 'red',
        isHost: true,
        ready: false,
      },
    ]);

    // Simulate other players joining
    const timeout = setTimeout(() => {
      setPlayers((prev) => [
        ...prev,
        {
          id: '2',
          publicKey: 'GXXXSTELLAR2',
          color: 'blue',
          isHost: false,
          ready: true,
        },
        {
          id: '3',
          publicKey: 'GXXXSTELLAR3',
          color: 'green',
          isHost: false,
          ready: false,
        },
      ]);
    }, 2000);

    return () => clearTimeout(timeout);
  }, [connected, navigate, publicKey]);

  const handleToggleReady = () => {
    setIsReady(!isReady);
    setPlayers((prev) =>
      prev.map((p) =>
        p.publicKey === publicKey ? { ...p, ready: !isReady } : p
      )
    );
  };

  const handleStartGame = () => {
    if (players.length < 4) {
      toast.error('Need 4 players to start the game');
      return;
    }
    const allReady = players.every((p) => p.ready);
    if (!allReady) {
      toast.error('All players must be ready');
      return;
    }
    const gameId = Math.random().toString(36).substring(7);
    navigate(`/game/${gameId}`);
  };

  const copyLobbyLink = () => {
    const link = `${window.location.origin}/lobby/${lobbyId}`;
    navigator.clipboard.writeText(link);
    toast.success('Lobby link copied!');
  };

  const getColorClass = (color: string) => {
    const colors = {
      red: 'bg-red-500',
      blue: 'bg-blue-500',
      green: 'bg-green-500',
      yellow: 'bg-yellow-500',
    };
    return colors[color as keyof typeof colors] || 'bg-gray-500';
  };

  const isHost = players.find((p) => p.publicKey === publicKey)?.isHost;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      {/* Header */}
      <header className="border-b border-white/10 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Button
            variant="ghost"
            onClick={() => navigate('/matchmaking')}
            className="text-white hover:bg-white/10"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Leave Lobby
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Private Lobby</h1>
          <div className="flex items-center justify-center gap-2">
            <p className="text-white/70 text-lg">Code: {lobbyId}</p>
            <Button
              variant="ghost"
              size="sm"
              onClick={copyLobbyLink}
              className="text-white/70 hover:text-white hover:bg-white/10"
            >
              <Copy className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Players Grid */}
          {[0, 1, 2, 3].map((index) => {
            const player = players[index];
            return (
              <Card
                key={index}
                className={`bg-white/10 border-white/20 backdrop-blur-sm ${
                  player ? 'border-l-4' : ''
                } ${player ? `border-l-${player.color}-500` : ''}`}
              >
                <CardHeader>
                  <CardTitle className="text-white flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {player ? (
                        <>
                          <Avatar className={getColorClass(player.color)}>
                            <AvatarFallback className="bg-transparent">
                              <User className="w-5 h-5 text-white" />
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-sm">
                                {player.publicKey.slice(0, 6)}...
                                {player.publicKey.slice(-4)}
                              </span>
                              {player.isHost && (
                                <Crown className="w-4 h-4 text-yellow-400" />
                              )}
                            </div>
                          </div>
                        </>
                      ) : (
                        <span className="text-white/40">Waiting for player...</span>
                      )}
                    </div>
                    {player && (
                      <Badge
                        variant={player.ready ? 'default' : 'secondary'}
                        className={
                          player.ready
                            ? 'bg-green-500 hover:bg-green-600'
                            : 'bg-gray-600'
                        }
                      >
                        {player.ready ? 'Ready' : 'Not Ready'}
                      </Badge>
                    )}
                  </CardTitle>
                </CardHeader>
              </Card>
            );
          })}
        </div>

        {/* Game Info */}
        <Card className="bg-white/10 border-white/20 backdrop-blur-sm mb-6">
          <CardHeader>
            <CardTitle className="text-white">Game Settings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/5 rounded-lg p-3">
                <div className="text-white/60 text-sm">Buy-in</div>
                <div className="text-xl font-bold text-yellow-400">0.2 XLM</div>
              </div>
              <div className="bg-white/5 rounded-lg p-3">
                <div className="text-white/60 text-sm">Total Pot</div>
                <div className="text-xl font-bold text-white">0.8 XLM</div>
              </div>
              <div className="bg-white/5 rounded-lg p-3">
                <div className="text-white/60 text-sm">Turn Timer</div>
                <div className="text-xl font-bold text-white">15s</div>
              </div>
              <div className="bg-white/5 rounded-lg p-3">
                <div className="text-white/60 text-sm">Capture Reward</div>
                <div className="text-xl font-bold text-green-400">0.05 XLM</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex gap-4">
          {isHost ? (
            <Button
              onClick={handleStartGame}
              disabled={players.length < 4}
              className="flex-1 bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-black font-bold"
              size="lg"
            >
              Start Game
            </Button>
          ) : (
            <Button
              onClick={handleToggleReady}
              className={`flex-1 ${
                isReady
                  ? 'bg-gray-600 hover:bg-gray-700'
                  : 'bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600'
              } text-${isReady ? 'white' : 'black'} font-bold`}
              size="lg"
            >
              {isReady ? 'Not Ready' : 'Ready Up'}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
