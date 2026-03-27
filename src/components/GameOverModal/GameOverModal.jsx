import React from 'react';
import styles from './GameOverModal.module.css';

const GameOverModal = ({ score, onReset }) => {
  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <h2>Game Over!</h2>
        <p>Final Score: {score}</p>
        <button onClick={onReset} className={styles.playAgainBtn}>
          Play Again
        </button>
      </div>
    </div>
  );
};

export default GameOverModal;