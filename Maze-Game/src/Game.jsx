import { useState, useEffect } from "react";
import "./Game.css";

// 25x25 Halloween maze (1 = wall/purple, 0 = path/yellow, 'S' = start)
const initialMaze = [
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
  [1,'S',0,0,1,0,1,0,1,0,0,1,0,0,1,0,0,0,1,0,1,0,1,0,1],
  [1,0,1,0,1,0,1,0,1,1,0,1,1,0,1,0,1,0,1,0,1,0,1,0,1],
  [1,0,1,0,0,0,0,0,1,0,0,0,0,0,1,0,1,0,0,0,1,0,0,0,1],
  [1,0,1,1,1,1,1,0,1,0,1,1,1,1,1,0,1,1,1,0,1,0,1,0,1],
  [1,0,0,0,0,0,1,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0,1,0,1],
  [1,0,1,1,1,0,1,1,1,0,1,0,1,1,1,0,1,0,1,1,1,0,1,0,1],
  [1,0,1,0,0,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0,1,0,1],
  [1,0,1,0,1,1,1,0,1,1,1,0,1,0,1,0,0,0,0,0,1,0,1,0,1],
  [1,0,0,0,0,0,1,0,0,0,0,0,1,0,1,1,1,1,1,0,0,0,1,0,1],
  [1,1,1,1,1,0,1,1,1,0,1,0,1,0,0,0,0,0,1,0,1,0,1,0,1],
  [1,0,0,0,1,0,0,0,1,0,1,0,1,1,1,0,1,0,1,0,1,0,0,0,1],
  [1,0,1,0,1,1,1,0,1,0,0,0,0,0,1,0,1,0,0,0,1,0,1,0,1],
  [1,0,0,0,0,0,1,0,1,1,1,0,1,0,1,0,1,1,1,0,1,0,0,0,1],
  [1,0,1,1,1,0,1,0,0,0,1,0,1,0,1,0,0,0,1,0,1,0,1,0,1],
  [1,0,0,0,1,0,1,1,1,0,1,0,1,0,1,0,1,0,1,0,0,0,1,0,1],
  [1,0,1,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0,1,0,1,0,0,0,1],
  [1,0,1,1,1,1,1,0,1,1,1,1,1,0,1,1,1,0,1,0,1,0,1,0,1],
  [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,1,0,0,0,0,0,1],
  [1,0,1,1,1,1,1,1,1,0,1,0,1,0,1,1,1,0,1,0,0,0,0,0,1],
  [1,0,0,0,0,0,0,0,1,0,1,0,1,0,1,0,0,0,1,0,0,0,0,0,1],
  [1,0,1,1,1,1,1,0,1,0,1,0,1,0,1,1,1,0,1,0,0,0,0,0,1],
  [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1],
  [1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
];

// pick 9 random path cells for candies
const pathCells = [];
initialMaze.forEach((row, rIdx) =>
  row.forEach((cell, cIdx) => { if (cell === 0) pathCells.push({ row: rIdx, col: cIdx }); })
);

function pickCandies(pathCells, count = 9) {
  const shuffled = [...pathCells].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

export default function Game() {
  const startRow = 1;
  const startCol = 1;

  const [playerPos, setPlayerPos] = useState({ row: startRow, col: startCol });
  const [candies, setCandies] = useState(pickCandies(pathCells, 9));
  const [allCollected, setAllCollected] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [coins, setCoins] = useState([]);

  const move = (dRow, dCol) => {
    const newRow = playerPos.row + dRow;
    const newCol = playerPos.col + dCol;
    if (initialMaze[newRow][newCol] !== 1) {
      setPlayerPos({ row: newRow, col: newCol });

      const remainingCandies = candies.filter(
        (c) => c.row !== newRow || c.col !== newCol
      );

      if (remainingCandies.length !== candies.length)
        setCoins((prev) => [...prev, { id: Date.now() }]);

      setCandies(remainingCandies);
      if (remainingCandies.length === 0) setAllCollected(true);
    }
  };

  // Keyboard support
  useEffect(() => {
    const handleKeyDown = (e) => {
      switch (e.key) {
        case "ArrowUp": move(-1, 0); break;
        case "ArrowDown": move(1, 0); break;
        case "ArrowLeft": move(0, -1); break;
        case "ArrowRight": move(0, 1); break;
        default: break;
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [playerPos, candies]);

  useEffect(() => {
    if (coins.length > 0) {
      const timer = setTimeout(() => setCoins([]), 2000);
      return () => clearTimeout(timer);
    }
  }, [coins]);

  if (showMessage) {
    return (
      <div className="game-over">
        <div className="hidden-message">
          <h1>🎃 Surprise! 🎃</h1>
          <h2>You're gonna be grandparents! 👶💛</h2>
          <p>Happy Halloween announcement! 🎃🍬</p>
          <div className="halloween-animation">
            <span className="ghost">👻</span>
            <span className="bat">🦇</span>
            <span className="cat">🐈‍⬛</span>
            <span className="candy">🍬</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="game">
      <h2>
        {allCollected
          ? "🎃 Click the pumpkin to reveal the hidden message!"
          : "Collect all 9 candies!"}
      </h2>

      <div className="grid">
        {initialMaze.map((row, rIdx) => (
          <div className="row" key={rIdx}>
            {row.map((cell, cIdx) => {
              let content = null;

              if (playerPos.row === rIdx && playerPos.col === cIdx)
                content = <span className="pumpkin">🎃</span>;
              else if (candies.some((c) => c.row === rIdx && c.col === cIdx))
                content = "🍬";
              else if (cell === "S") content = <span className="start">Start</span>;

              return (
                <div
                  key={cIdx}
                  className={cell === 1 ? "wall cell" : "path cell"}
                  onClick={() => {
                    if (
                      allCollected &&
                      playerPos.row === rIdx &&
                      playerPos.col === cIdx
                    )
                      setShowMessage(true);
                  }}
                >
                  {content}
                </div>
              );
            })}
          </div>
        ))}
      </div>

      <div className="controls">
        <button onClick={() => move(-1, 0)}>⬆️</button>
        <button onClick={() => move(1, 0)}>⬇️</button>
        <button onClick={() => move(0, -1)}>⬅️</button>
        <button onClick={() => move(0, 1)}>➡️</button>
      </div>

      <div className="coin-rain">
        {coins.map((coin) => (
          <div key={coin.id} className="coin">🍬</div>
        ))}
      </div>
    </div>
  );
}
