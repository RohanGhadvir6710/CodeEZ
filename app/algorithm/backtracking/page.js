"use client"
import React, { useState, useEffect, useRef } from "react";

const N = 4; // default board size

// Checks if placing a queen on (row, col) is safe
function isSafe(board, row, col) {
  for (let i = 0; i < row; i++) {
    if (board[i] === col) return false;
  }
  for (let i = row - 1, j = col - 1; i >= 0 && j >= 0; i--, j--) {
    if (board[i] === j) return false;
  }
  for (let i = row - 1, j = col + 1; i >= 0 && j < board.length; i--, j++) {
    if (board[i] === j) return false;
  }
  return true;
}

// Backtracking generator for N-Queens
function* solveNQueens(n) {
  const board = new Array(n).fill(-1);

  function* backtrack(row) {
    if (row === n) {
      yield { type: "solution", board: [...board] };
      return;
    }

    for (let col = 0; col < n; col++) {
      yield { type: "try", row, col };
      if (isSafe(board, row, col)) {
        board[row] = col;
        yield { type: "place", row, col, board: [...board] };
        yield* backtrack(row + 1);
        board[row] = -1;
        yield { type: "remove", row, col, board: [...board] };
      }
    }
  }
  yield* backtrack(0);
  yield { type: "done" };
}

export default function BacktrackingVisualizer() {
  const [boardSize, setBoardSize] = useState(N);
  const [isRunning, setIsRunning] = useState(false);
  const [stepInfo, setStepInfo] = useState("");
  const [stepIndex, setStepIndex] = useState(0);
  const [boardState, setBoardState] = useState(new Array(N).fill(-1));
  const [highlightPos, setHighlightPos] = useState(null); // {row,col}

  const speedMap = { "0.5x": 1200, "0.75x": 900, "1x": 600, "1.25x": 400, "1.5x": 250 };
  const [speedLabel, setSpeedLabel] = useState("1x");
  const [speed, setSpeed] = useState(speedMap[speedLabel]);

  const genRef = useRef(null);

  useEffect(() => {
    if (!isRunning) return;

    const timer = setTimeout(() => {
      const { value, done } = genRef.current.next();
      if (done) {
        setIsRunning(false);
        setStepInfo("All solutions explored.");
        setHighlightPos(null);
        return;
      }
      handleStep(value);
      setStepIndex(idx => idx + 1);
    }, speed);

    return () => clearTimeout(timer);
  }, [isRunning, stepIndex, speed]);

  const handleStep = ({ type, row, col, board }) => {
    switch (type) {
      case "try":
        setStepInfo(`Trying to place queen at row ${row + 1}, column ${col + 1}.`);
        setHighlightPos({ row, col });
        break;
      case "place":
        setStepInfo(`Placed queen at row ${row + 1}, column ${col + 1}. Moving to next row.`);
        setBoardState(board);
        setHighlightPos({ row, col });
        break;
      case "remove":
        setStepInfo(`Backtracking: removed queen from row ${row + 1}, column ${col + 1}.`);
        setBoardState(board);
        setHighlightPos(null);
        break;
      case "solution":
        setStepInfo("A full solution found!");
        setBoardState(board);
        setHighlightPos(null);
        break;
      case "done":
        setStepInfo("Backtracking complete. All solutions found.");
        setHighlightPos(null);
        break;
      default:
        break;
    }
  };

  function startVisualization() {
    genRef.current = solveNQueens(boardSize);
    setBoardState(new Array(boardSize).fill(-1));
    setStepIndex(0);
    setIsRunning(true);
    setStepInfo("Starting N-Queens Backtracking...");
    setHighlightPos(null);
  }

  function changeSpeed(label) {
    setSpeedLabel(label);
    setSpeed(speedMap[label]);
  }

  function handleBoardSizeChange(e) {
    const val = Number(e.target.value);
    if (val >= 4 && val <= 10) setBoardSize(val);
  }

  return (
    <div className="flex min-h-screen bg-gray-900 p-8 gap-8">
      {/* Left Information Panel */}
      <div className="w-1/3 prose prose-invert text-teal-300 max-w-lg overflow-y-auto">
        <h1 className="text-3xl font-extrabold mb-6">Backtracking: N-Queens Problem</h1>
        <p>
          The N-Queens problem is a classic example of backtracking where N queens must be placed on an N×N chessboard so that no two queens attack each other.
        </p>
        <h2 className="text-xl font-bold text-lime-400 mt-6 mb-3">How Backtracking Works</h2>
        <ul className="list-disc list-inside space-y-2">
          <li>Try placing a queen in the first row and recursively proceed row by row.</li>
          <li>If placing a queen is safe in a cell, move to next row; otherwise, backtrack to try other columns.</li>
          <li>Repeat until all queens are placed or all possibilities exhausted.</li>
        </ul>
        <p>This generates all possible configurations systematically and efficiently.</p>
      </div>

      {/* Right Interactive Panel */}
      <div className="flex flex-col w-2/3 items-center">
        <div className="mb-4 max-w-lg w-full flex items-center gap-4">
          <label htmlFor="boardSize" className="text-teal-300 font-semibold">
            Board Size (4-10):
          </label>
          <input
            id="boardSize"
            type="number"
            min="4"
            max="10"
            value={boardSize}
            onChange={handleBoardSizeChange}
            disabled={isRunning}
            className="w-20 p-2 rounded text-white"
          />
        </div>
        <button
          onClick={startVisualization}
          disabled={isRunning}
          className="bg-teal-600 py-2 px-6 rounded hover:bg-teal-700 disabled:opacity-50 font-semibold mb-6"
        >
          Start Visualization
        </button>
        <div className="flex gap-3 mb-6 max-w-lg w-full justify-center">
          {Object.keys(speedMap).map((label) => (
            <button
              key={label}
              onClick={() => changeSpeed(label)}
              disabled={isRunning}
              className={`px-3 py-1 rounded font-semibold border border-teal-500
                ${speedLabel === label ? "bg-teal-600 text-white" : "bg-teal-900 text-teal-200"}
                ${isRunning ? "opacity-50" : "hover:bg-teal-700"}`}
            >
              {label}
            </button>
          ))}
        </div>
        {/* Chessboard */}
        <div
          className="grid border-4 border-gray-700 rounded-md shadow-lg"
          style={{
            gridTemplateColumns: `repeat(${boardSize}, 40px)`,
            gridTemplateRows: `repeat(${boardSize}, 40px)`,
          }}
        >
          {Array(boardSize * boardSize)
            .fill(0)
            .map((_, idx) => {
              const row = Math.floor(idx / boardSize);
              const col = idx % boardSize;
              const isQueen = boardState[row] === col;
              const isHighlight =
                highlightPos && highlightPos.row === row && highlightPos.col === col;
              const isBlack = (row + col) % 2 === 1;
              return (
                <div
                  key={idx}
                  className={`border border-gray-600 flex items-center justify-center ${
                    isBlack ? "bg-gray-700" : "bg-gray-300"
                  } ${isHighlight ? "ring-4 ring-yellow-400" : ""} ${
                    isQueen ? "text-red-600" : ""
                  }`}
                >
                  {isQueen ? "♛" : ""}
                </div>
              );
            })}
        </div>
        <div className="mt-6 max-w-3xl text-center text-teal-300 font-mono font-semibold select-text px-4">
          {stepInfo}
        </div>
      </div>
    </div>
  );
}
