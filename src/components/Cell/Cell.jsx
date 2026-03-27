import React from 'react';
import styles from './Cell.module.css';

const Cell = ({ value, isNew, isMerged }) => {
  const getTileColor = (val) => {
    const colors = {
      2: '#eee4da',
      4: '#ede0c8',
      8: '#f2b179',
      16: '#f59563',
      32: '#f67c5f',
      64: '#f65e3b',
      128: '#edcf72',
      256: '#edcc61',
      512: '#edc850',
      1024: '#edc53f',
      2048: '#edc22e',
      4096: '#3c3a32',
      8192: '#2d2b24'
    };
    return colors[val] || '#cdc1b4';
  };

  const getTextColor = (val) => {
    return val >= 8 ? '#f9f6f2' : '#776e65';
  };

  const getFontSize = (val) => {
    if (val >= 1024) return '24px';
    if (val >= 128) return '28px';
    return '32px';
  };

  return (
    <div
      className={`${styles.cell} ${isNew ? styles.pop : ''} ${isMerged ? styles.flash : ''}`}
      style={{
        backgroundColor: getTileColor(value),
        color: getTextColor(value),
        fontSize: getFontSize(value)
      }}
    >
      {value !== 0 ? value : ''}
    </div>
  );
};

export default Cell;