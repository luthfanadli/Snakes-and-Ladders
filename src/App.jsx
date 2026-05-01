import { useState, useMemo, useCallback } from 'react';
import './App.css';
import {
  SNAKES_LADDERS,
  buildLookup,
  buildBoard,
  isSnake,
  getPositionDisplayText,
} from './gameLogic';

function App() {
  const board = useMemo(() => buildBoard(), []);
  const lookup = useMemo(() => buildLookup(SNAKES_LADDERS), []);

  const [position, setPosition] = useState(0); // 0 = not on board yet
  const [inputValue, setInputValue] = useState('');
  const [message, setMessage] = useState('Enter a number (1–6) and click Move to start!');
  const [messageType, setMessageType] = useState(''); // '', 'snake', 'ladder'
  const [hasWon, setHasWon] = useState(false);

  const handleMove = useCallback(() => {
    const steps = parseInt(inputValue, 10);
    if (isNaN(steps) || steps < 1 || steps > 6) {
      setMessage('Please enter a number between 1 and 6.');
      setMessageType('');
      return;
    }

    const newPos = position + steps;

    if (newPos > 100) {
      setMessage(`You need exactly ${100 - position} or fewer to land on 100. Rolled ${steps}, no move.`);
      setMessageType('');
      setInputValue('');
      return;
    }

    if (newPos === 100) {
      setPosition(100);
      setMessage('You reached square 100! You win!');
      setMessageType('');
      setHasWon(true);
      setInputValue('');
      return;
    }

    // Check for snake or ladder
    if (lookup[newPos] !== undefined) {
      const dest = lookup[newPos];
      const snake = isSnake(newPos, dest);
      setPosition(dest);
      if (snake) {
        setMessage(`Snake! Moved to ${newPos}, slid down to ${dest}.`);
        setMessageType('snake');
      } else {
        setMessage(`Ladder! Moved to ${newPos}, climbed up to ${dest}!`);
        setMessageType('ladder');
      }
      if (dest === 100) {
        setHasWon(true);
        setMessage('You reached square 100 via a ladder! You win!');
        setMessageType('');
      }
    } else {
      setPosition(newPos);
      setMessage(`Moved ${steps} step${steps > 1 ? 's' : ''} to square ${newPos}.`);
      setMessageType('');
    }

    setInputValue('');
  }, [inputValue, position, lookup]);

  const handleReset = useCallback(() => {
    setPosition(0);
    setInputValue('');
    setMessage('Game reset. Enter a number (1–6) and click Move!');
    setMessageType('');
    setHasWon(false);
  }, []);

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Enter' && !hasWon) {
        handleMove();
      }
    },
    [handleMove, hasWon]
  );

  return (
    <div className="app">
      <h1 className="app__title">Snakes & Ladders</h1>

      {/* Board */}
      <div className="board" id="game-board">
        {board.map((row) =>
          row.map((squareIndex) => {
            const isActive = squareIndex === position;
            const dest = lookup[squareIndex];
            const hasDest = dest !== undefined;
            const snake = hasDest && isSnake(squareIndex, dest);

            return (
              <div
                key={squareIndex}
                id={`cell-${squareIndex}`}
                className={`cell ${isActive ? 'cell--active' : ''}`}
              >
                <span className="cell__index">{squareIndex}</span>
                {isActive && <span className="pawn">♟</span>}
                {hasDest && !isActive && (
                  <span
                    className={`cell__destination ${snake ? 'cell__destination--snake' : 'cell__destination--ladder'
                      }`}
                  >
                    {dest}
                  </span>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Controls */}
      <div className="controls">
        <input
          id="move-input"
          className="controls__input"
          type="number"
          min="1"
          max="6"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={hasWon}
          placeholder="-"
        />
        <button
          id="move-btn"
          className="controls__btn"
          onClick={handleMove}
          disabled={hasWon}
        >
          Move
        </button>
        <button
          id="reset-btn"
          className="controls__btn"
          onClick={handleReset}
        >
          Reset
        </button>
      </div>

      {/* Position display */}
      <div
        id="position-display"
        className={`status ${hasWon ? 'status--win' : ''}`}
      >
        Position: {getPositionDisplayText(position)}
      </div>

      {/* Message */}
      <div
        id="game-message"
        className={`message ${messageType === 'snake'
          ? 'message--snake'
          : messageType === 'ladder'
            ? 'message--ladder'
            : ''
          }`}
      >
        {message}
      </div>
    </div>
  );
}

export default App;
