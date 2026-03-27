export const createEmptyGrid = () => {
  return Array(4).fill().map(() => Array(4).fill(0));
};

export const addRandomTile = (grid) => {
  const emptyCells = [];
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 4; j++) {
      if (grid[i][j] === 0) {
        emptyCells.push({ i, j });
      }
    }
  }
  
  if (emptyCells.length === 0) return grid;
  
  const randomIndex = Math.floor(Math.random() * emptyCells.length);
  const { i, j } = emptyCells[randomIndex];
  const newValue = Math.random() < 0.9 ? 2 : 4;
  
  const newGrid = grid.map(row => [...row]);
  newGrid[i][j] = newValue;
  
  return newGrid;
};

export const moveLeft = (row) => {
  let filtered = row.filter(num => num !== 0);
  let scoreGain = 0;
  const mergePositions = [];
  
  for (let i = 0; i < filtered.length - 1; i++) {
    if (filtered[i] === filtered[i + 1]) {
      filtered[i] = filtered[i] * 2;
      scoreGain += filtered[i];
      filtered[i + 1] = 0;
      mergePositions.push(i);
    }
  }
  
  filtered = filtered.filter(num => num !== 0);
  while (filtered.length < 4) filtered.push(0);
  
  return { newRow: filtered, scoreGain, mergePositions };
};

export const moveRight = (row) => {
  const reversed = [...row].reverse();
  const { newRow, scoreGain, mergePositions } = moveLeft(reversed);
  return { 
    newRow: newRow.reverse(), 
    scoreGain, 
    mergePositions: mergePositions.map(pos => 3 - pos) 
  };
};

export const transpose = (matrix) => {
  return matrix[0].map((_, colIndex) => matrix.map(row => row[colIndex]));
};

export const checkGameOver = (grid) => {
  // Check for empty cells
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 4; j++) {
      if (grid[i][j] === 0) return false;
    }
  }
  
  // Check for possible horizontal merges
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 3; j++) {
      if (grid[i][j] === grid[i][j + 1]) return false;
    }
  }
  
  // Check for possible vertical merges
  for (let j = 0; j < 4; j++) {
    for (let i = 0; i < 3; i++) {
      if (grid[i][j] === grid[i + 1][j]) return false;
    }
  }
  
  return true;
};