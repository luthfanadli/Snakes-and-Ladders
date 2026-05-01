import { useMemo } from 'react';
import './App.css';
import { SNAKES_LADDERS, buildLookup, buildBoard, isSnake } from './gameLogic';

function App() {
  const board = useMemo(() => buildBoard(), []);
  const lookup = useMemo(() => buildLookup(SNAKES_LADDERS), []);

  return (
    <div className="app">
      <h1 className="app__title">Snakes & Ladders</h1>
      <div className="board" id="game-board">
        {board.map((row) =>
          row.map((squareIndex) => {
            const dest = lookup[squareIndex];
            const hasDest = dest !== undefined;
            const snake = hasDest && isSnake(squareIndex, dest);

            return (
              <div key={squareIndex} id={`cell-${squareIndex}`} className="cell">
                <span className="cell__index">{squareIndex}</span>
                {hasDest && (
                  <span className={`cell__destination ${snake ? 'cell__destination--snake' : 'cell__destination--ladder'}`}>
                    {dest}
                  </span>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default App;
