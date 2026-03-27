import React from 'react';
import Cell from '../Cell/Cell';  // Direct path
import styles from './Grid.module.css';

const Grid = ({ grid, animate }) => {
  const isNewTile = (i, j) => {
    return animate.newTile && animate.newTile.i === i && animate.newTile.j === j;
  };

  const isMergedTile = (i, j) => {
    return animate.mergeCells.some(cell => cell.i === i && cell.j === j);
  };

  return (
    <div id="grid-container" className={styles.grid}>
      {grid.map((row, i) =>
        row.map((value, j) => (
          <Cell
            key={`${i}-${j}`}
            value={value}
            isNew={isNewTile(i, j)}
            isMerged={isMergedTile(i, j)}
          />
        ))
      )}
    </div>
  );
};

export default Grid;