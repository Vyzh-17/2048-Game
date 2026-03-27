import { useState, useCallback } from 'react';
import { 
  createEmptyGrid, 
  addRandomTile, 
  moveLeft, 
  moveRight,
  transpose,
  checkGameOver 
} from '../utils/gameHelpers';

export const useGameLogic = () => {
  const [grid, setGrid] = useState(() => {
    let newGrid = createEmptyGrid();
    newGrid = addRandomTile(newGrid);
    newGrid = addRandomTile(newGrid);
    return newGrid;
  });
  
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(() => {
    const saved = localStorage.getItem('2048_best');
    return saved ? parseInt(saved) : 0;
  });
  const [gameOver, setGameOver] = useState(false);
  const [animate, setAnimate] = useState({ newTile: null, mergeCells: [] });

  const updateScore = useCallback((newScore) => {
    setScore(prev => {
      const updated = prev + newScore;
      if (updated > bestScore) {
        setBestScore(updated);
        localStorage.setItem('2048_best', updated);
      }
      return updated;
    });
  }, [bestScore]);

  const moveGrid = useCallback((moveDirection) => {
    if (gameOver) return false;

    let newGrid = grid.map(row => [...row]);
    let totalScoreGain = 0;
    const mergeCells = [];
    let changed = false;

    if (moveDirection === 'left' || moveDirection === 'right') {
      for (let i = 0; i < 4; i++) {
        const moveFn = moveDirection === 'left' ? moveLeft : moveRight;
        const { newRow, scoreGain, mergePositions } = moveFn(grid[i]);
        
        if (JSON.stringify(newRow) !== JSON.stringify(grid[i])) {
          changed = true;
          totalScoreGain += scoreGain;
          newGrid[i] = newRow;
          
          mergePositions.forEach(pos => {
            if (newRow[pos] !== 0) {
              mergeCells.push({ i, j: pos });
            }
          });
        }
      }
    } else {
      const transposed = transpose(grid);
      const newTransposed = transposed.map(row => [...row]);
      
      for (let i = 0; i < 4; i++) {
        const moveFn = moveDirection === 'up' ? moveLeft : moveRight;
        const { newRow, scoreGain, mergePositions } = moveFn(transposed[i]);
        
        if (JSON.stringify(newRow) !== JSON.stringify(transposed[i])) {
          changed = true;
          totalScoreGain += scoreGain;
          newTransposed[i] = newRow;
          
          mergePositions.forEach(pos => {
            mergeCells.push({ i: pos, j: i });
          });
        }
      }
      
      newGrid = transpose(newTransposed);
    }

    if (changed) {
      updateScore(totalScoreGain);
      let updatedGrid = addRandomTile(newGrid);
      setGrid(updatedGrid);
      
      setAnimate({ newTile: findNewTile(newGrid, grid), mergeCells });
      setTimeout(() => setAnimate({ newTile: null, mergeCells: [] }), 180);
      
      if (checkGameOver(updatedGrid)) {
        setGameOver(true);
      }
      
      return true;
    }
    
    return false;
  }, [grid, gameOver, updateScore]);

  const findNewTile = (newGrid, oldGrid) => {
    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 4; j++) {
        if (newGrid[i][j] !== 0 && oldGrid[i][j] === 0) {
          return { i, j };
        }
      }
    }
    return null;
  };

  const resetGame = useCallback(() => {
    let newGrid = createEmptyGrid();
    newGrid = addRandomTile(newGrid);
    newGrid = addRandomTile(newGrid);
    setGrid(newGrid);
    setScore(0);
    setGameOver(false);
    setAnimate({ newTile: null, mergeCells: [] });
  }, []);

  return {
    grid,
    score,
    bestScore,
    gameOver,
    animate,
    moveGrid,
    resetGame
  };
};