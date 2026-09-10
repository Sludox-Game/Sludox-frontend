import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { PlayerCard } from './PlayerCard';
import { Player } from '../contexts/GameContext';

describe('PlayerCard Component (SG-F04, SG-F05)', () => {
  const mockPlayer: Player = {
    id: 'p-1',
    color: 'red',
    type: 'human',
    publicKey: 'GAA1234567890BCDEF1234567890STELLAR',
    currentStake: 0.2,
    tokens: [
      { id: 0, position: -1, stepCount: 0, state: 'home' },
      { id: 1, position: 5, stepCount: 6, state: 'active' },
      { id: 2, position: 57, stepCount: 57, state: 'finished' },
      { id: 3, position: 57, stepCount: 57, state: 'finished' },
    ],
    lossTickets: 0,
    isConnected: true,
  };

  it('should render player details, color, and stake', () => {
    render(<PlayerCard player={mockPlayer} isActive={false} />);

    expect(screen.getByText('red')).toBeInTheDocument();
    expect(screen.getByText('0.20 XLM')).toBeInTheDocument();
    // Token status counts: Home: 1, Track: 1, Goal: 2
    expect(screen.getAllByText('1')).toHaveLength(2);
    expect(screen.getByText('2')).toBeInTheDocument();
  });

  it('should apply active border styling when isActive is true', () => {
    const { container } = render(<PlayerCard player={mockPlayer} isActive={true} />);
    expect(container.firstChild).toHaveClass('border-red-500');
  });

  it('should display speaking indicator and glow when isSpeaking is true (SG-F04)', () => {
    render(<PlayerCard player={mockPlayer} isActive={false} isSpeaking={true} />);

    expect(screen.getByTestId('speaking-indicator')).toBeInTheDocument();
    const avatar = screen.getByTestId('player-avatar-red');
    expect(avatar).toHaveClass('ring-4 ring-emerald-400');
  });

  it('should render AI BOT badge for AI seats', () => {
    const aiPlayer: Player = {
      ...mockPlayer,
      type: 'ai',
    };
    render(<PlayerCard player={aiPlayer} isActive={false} />);
    expect(screen.getByText('AI BOT')).toBeInTheDocument();
  });
});
