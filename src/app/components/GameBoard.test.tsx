import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { GameBoard } from './GameBoard';
import { GameProvider } from '../contexts/GameContext';

describe('GameBoard Component (SG-F01, SG-F05, SG-F06)', () => {
  it('should render the board container and all 4 color yards', () => {
    render(
      <GameProvider>
        <GameBoard />
      </GameProvider>,
    );

    expect(screen.getByTestId('game-board-container')).toBeInTheDocument();
    expect(screen.getByText('Red Yard')).toBeInTheDocument();
    expect(screen.getByText('Green Yard')).toBeInTheDocument();
    expect(screen.getByText('Blue Yard')).toBeInTheDocument();
    expect(screen.getByText('Yellow Yard')).toBeInTheDocument();
  });

  it('should render the center GOAL celebration zone', () => {
    render(
      <GameProvider>
        <GameBoard />
      </GameProvider>,
    );

    expect(screen.getByTestId('center-goal-zone')).toBeInTheDocument();
    expect(screen.getByText('GOAL')).toBeInTheDocument();
  });

  it('should switch board themes when theme buttons are clicked', () => {
    render(
      <GameProvider>
        <GameBoard />
      </GameProvider>,
    );

    expect(screen.getByText('Theme: Classic Tournament')).toBeInTheDocument();

    const cyberpunkBtn = screen.getByRole('button', { name: /cyberpunk/i });
    fireEvent.click(cyberpunkBtn);
    expect(screen.getByText('Theme: Neon Cyberpunk')).toBeInTheDocument();

    const goldBtn = screen.getByRole('button', { name: /gold/i });
    fireEvent.click(goldBtn);
    expect(screen.getByText('Theme: Royal Gold & Velvet')).toBeInTheDocument();
  });

  it('should render tokens with interactive IDs', () => {
    render(
      <GameProvider>
        <GameBoard />
      </GameProvider>,
    );

    expect(screen.getByTestId('token-red-0')).toBeInTheDocument();
    expect(screen.getByTestId('token-red-1')).toBeInTheDocument();
    expect(screen.getByTestId('token-blue-0')).toBeInTheDocument();
  });
});
