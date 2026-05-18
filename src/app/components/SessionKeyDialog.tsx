import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Button } from './ui/button';
import { Shield, Clock, Lock, CheckCircle } from 'lucide-react';

interface SessionKeyDialogProps {
  open: boolean;
  onAuthorize: () => void;
  onCancel: () => void;
}

export function SessionKeyDialog({ open, onAuthorize, onCancel }: SessionKeyDialogProps) {
  const [authorizing, setAuthorizing] = useState(false);

  const handleAuthorize = async () => {
    setAuthorizing(true);
    // Simulate authorization process
    setTimeout(() => {
      setAuthorizing(false);
      onAuthorize();
    }, 2000);
  };

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onCancel()}>
      <DialogContent className="bg-gray-900 text-white border-white/20">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <Shield className="w-6 h-6 text-yellow-400" />
            Authorize Session Key
          </DialogTitle>
          <DialogDescription className="text-white/70">
            Sign once to play without interruptions
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="bg-white/5 rounded-lg p-4 space-y-3">
            <div className="flex items-start gap-3">
              <Lock className="w-5 h-5 text-blue-400 mt-1" />
              <div>
                <h4 className="font-bold text-white mb-1">Secure & Scoped</h4>
                <p className="text-sm text-white/70">
                  This session key is restricted to this game only and cannot access your full wallet.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-yellow-400 mt-1" />
              <div>
                <h4 className="font-bold text-white mb-1">60 Minute Expiration</h4>
                <p className="text-sm text-white/70">
                  The key automatically expires after 60 minutes for your security.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-400 mt-1" />
              <div>
                <h4 className="font-bold text-white mb-1">Frictionless Gameplay</h4>
                <p className="text-sm text-white/70">
                  Roll dice and move tokens without constant wallet pop-ups.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-3">
            <p className="text-sm text-yellow-200">
              <strong>What you're authorizing:</strong> Automatic signing of game moves (dice rolls, token movements) for this match only.
            </p>
          </div>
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
            disabled={authorizing}
            className="flex-1 bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-black font-bold"
          >
            {authorizing ? 'Authorizing...' : 'Authorize Session Key'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
