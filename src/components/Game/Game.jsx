import React, { useEffect } from 'react';
import Grid from '../Grid/Grid';  // Direct path
import ScoreBoard from '../ScoreBoard/ScoreBoard';  // Direct path
import GameOverModal from '../GameOverModal/GameOverModal';  // Direct path
import { useGameLogic } from '../../hooks/useGameLogic';
import { useSwipe } from '../../hooks/useSwipe';
import styles from './Game.module.css';

const Game = () => {
  const {
    grid,
    score,
    bestScore,
    gameOver,
    animate,
    moveGrid,
    resetGame
  } = useGameLogic();

  useSwipe(
    () => moveGrid('left'),
    () => moveGrid('right'),
    () => moveGrid('up'),
    () => moveGrid('down')
  );

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (gameOver) return;
      
      switch (e.key) {
        case 'ArrowLeft':
          e.preventDefault();
          moveGrid('left');
          break;
        case 'ArrowRight':
          e.preventDefault();
          moveGrid('right');
          break;
        case 'ArrowUp':
          e.preventDefault();
          moveGrid('up');
          break;
        case 'ArrowDown':
          e.preventDefault();
          moveGrid('down');
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [moveGrid, gameOver]);

  return (
    <div className={styles.gameContainer}>
      <div className={styles.gameHeader}>
        <h1>2048</h1>
        <ScoreBoard score={score} bestScore={bestScore} />
      </div>

      <Grid grid={grid} animate={animate} />

      <button onClick={resetGame} className={styles.newGameBtn}>
        ✨ NEW GAME
      </button>
      
      <div className={styles.footerInfo}>
        ← ↑ → ↓ &nbsp;&nbsp;|&nbsp;&nbsp; swipe or arrow keys
      </div>

      {gameOver && (
        <GameOverModal score={score} onReset={resetGame} />
      )}
    </div>
  );
};

export default Game;