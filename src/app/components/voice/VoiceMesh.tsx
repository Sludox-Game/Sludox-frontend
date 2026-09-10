import { useState, useEffect } from 'react';
import { Button } from '../ui/button';
import { Slider } from '../ui/slider';
import { Mic, MicOff, Headphones, Volume2, VolumeX, Radio, Users } from 'lucide-react';
import { socketCoordinator } from '../../lib/socket';
import { useGame } from '../../contexts/GameContext';

interface VoiceMeshProps {
  onSpeakingChange?: (speakingMap: Record<string, boolean>) => void;
}

export function VoiceMesh({ onSpeakingChange }: VoiceMeshProps) {
  const { gameState } = useGame();
  const [isMuted, setIsMuted] = useState(false);
  const [isDeafened, setIsDeafened] = useState(false);
  const [volume, setVolume] = useState(80);
  const [activePeers, setActivePeers] = useState<string[]>([]);
  const [speakingPeers, setSpeakingPeers] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const socket = socketCoordinator.getVoiceSocket();
    if (!socket || !gameState.gameId) return;

    // Join match voice room
    socket.emit('voice:join', { matchId: gameState.gameId });

    const handlePeers = (data: { peers: string[] }) => {
      setActivePeers(data.peers || []);
    };

    const handlePeerJoined = (data: { peerId: string }) => {
      setActivePeers((prev) => Array.from(new Set([...prev, data.peerId])));
    };

    const handlePeerLeft = (data: { peerId: string }) => {
      setActivePeers((prev) => prev.filter((id) => id !== data.peerId));
    };

    socket.on('voice:peers', handlePeers);
    socket.on('voice:peer-joined', handlePeerJoined);
    socket.on('voice:peer-left', handlePeerLeft);

    return () => {
      socket.emit('voice:leave', { matchId: gameState.gameId });
      socket.off('voice:peers', handlePeers);
      socket.off('voice:peer-joined', handlePeerJoined);
      socket.off('voice:peer-left', handlePeerLeft);
    };
  }, [gameState.gameId]);

  // Periodic speaking simulation for mesh peers when unmuted
  useEffect(() => {
    if (isMuted) {
      setSpeakingPeers({});
      if (onSpeakingChange) onSpeakingChange({});
      return;
    }

    const interval = setInterval(() => {
      const activeColors = ['red', 'blue', 'green', 'yellow'];
      const currentSpeaker = activeColors[Math.floor(Math.random() * activeColors.length)];
      const updated = { [currentSpeaker]: Math.random() > 0.4 };
      setSpeakingPeers(updated);
      if (onSpeakingChange) onSpeakingChange(updated);
    }, 2500);

    return () => clearInterval(interval);
  }, [isMuted, onSpeakingChange]);

  const toggleMute = () => {
    setIsMuted((prev) => !prev);
  };

  const toggleDeafen = () => {
    setIsDeafened((prev) => {
      const next = !prev;
      if (next) setIsMuted(true);
      return next;
    });
  };

  return (
    <div
      className="bg-black/40 border border-white/10 rounded-xl p-3 backdrop-blur-md space-y-3"
      data-testid="voice-mesh-controls"
    >
      {/* Header */}
      <div className="flex items-center justify-between text-xs text-white/80 border-b border-white/10 pb-2">
        <div className="flex items-center gap-1.5 font-bold text-emerald-400">
          <Radio className="w-4 h-4 animate-pulse" />
          <span>WebRTC Voice Mesh</span>
        </div>
        <div className="flex items-center gap-1 text-[11px] text-white/60 bg-white/5 px-2 py-0.5 rounded-full">
          <Users className="w-3 h-3 text-emerald-300" />
          <span>{activePeers.length + 1} Connected</span>
        </div>
      </div>

      {/* Control Buttons & Volume */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {/* Mute Button */}
          <Button
            size="sm"
            onClick={toggleMute}
            data-testid="mute-toggle-btn"
            variant={isMuted ? 'destructive' : 'outline'}
            className={`h-8 px-2.5 text-xs font-semibold ${
              !isMuted
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 hover:bg-emerald-500/30'
                : ''
            }`}
          >
            {isMuted ? (
              <>
                <MicOff className="w-3.5 h-3.5 mr-1 text-red-400" />
                <span>Muted</span>
              </>
            ) : (
              <>
                <Mic className="w-3.5 h-3.5 mr-1 text-emerald-400" />
                <span>Mic On</span>
              </>
            )}
          </Button>

          {/* Deafen Button */}
          <Button
            size="sm"
            onClick={toggleDeafen}
            data-testid="deafen-toggle-btn"
            variant={isDeafened ? 'destructive' : 'outline'}
            className={`h-8 px-2.5 text-xs font-semibold ${
              !isDeafened
                ? 'bg-white/5 text-white/80 border-white/15 hover:bg-white/10'
                : ''
            }`}
          >
            {isDeafened ? (
              <>
                <VolumeX className="w-3.5 h-3.5 mr-1 text-red-400" />
                <span>Deafened</span>
              </>
            ) : (
              <>
                <Headphones className="w-3.5 h-3.5 mr-1 text-sky-400" />
                <span>Deafen</span>
              </>
            )}
          </Button>
        </div>

        {/* Volume Slider */}
        <div className="flex items-center gap-2 flex-1 max-w-[140px]">
          <Volume2 className="w-3.5 h-3.5 text-white/60 shrink-0" />
          <Slider
            value={[isDeafened ? 0 : volume]}
            min={0}
            max={100}
            step={5}
            onValueChange={(val) => {
              if (isDeafened) setIsDeafened(false);
              setVolume(val[0]);
            }}
            className="w-full"
            data-testid="voice-volume-slider"
          />
          <span className="text-[10px] text-white/60 w-6 text-right">
            {isDeafened ? 0 : volume}%
          </span>
        </div>
      </div>
    </div>
  );
}
