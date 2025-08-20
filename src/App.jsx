import { useState } from 'react';

function Square({ value, onSquareClick }) {
  return (
    <button className='square' onClick={onSquareClick}>
      {value}
    </button>
  );
}

function Board({ xItsNext, squares, onPlay }) {
  function handleClick(i) {
    if (squares[i] || calculateWinner(squares)) return;
    const nextSquares = squares.slice();

    xItsNext ? (nextSquares[i] = 'X') : (nextSquares[i] = 'O');

    onPlay(nextSquares);
  }

  const winner = calculateWinner(squares);
  let status = '';
  if (winner) {
    status = 'Winner : ' + winner;
  } else {
    status = 'Next player ' + (xItsNext ? 'X' : 'O');
  }

  return (
    <>
      <div className='status'>{status}</div>
      <div className='board'>
        {squares.map((value, index) => (
          <Square
            key={index}
            value={value}
            onSquareClick={() => handleClick(index)}
          />
        ))}
      </div>
    </>
  );
}

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];

    if (squares[a] == squares[b] && squares[a] == squares[c]) {
      return squares[a];
    }
  }
  return false;
}

export default function Game() {
  const [xItsNext, setXItsNext] = useState(true);
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [curretMove, setCurrentMove] = useState(0);

  const curretSquares = history[curretMove];

  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
    setXItsNext(nextMove % 2 == 0);
  }

  function handlePlay(nextSquares) {
    const nextHistory = [...history.slice(0, curretMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
    setXItsNext(!xItsNext);
  }

  const moves = history.map((squares, move) => {
    let description = '';
    if (move > 0) {
      description = 'Go to move #' + move;
    } else {
      description = 'Go to game start';
    }
    return (
      <li key={move}>
        <button onClick={() => jumpTo(move)}>{description}</button>
      </li>
    );
  });

  return (
    <div className='game'>
      <h2 className='header'>TIC TAC TO</h2>
      <div className='game-board'>
        <Board
          xItsNext={xItsNext}
          squares={curretSquares}
          onPlay={handlePlay}
        />
      </div>
      <div className='game-info'>
        <ol>{moves}</ol>
      </div>
    </div>
  );
}
