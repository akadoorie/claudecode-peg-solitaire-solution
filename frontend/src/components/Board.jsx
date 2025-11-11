import React, { useState, useEffect } from 'react';
import './Board.css';

const Board = ({ board, lastMove, showArrowOnly = false }) => {
  const [showHighlights, setShowHighlights] = useState(false);

  // When lastMove changes and we're not in arrow-only mode, show highlights then hide after 0.5 seconds
  useEffect(() => {
    if (lastMove && !showArrowOnly) {
      // Show highlights immediately (board already updated)
      setShowHighlights(true);

      // After 0.5 seconds, hide highlights
      const highlightTimer = setTimeout(() => {
        setShowHighlights(false);
      }, 500);

      return () => {
        clearTimeout(highlightTimer);
      };
    } else {
      setShowHighlights(false);
    }
  }, [lastMove, showArrowOnly]);

  const renderCell = (cell, rowIndex, colIndex) => {
    let className = 'cell';

    if (cell === 2) {
      className += ' out-of-bounds';
    } else if (cell === 1) {
      className += ' peg';
    } else if (cell === 0) {
      className += ' empty';
    }

    // Highlight cells involved in the last move (only if showHighlights is true)
    if (lastMove && showHighlights) {
      const isFrom = lastMove.from && lastMove.from[0] === rowIndex && lastMove.from[1] === colIndex;
      const isOver = lastMove.over && lastMove.over[0] === rowIndex && lastMove.over[1] === colIndex;
      const isTo = lastMove.to && lastMove.to[0] === rowIndex && lastMove.to[1] === colIndex;

      if (isFrom) className += ' move-from';
      if (isOver) className += ' move-over';
      if (isTo) className += ' move-to';
    }

    return (
      <div key={`${rowIndex}-${colIndex}`} className={className}>
        {cell === 1 && <div className="peg-piece"></div>}
      </div>
    );
  };

  const renderArrow = () => {
    // Show arrow when in showArrowOnly mode (preview mode)
    if (!showArrowOnly || !lastMove) return null;

    // Get actual cell size from CSS (responsive)
    let cellSize = 60;
    let gap = 8;

    // Check screen width for responsive sizing
    if (window.innerWidth <= 480) {
      cellSize = 35;
      gap = 4;
    } else if (window.innerWidth <= 768) {
      cellSize = 45;
      gap = 5;
    }

    const fromRow = lastMove.from[0];
    const fromCol = lastMove.from[1];
    const toRow = lastMove.to[0];
    const toCol = lastMove.to[1];

    // Calculate positions (center of cells)
    const fromX = fromCol * (cellSize + gap) + cellSize / 2;
    const fromY = fromRow * (cellSize + gap) + cellSize / 2;
    const toX = toCol * (cellSize + gap) + cellSize / 2;
    const toY = toRow * (cellSize + gap) + cellSize / 2;

    // Calculate angle for the arrow
    const angle = Math.atan2(toY - fromY, toX - fromX) * (180 / Math.PI);

    // Calculate distance
    const distance = Math.sqrt(Math.pow(toX - fromX, 2) + Math.pow(toY - fromY, 2));

    return (
      <div
        className="arrow-container"
        style={{
          position: 'absolute',
          left: `${fromX}px`,
          top: `${fromY}px`,
          width: `${distance}px`,
          transform: `rotate(${angle}deg)`,
          transformOrigin: '0 0',
        }}
      >
        <div className="arrow-line"></div>
        <div className="arrow-head"></div>
      </div>
    );
  };

  return (
    <div className="board-container">
      <div className="board" style={{ position: 'relative' }}>
        {board.map((row, rowIndex) => (
          <div key={rowIndex} className="board-row">
            {row.map((cell, colIndex) => renderCell(cell, rowIndex, colIndex))}
          </div>
        ))}
        {renderArrow()}
      </div>
    </div>
  );
};

export default Board;
