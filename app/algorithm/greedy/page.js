"use client"
import React, { useState, useEffect, useRef } from "react";

function* coinChangeGreedy(coins, amount) {
  let remaining = amount;
  let steps = [];

  for (const coin of coins) {
    let count = 0;
    while (remaining >= coin) {
      remaining -= coin;
      count++;
      steps.push({ coin, count, remaining });
      yield { coin, count, remaining };
    }
  }
  if (remaining === 0) {
    yield { done: true };
  } else {
    yield { done: false };
  }
}

export default function GreedyVisualizer() {
  const [coins] = useState([25, 10, 5, 1]); // US coin denominations
  const [amount, setAmount] = useState(63);
  const [isRunning, setIsRunning] = useState(false);
  const [stepInfo, setStepInfo] = useState("");
  const [selectedCoins, setSelectedCoins] = useState({});
  const [currentCoin, setCurrentCoin] = useState(null);
  const [count, setCount] = useState(0);
  const [remaining, setRemaining] = useState(amount);
  const [speedLabel, setSpeedLabel] = useState("1x");
  const speedMap = { "0.5x": 1200, "0.75x": 900, "1x": 600, "1.25x": 400, "1.5x": 250 };
  const [speed, setSpeed] = useState(speedMap[speedLabel]);
  const generatorRef = useRef(null);

  useEffect(() => {
    if (!isRunning) return;

    const timer = setTimeout(() => {
      const { value, done } = generatorRef.current.next();
      if (done) {
        setIsRunning(false);
        if (value.done) {
          setStepInfo("Successfully made the amount with minimum coins!");
        } else {
          setStepInfo("Cannot make the exact amount with given coins.");
        }
        setCurrentCoin(null);
        return;
      }
      setCurrentCoin(value.coin);
      setCount(value.count);
      setRemaining(value.remaining);
      setSelectedCoins(prev => ({ ...prev, [value.coin]: value.count }));
      setStepInfo(`Used coin ${value.coin} (${value.count} times), remaining amount ${value.remaining}`);
    }, speed);

    return () => clearTimeout(timer);
  }, [isRunning, speed]);

  function startVisualization() {
    setSelectedCoins({});
    setRemaining(amount);
    setIsRunning(true);
    setStepInfo("Starting Greedy Coin Change...");
    setCurrentCoin(null);
    setCount(0);
    generatorRef.current = coinChangeGreedy(coins, amount);
  }

  function changeSpeed(label) {
    setSpeedLabel(label);
    setSpeed(speedMap[label]);
  }

  return (
    <div className="flex min-h-screen bg-gray-900 p-8 gap-8">
      {/* Left Explanation Panel */}
      <div className="w-1/3 prose prose-invert text-teal-300 max-w-lg overflow-y-auto">
        <h1 className="text-3xl font-extrabold mb-6">Greedy Algorithm: Coin Change Problem</h1>
        <p>
          This algorithm finds the minimum number of coins needed to make a target amount using a greedy approach.
        </p>
        <h2 className="text-xl font-bold mt-6 mb-3">How It Works</h2>
        <ol className="list-decimal list-inside space-y-2">
          <li>Start with the largest coin denomination.</li>
          <li>Use as many of that coin as possible without exceeding the remaining amount.</li>
          <li>Move to the next smaller coin and repeat until the amount is zero or no coins fit.</li>
          <li>This greedy method works optimally for standard coin systems like US coins.</li>
        </ol>
        <p>
          Note: Greedy approach may not work for all coin systems.
        </p>
      </div>

      {/* Right Simulation Panel */}
      <div className="w-2/3 flex flex-col items-center">
        <div className="mb-4 max-w-lg w-full">
          <label className="block text-teal-300 mb-2 font-semibold">Enter Amount:</label>
          <input
            type="number"
            className="w-full p-2 rounded text-white"
            value={amount}
            onChange={e => setAmount(Number(e.target.value))}
            disabled={isRunning}
            min={1}
          />
        </div>
        <div className="mb-2 w-full flex justify-center">
          <button
            onClick={startVisualization}
            disabled={isRunning}
            className="bg-teal-600 px-6 py-3 rounded hover:bg-teal-700 text-white disabled:opacity-50 font-semibold"
          >
            Start Visualization
          </button>
        </div>
        <div className="mb-8 w-full flex justify-center gap-4 max-w-lg">
          {Object.keys(speedMap).map(label => (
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
        <div className="bg-gray-800 rounded p-6 max-w-lg w-full text-teal-300 text-center font-mono text-lg">
          {stepInfo}
        </div>
        <div className="mt-6 w-full max-w-lg grid grid-cols-4 gap-4 text-teal-300 font-bold font-mono select-none">
          {coins.map((coin) => (
            <div key={coin} className={`p-4 rounded shadow-md text-center ${coin === currentCoin ? "bg-green-500 text-black" : "bg-gray-700"}`}>
              <div>Coin: {coin}</div>
              <div>Used: {selectedCoins[coin] || 0}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
