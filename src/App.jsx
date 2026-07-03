import { useState } from "react";
import "./App.css";

export default function App() {
  const [runs, setRuns] = useState(0);
  const [balls, setBalls] = useState(0);

  const scores = [0, 1, 2, 3, 4, 6];

  function hitBall() {
    if (balls >= 6) return;

    const randomRun = scores[Math.floor(Math.random() * scores.length)];

    setRuns(runs + randomRun);
    setBalls(balls + 1);
  }

  function resetGame() {
    setRuns(0);
    setBalls(0);
  }

  return (
    <div className="container">
      <div className="scoreboard">
        <h1>Cricket Score Board</h1>

        <h2>Balls : {balls}</h2>
        <h2>Runs : {runs}</h2>
      </div>

      <p className="text">
        You get total of 6 balls (1 over). The button gets disabled after that.
      </p>

      <button onClick={hitBall} disabled={balls === 6}>
        Click to hit the ball
      </button>

      <button onClick={resetGame}>
        Reset Game
      </button>
    </div>
  );
}