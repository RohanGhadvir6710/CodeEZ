"use client"
import React, { useState } from "react";
import { motion } from "framer-motion";

function BubbleSortSimulation() {
  // Speed options in milliseconds (base is "1x" => 400ms)
  const speedMap = {
    "0.5x": 800,
    "0.75x": 533,
    "1x": 400,
    "1.25x": 320,
    "1.5x": 267
  };
  const [speedLabel, setSpeedLabel] = useState("1x");
  const [speed, setSpeed] = useState(speedMap[speedLabel]);
  const [array, setArray] = useState([40, 25, 60, 10, 80, 30]);
  const [highlight, setHighlight] = useState([]);
  const [sorted, setSorted] = useState([]);
  const [isSorting, setIsSorting] = useState(false);
  const [stepInfo, setStepInfo] = useState("");
  const [currentLine, setCurrentLine] = useState(null);

  const sleep = (ms) => new Promise((res) => setTimeout(res, ms));

  const resetArray = () => {
    if (isSorting) return;
    setArray(Array.from({ length: 6 }, () => Math.floor(Math.random() * 90) + 10));
    setHighlight([]);
    setSorted([]);
    setStepInfo("");
    setCurrentLine(null);
  };

  const bubbleSort = async () => {
    setIsSorting(true);
    let arr = [...array];
    let sortedIndices = [];
    for (let i = 0; i < arr.length; i++) {
      for (let j = 0; j < arr.length - i - 1; j++) {
        setHighlight([j, j + 1]);
        setStepInfo(`Comparing ${arr[j]} and ${arr[j + 1]}`);
        setCurrentLine(2);
        await sleep(speed);
        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          setArray([...arr]);
          setStepInfo(`Swapped ${arr[j]} and ${arr[j + 1]}`);
          setCurrentLine(3);
          await sleep(speed);
        }
      }
      sortedIndices.push(arr.length - i - 1);
      setSorted([...sortedIndices]);
      setStepInfo(`Pass ${i + 1} complete. Sorted up to index ${arr.length - i - 1}`);
      await sleep(speed);
    }
    setHighlight([]);
    setIsSorting(false);
    setStepInfo("Sorting complete!");
    setCurrentLine(null);
  };

  // Speed select handler
  function handleSpeedChange(label) {
    setSpeedLabel(label);
    setSpeed(speedMap[label]);
  }

  return (
    <div className="flex flex-col items-center bg-gray-900 rounded-xl p-4">
      {/* Speed Controls */}
      <div className="flex gap-2 mb-2 items-center">
        <span className="text-teal-300 font-bold">Simulation Speed:</span>
        {Object.keys(speedMap).map((label) => (
          <button
            key={label}
            onClick={() => handleSpeedChange(label)}
            disabled={isSorting}
            className={`px-2 py-1 rounded font-semibold border border-teal-500 ml-1
              ${speedLabel === label ? "bg-teal-600 text-white" : "bg-teal-900 text-teal-200"}
              ${isSorting ? "opacity-50" : "hover:bg-teal-700"}`}
          >
            {label}
          </button>
        ))}
      </div>
      {/* Main controls */}
      <div className="flex gap-2 mb-4">
        <button
          className="bg-teal-500 px-3 py-1 rounded font-semibold hover:bg-teal-600 disabled:opacity-50"
          onClick={bubbleSort}
          disabled={isSorting}
        >
          {isSorting ? "Sorting..." : "Start Simulation"}
        </button>
        <button
          className="bg-blue-500 px-3 py-1 rounded font-semibold hover:bg-blue-600 disabled:opacity-50"
          onClick={resetArray}
          disabled={isSorting}
        >
          Reset Array
        </button>
      </div>
      {/* Visualization */}
      <div className="flex gap-2 justify-center items-end mb-4 min-h-40">
        {array.map((num, idx) => (
          <motion.div
            key={idx}
            animate={{ height: num * 3.2 }}
            className={`w-10 flex items-end justify-center font-bold rounded-t-md shadow-md
              ${sorted.includes(idx)
                ? "bg-green-400 text-black"
                : highlight.includes(idx)
                ? "bg-yellow-300 text-black"
                : "bg-teal-700"}
            `}
          >
            {num}
          </motion.div>
        ))}
      </div>
      {/* Step Info */}
      <div className="bg-gray-800 rounded-xl p-3 mb-4 text-teal-200 w-full text-center">
        <span className="font-semibold">Step:</span> {stepInfo}
      </div>
      {/* Code Panel with Line Highlighting */}
      <div className="bg-gray-800 p-3 rounded-xl w-full mb-1 font-mono text-sm text-gray-200">
        <pre>
          <code>
            <div className={currentLine === 1 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"for (i = 0; i < n - 1; i++) {"}
            </div>
            <div className={currentLine === 2 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"  for (j = 0; j < n - i - 1; j++) {"}
            </div>
            <div className={currentLine === 3 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"    if (arr[j] > arr[j + 1]) {"}
            </div>
            <div className={currentLine === 3 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"      swap(arr[j], arr[j + 1]);"}
            </div>
            {"    }"}
            {"  }"}
            {"}"}
          </code>
        </pre>
      </div>
    </div>
  );
}

export default function BubbleSortInfo() {
  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-900">
      {/* Left Info Panel */}
      <div className="w-full md:w-1/2 p-8 flex flex-col justify-center">
        <h2 className="text-2xl font-extrabold text-teal-400 mb-3">What is Bubble Sort?</h2>
        <p className="mb-4 text-gray-200">
          Bubble Sort is a simple way to arrange numbers, like lining up balls from smallest to largest by repeatedly comparing pairs and swapping them if needed. Imagine you keep looking at pairs of numbers, swapping them if the left one is bigger. After each round, the biggest number 'bubbles up' to the end, just like big bubbles in water!
        </p>
        <ul className="list-disc ml-5 mb-4 text-gray-300">
          <li>Compare each pair of side-by-side values.</li>
          <li>Swap if they're in the wrong order.</li>
          <li>Repeat until all numbers are in place.</li>
        </ul>
        <p className="mb-8 text-gray-300">
          Bubble Sort is easy to understand and great for learning, but is not used for big lists because it can be quite slow compared to other sorting methods.
        </p>
        <h2 className="text-lg font-bold text-lime-400 mb-3">How Does Bubble Sort Work?</h2>
        <p className="mb-3 text-gray-200">
          Bubble Sort scans the list multiple times. Each pass compares adjacent elements and swaps them if they're out of order. With every pass, the next largest unsorted value moves to its correct position. The algorithm continues until a whole pass has no swaps, meaning the array is fully sorted.
        </p>
        <pre className="bg-gray-800 rounded p-4 text-xs mb-4 overflow-x-auto text-teal-200">{`for (i = 0; i < n - 1; i++) {
  for (j = 0; j < n - i - 1; j++) {
    if (arr[j] > arr[j + 1]) {
      swap arr[j] and arr[j + 1];
    }
  }
}`}</pre>
        <p className="mb-6 text-gray-300">
          With each completed pass, one more value is locked into its correct spot at the end of the array. Optimized versions can exit early if no swaps happen in a pass.
        </p>
        <h2 className="text-lg font-bold text-lime-300 mb-2">Bubble Sort Complexity</h2>
        <table className="bg-gray-800 rounded w-full mb-2 text-sm text-gray-200">
          <thead>
            <tr className="text-teal-300">
              <th className="p-2 text-left">Case</th>
              <th className="p-2 text-left">Time Complexity</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="p-2">Best</td>
              <td className="p-2">O(n)</td>
            </tr>
            <tr>
              <td className="p-2">Average</td>
              <td className="p-2">O(n^2)</td>
            </tr>
            <tr>
              <td className="p-2">Worst</td>
              <td className="p-2">O(n^2)</td>
            </tr>
            <tr>
              <td className="p-2">Space</td>
              <td className="p-2">O(1) (in-place)</td>
            </tr>
            <tr>
              <td className="p-2">Stable</td>
              <td className="p-2">Yes</td>
            </tr>
          </tbody>
        </table>
        <p className="text-gray-400 text-xs mt-2">
          For big datasets, algorithms like Quick Sort or Merge Sort are much faster.
        </p>
      </div>
      {/* Right Simulation Panel */}
      <div className="w-full md:w-1/2 bg-gray-900 flex items-center justify-center p-8">
        <BubbleSortSimulation />
      </div>
    </div>
  );
}
