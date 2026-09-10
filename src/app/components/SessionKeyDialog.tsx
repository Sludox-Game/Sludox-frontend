import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Button } from './ui/button';
import { Shield, Clock, Lock, CheckCircle, Zap } from 'lucide-react';
import { useGame } from '../contexts/GameContext';
import { useWallet } from '../contexts/WalletContext';

interface SessionKeyDialogProps {
  open: boolean;
  onAuthorize?: () => void;
  onCancel: () => void;
}

export function SessionKeyDialog({
  open,
  onAuthorize,
  onCancel,
}: SessionKeyDialogProps) {
  const { gameState, authorizeSessionKey, sessionKey } = useGame();
  const { publicKey } = useWallet();
  const [authorizing, setAuthorizing] = useState(false);
  const [authorized, setAuthorized] = useState(false);

  const handleAuthorize = async () => {
    setAuthorizing(true);
    try {
      const matchId = gameState.gameId || 'match-demo';
      const wallet = publicKey || 'GXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXSTELLAR';

      authorizeSessionKey(matchId, wallet);

      setTimeout(() => {
        setAuthorizing(false);
        setAuthorized(true);
        if (onAuthorize) onAuthorize();
      }, 700);
    } catch {
      setAuthorizing(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onCancel()}>
      <DialogContent className="bg-slate-900 text-white border-white/20 sm:max-w-md" data-testid="session-key-dialog">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl text-yellow-400 font-bold">
            <Shield className="w-6 h-6 text-yellow-400" />
            Authorize Gasless Session Key
          </DialogTitle>
          <DialogDescription className="text-white/70">
            One-time signature delegation enables zero-popup turn execution.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-3">
          <div className="bg-white/5 rounded-xl p-4 space-y-3 border border-white/10">
            <div className="flex items-start gap-3">
              <Lock className="w-5 h-5 text-blue-400 mt-0.5" />
              <div>
                <h4 className="font-bold text-white text-sm">Scoped to Match Escrow</h4>
                <p className="text-xs text-white/70">
                  This ephemeral Ed25519 key can only sign Ludo rolls and token steps for match {gameState.gameId?.slice(0, 8) || 'current'}.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-yellow-400 mt-0.5" />
              <div>
                <h4 className="font-bold text-white text-sm">60-Minute Expiration</h4>
                <p className="text-xs text-white/70">
                  Stored securely in browser <code className="text-yellow-300">sessionStorage</code> and auto-revoked upon match conclusion.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Zap className="w-5 h-5 text-green-400 mt-0.5" />
              <div>
                <h4 className="font-bold text-white text-sm">Zero Wallet Popups</h4>
                <p className="text-xs text-white/70">
                  Play rapid 15-second turns without manual Freighter or Albedo confirmations.
                </p>
              </div>
            </div>
          </div>

          {sessionKey ? (
            <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-3 text-xs text-emerald-300 flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Active key: {sessionKey.publicKey.slice(0, 10)}... (Delegated)</span>
            </div>
          ) : (
            <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-3 text-xs text-yellow-200">
              <strong>Security Guarantee:</strong> This session key cannot initiate withdrawals or transfer assets outside the game escrow.
            </div>
          )}
        </div>

        <div className="flex gap-3">
          <Button
            onClick={onCancel}
            variant="outline"
            className="flex-1 border-white/20 text-white hover:bg-white/10"
            disabled={authorizing}
          >
            Cancel
          </Button>
          <Button
            onClick={handleAuthorize}
            disabled={authorizing || authorized}
            data-testid="authorize-session-key-btn"
            className="flex-1 bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-500 hover:to-amber-600 text-black font-extrabold"
          >
            {authorizing ? 'Delegating Key...' : authorized ? 'Authorized ✓' : 'Authorize Session Key'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
