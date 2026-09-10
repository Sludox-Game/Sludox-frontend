// ──────────────────────────────────────────────
// Sludox Audio Controller & Board Themes (SG-F06)
// ──────────────────────────────────────────────

export type BoardTheme = 'classic' | 'cyberpunk' | 'gold' | 'midnight';

export interface ThemeConfig {
  id: BoardTheme;
  name: string;
  boardBg: string;
  trackBg: string;
  trackBorder: string;
  centerBg: string;
  colors: {
    red: string;
    blue: string;
    green: string;
    yellow: string;
  };
}

export const BOARD_THEMES: Record<BoardTheme, ThemeConfig> = {
  classic: {
    id: 'classic',
    name: 'Classic Tournament',
    boardBg: 'bg-white',
    trackBg: 'bg-gray-100',
    trackBorder: 'border-gray-300',
    centerBg: 'bg-gradient-to-br from-yellow-200 via-red-200 to-green-200',
    colors: {
      red: 'bg-red-500',
      blue: 'bg-blue-500',
      green: 'bg-green-500',
      yellow: 'bg-yellow-500',
    },
  },
  cyberpunk: {
    id: 'cyberpunk',
    name: 'Neon Cyberpunk',
    boardBg: 'bg-gray-950',
    trackBg: 'bg-gray-900',
    trackBorder: 'border-cyan-500/40',
    centerBg: 'bg-gradient-to-br from-fuchsia-900 via-cyan-900 to-emerald-900',
    colors: {
      red: 'bg-rose-500 shadow-[0_0_12px_rgba(244,63,94,0.6)]',
      blue: 'bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.6)]',
      green: 'bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.6)]',
      yellow: 'bg-amber-300 shadow-[0_0_12px_rgba(252,211,77,0.6)]',
    },
  },
  gold: {
    id: 'gold',
    name: 'Royal Gold & Velvet',
    boardBg: 'bg-stone-900',
    trackBg: 'bg-stone-800',
    trackBorder: 'border-amber-500/30',
    centerBg: 'bg-gradient-to-br from-amber-700 via-yellow-600 to-amber-900',
    colors: {
      red: 'bg-red-700 border-2 border-amber-300',
      blue: 'bg-sky-700 border-2 border-amber-300',
      green: 'bg-emerald-700 border-2 border-amber-300',
      yellow: 'bg-amber-500 border-2 border-amber-200',
    },
  },
  midnight: {
    id: 'midnight',
    name: 'Cosmic Midnight',
    boardBg: 'bg-slate-950',
    trackBg: 'bg-slate-900',
    trackBorder: 'border-violet-500/30',
    centerBg: 'bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900',
    colors: {
      red: 'bg-crimson-600',
      blue: 'bg-indigo-500',
      green: 'bg-teal-500',
      yellow: 'bg-yellow-400',
    },
  },
};

class SoundController {
  private ctx: AudioContext | null = null;
  private soundEnabled = true;

  constructor() {
    // Lazy AudioContext initialization
  }

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  setSoundEnabled(enabled: boolean) {
    this.soundEnabled = enabled;
  }

  isSoundEnabled(): boolean {
    return this.soundEnabled;
  }

  /**
   * Play realistic dice rolling rattle sound.
   */
  playDiceRoll() {
    if (!this.soundEnabled) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const count = 4;
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        try {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(180 + Math.random() * 120, ctx.currentTime);
          gain.gain.setValueAtTime(0.2, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.08);

          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.08);
        } catch {
          // ignore
        }
      }, i * 90);
    }
  }

  /**
   * Play token movement click/tap.
   */
  playTokenMove() {
    if (!this.soundEnabled) return;
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.06);

      gain.gain.setValueAtTime(0.25, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.06);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.06);
    } catch {
      // ignore
    }
  }

  /**
   * Play piece capture sound effect.
   */
  playCapture() {
    if (!this.soundEnabled) return;
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(600, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.25);

      gain.gain.setValueAtTime(0.35, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
    } catch {
      // ignore
    }
  }

  /**
   * Play victory celebration fanfare.
   */
  playVictory() {
    if (!this.soundEnabled) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
    notes.forEach((freq, idx) => {
      setTimeout(() => {
        try {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, ctx.currentTime);
          gain.gain.setValueAtTime(0.3, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.35);

          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.35);
        } catch {
          // ignore
        }
      }, idx * 120);
    });
  }
}

export const soundController = new SoundController();
