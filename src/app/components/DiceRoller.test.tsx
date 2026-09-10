import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { DiceRoller } from './DiceRoller';
import { GameProvider } from '../contexts/GameContext';

describe('DiceRoller Component (SG-F01, SG-F05, SG-F06)', () => {
  it('should render placeholder dice and Roll Dice button initially', () => {
    const onRoll = vi.fn();
    render(
      <GameProvider>
        <DiceRoller value={null} isRolling={false} onRoll={onRoll} disabled={false} />
      </GameProvider>,
    );

    expect(screen.getByTestId('dice-placeholder')).toBeInTheDocument();
    expect(screen.getByTestId('roll-dice-btn')).toBeInTheDocument();
  });

  it('should trigger onRoll callback when roll button is clicked', () => {
    const onRoll = vi.fn();
    render(
      <GameProvider>
        <DiceRoller value={null} isRolling={false} onRoll={onRoll} disabled={false} />
      </GameProvider>,
    );

    fireEvent.click(screen.getByTestId('roll-dice-btn'));
    expect(onRoll).toHaveBeenCalledTimes(1);
  });

  it('should render dice dots when value is rolled', () => {
    const onRoll = vi.fn();
    render(
      <GameProvider>
        <DiceRoller value={5} isRolling={false} onRoll={onRoll} disabled={true} />
      </GameProvider>,
    );

    expect(screen.getByTestId('dice-value-5')).toBeInTheDocument();
    expect(screen.getByText('Rolled a 5!')).toBeInTheDocument();
    expect(screen.queryByTestId('roll-dice-btn')).not.toBeInTheDocument();
  });

  it('should toggle sound effects on sound button click', () => {
    const onRoll = vi.fn();
    render(
      <GameProvider>
        <DiceRoller value={null} isRolling={false} onRoll={onRoll} disabled={false} />
      </GameProvider>,
    );

    const soundBtn = screen.getByTestId('sound-toggle-btn');
    expect(screen.getByText('Audio On')).toBeInTheDocument();

    fireEvent.click(soundBtn);
    expect(screen.getByText('Muted')).toBeInTheDocument();
  });
});
