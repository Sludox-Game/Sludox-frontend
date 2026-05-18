import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useWallet } from '../contexts/WalletContext';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Users, Link2, Trophy, ArrowLeft, Loader2, Copy } from 'lucide-react';
import { toast } from 'sonner';

export function MatchmakingPage() {
  const navigate = useNavigate();
  const { connected, balance } = useWallet();
  const [searching, setSearching] = useState(false);
  const [playersFound, setPlayersFound] = useState(0);
  const [lobbyCode, setLobbyCode] = useState('');
  const [createdLobbyId, setCreatedLobbyId] = useState('');

  useEffect(() => {
    if (!connected) {
      navigate('/');
    }
  }, [connected, navigate]);

  useEffect(() => {
    if (searching) {
      const interval = setInterval(() => {
        setPlayersFound((prev) => {
          if (prev >= 3) {
            clearInterval(interval);
            setTimeout(() => {
              const gameId = Math.random().toString(36).substring(7);
              navigate(`/game/${gameId}`);
            }, 1000);
            return 4;
          }
          return prev + 1;
        });
      }, 2000);

      return () => clearInterval(interval);
    }
  }, [searching, navigate]);

  const handleStartSearch = () => {
    if (balance < 0.2) {
      toast.error('Insufficient balance. You need at least 0.2 XLM to play.');
      return;
    }
    setSearching(true);
    setPlayersFound(1); // Current player
  };

  const handleCancelSearch = () => {
    setSearching(false);
    setPlayersFound(0);
  };

  const handleCreateLobby = () => {
    const lobbyId = Math.random().toString(36).substring(2, 8).toUpperCase();
    setCreatedLobbyId(lobbyId);
    toast.success('Private lobby created!');
  };

  const handleJoinLobby = () => {
    if (lobbyCode.length < 6) {
      toast.error('Please enter a valid lobby code');
      return;
    }
    navigate(`/lobby/${lobbyCode}`);
  };

  const copyLobbyLink = () => {
    const link = `${window.location.origin}/lobby/${createdLobbyId}`;
    navigator.clipboard.writeText(link);
    toast.success('Lobby link copied to clipboard!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      {/* Header */}
      <header className="border-b border-white/10 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Button
            variant="ghost"
            onClick={() => navigate('/')}
            className="text-white hover:bg-white/10"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div className="text-right">
            <div className="text-sm text-white/60">Balance</div>
            <div className="text-lg font-bold text-white">{balance.toFixed(2)} XLM</div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Find a Match</h1>
          <p className="text-white/70">Choose how you want to play</p>
        </div>

        <Tabs defaultValue="global" className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-white/10">
            <TabsTrigger value="global" className="data-[state=active]:bg-white/20">
              <Users className="w-4 h-4 mr-2" />
              Global Queue
            </TabsTrigger>
            <TabsTrigger value="private" className="data-[state=active]:bg-white/20">
              <Link2 className="w-4 h-4 mr-2" />
              Private Lobby
            </TabsTrigger>
          </TabsList>

          <TabsContent value="global" className="mt-6">
            <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Trophy className="w-6 h-6 text-yellow-400" />
                  Global Matchmaking
                </CardTitle>
                <CardDescription className="text-white/70">
                  Get matched with players from around the world
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Game Info */}
                <div className="bg-white/5 rounded-lg p-4 space-y-2">
                  <div className="flex justify-between text-white/80">
                    <span>Buy-in:</span>
                    <span className="font-bold text-yellow-400">0.2 XLM</span>
                  </div>
                  <div className="flex justify-between text-white/80">
                    <span>Total Pot:</span>
                    <span className="font-bold text-white">0.8 XLM</span>
                  </div>
                  <div className="flex justify-between text-white/80">
                    <span>Capture Reward:</span>
                    <span className="font-bold text-green-400">0.05 XLM</span>
                  </div>
                  <div className="flex justify-between text-white/80">
                    <span>Platform Fee:</span>
                    <span className="font-bold text-white/60">5% (0.04 XLM)</span>
                  </div>
                </div>

                {/* Search Status */}
                {searching ? (
                  <div className="space-y-4">
                    <div className="flex items-center justify-center gap-3 text-white">
                      <Loader2 className="w-6 h-6 animate-spin text-yellow-400" />
                      <span className="text-lg">Finding players...</span>
                    </div>

                    <div className="bg-white/5 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-white/80">Players Found</span>
                        <span className="text-white font-bold">{playersFound} / 4</span>
                      </div>
                      <div className="w-full bg-white/10 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-yellow-400 to-orange-500 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${(playersFound / 4) * 100}%` }}
                        />
                      </div>
                    </div>

                    <Button
                      onClick={handleCancelSearch}
                      variant="outline"
                      className="w-full border-red-500 text-red-500 hover:bg-red-500/10"
                    >
                      Cancel Search
                    </Button>
                  </div>
                ) : (
                  <Button
                    onClick={handleStartSearch}
                    className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-black font-bold"
                    size="lg"
                  >
                    Start Matchmaking
                  </Button>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="private" className="mt-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Create Lobby */}
              <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white">Create Lobby</CardTitle>
                  <CardDescription className="text-white/70">
                    Invite your friends to play
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {createdLobbyId ? (
                    <div className="space-y-3">
                      <div className="bg-white/5 rounded-lg p-4">
                        <div className="text-white/60 text-sm mb-1">Lobby Code</div>
                        <div className="text-2xl font-bold text-white tracking-wider">
                          {createdLobbyId}
                        </div>
                      </div>
                      <Button
                        onClick={copyLobbyLink}
                        variant="outline"
                        className="w-full border-white/20 text-white hover:bg-white/10"
                      >
                        <Copy className="w-4 h-4 mr-2" />
                        Copy Invite Link
                      </Button>
                      <Button
                        onClick={() => navigate(`/lobby/${createdLobbyId}`)}
                        className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-black font-bold"
                      >
                        Enter Lobby
                      </Button>
                    </div>
                  ) : (
                    <Button
                      onClick={handleCreateLobby}
                      className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-black font-bold"
                      size="lg"
                    >
                      Create New Lobby
                    </Button>
                  )}
                </CardContent>
              </Card>

              {/* Join Lobby */}
              <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white">Join Lobby</CardTitle>
                  <CardDescription className="text-white/70">
                    Enter a friend's lobby code
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm text-white/70">Lobby Code</label>
                    <Input
                      value={lobbyCode}
                      onChange={(e) => setLobbyCode(e.target.value.toUpperCase())}
                      placeholder="XXXXXX"
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/40 text-center text-xl tracking-wider"
                      maxLength={6}
                    />
                  </div>
                  <Button
                    onClick={handleJoinLobby}
                    className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-black font-bold"
                    size="lg"
                  >
                    Join Lobby
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
