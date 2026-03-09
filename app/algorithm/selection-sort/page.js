"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";

function SelectionSortSimulation() {
  const speedMap = {
    "0.5x": 800,
    "0.75x": 533,
    "1x": 400,
    "1.25x": 320,
    "1.5x": 267,
  };
  const [speedLabel, setSpeedLabel] = useState("1x");
  const [speed, setSpeed] = useState(speedMap[speedLabel]);
  const [array, setArray] = useState([50, 20, 70, 10, 40, 90]);
  const [highlight, setHighlight] = useState([]);
  const [minIndex, setMinIndex] = useState(null);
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
    setMinIndex(null);
    setStepInfo("");
    setCurrentLine(null);
  };

  const selectionSort = async () => {
    setIsSorting(true);
    let arr = [...array];
    let sortedIndices = [];

    for (let i = 0; i < arr.length - 1; i++) {
      let minIdx = i;
      setMinIndex(minIdx);
      setStepInfo(`Starting pass ${i + 1}, assuming ${arr[i]} as minimum.`);
      setCurrentLine(1);
      await sleep(speed);

      for (let j = i + 1; j < arr.length; j++) {
        setHighlight([i, j]);
        setStepInfo(`Comparing ${arr[minIdx]} and ${arr[j]}`);
        setCurrentLine(2);
        await sleep(speed);

        if (arr[j] < arr[minIdx]) {
          minIdx = j;
          setMinIndex(minIdx);
          setStepInfo(`${arr[j]} is new minimum.`);
          setCurrentLine(3);
          await sleep(speed);
        }
      }

      if (minIdx !== i) {
        [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
        setArray([...arr]);
        setStepInfo(`Swapped ${arr[i]} and ${arr[minIdx]}`);
        setCurrentLine(4);
        await sleep(speed);
      }

      sortedIndices.push(i);
      setSorted([...sortedIndices]);
    }

    sortedIndices.push(arr.length - 1);
    setSorted([...sortedIndices]);
    setHighlight([]);
    setMinIndex(null);
    setStepInfo("Sorting complete!");
    setIsSorting(false);
    setCurrentLine(null);
  };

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
          onClick={selectionSort}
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
      <div className="flex gap-2 justify-center items-end mb-4 min-h-[160px]">
        {array.map((num, idx) => (
          <motion.div
            key={idx}
            animate={{ height: num * 3.2 }}
            className={`w-10 flex items-end justify-center font-bold rounded-t-md shadow-md
              ${
                sorted.includes(idx)
                  ? "bg-green-400 text-black"
                  : idx === minIndex
                  ? "bg-yellow-300 text-black"
                  : highlight.includes(idx)
                  ? "bg-teal-500 text-black"
                  : "bg-teal-700"
              }`}
          >
            {num}
          </motion.div>
        ))}
      </div>

      {/* Step Info */}
      <div className="bg-gray-800 rounded-xl p-3 mb-4 text-teal-200 w-full text-center">
        <span className="font-semibold">Step:</span> {stepInfo}
      </div>

      {/* Code Panel */}
      <div className="bg-gray-800 p-3 rounded-xl w-full mb-1 font-mono text-sm text-gray-200">
        <pre>
          <code>
            <div className={currentLine === 1 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"for (i = 0; i < n-1; i++) {"}
            </div>
            <div className={currentLine === 2 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"  minIndex = i;"}
            </div>
            <div className={currentLine === 3 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"  for (j = i+1; j < n; j++) {"}
            </div>
            <div className={currentLine === 3 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"    if (arr[j] < arr[minIndex]) {"}
            </div>
            {"      minIndex = j;"}
            {"    }"}
            {"  }"}
            <div className={currentLine === 4 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"  swap(arr[minIndex], arr[i]);"}
            </div>
            {"}"}
          </code>
        </pre>
      </div>
    </div>
  );
}

export default function SelectionSortInfo() {
  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-900">
      {/* Left Info Panel */}
      <div className="w-full md:w-1/2 p-8 flex flex-col justify-center">
        <h2 className="text-2xl font-extrabold text-teal-400 mb-3">What is Selection Sort?</h2>
        <p className="mb-4 text-gray-200">
          Selection Sort works by repeatedly finding the smallest element from the unsorted part of the array and placing it at the beginning.
          It’s like selecting the smallest card from a hand and putting it first, then repeating for the rest.
        </p>
        <ul className="list-disc ml-5 mb-4 text-gray-300">
          <li>Find the smallest value in the unsorted part.</li>
          <li>Swap it with the first unsorted element.</li>
          <li>Repeat until all elements are sorted.</li>
        </ul>

        <h2 className="text-lg font-bold text-lime-400 mb-3">How Does Selection Sort Work?</h2>
        <p className="mb-3 text-gray-200">
          The algorithm divides the array into two parts: sorted and unsorted. It repeatedly picks the smallest element from the unsorted section and moves it to the sorted section.
        </p>
        <pre className="bg-gray-800 rounded p-4 text-xs mb-4 overflow-x-auto text-teal-200">{`for (i = 0; i < n-1; i++) {
  minIndex = i;
  for (j = i+1; j < n; j++) {
    if (arr[j] < arr[minIndex])
      minIndex = j;
  }
  swap(arr[minIndex], arr[i]);
}`}</pre>

        <h2 className="text-lg font-bold text-lime-300 mb-2">Selection Sort Complexity</h2>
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
              <td className="p-2">O(n²)</td>
            </tr>
            <tr>
              <td className="p-2">Average</td>
              <td className="p-2">O(n²)</td>
            </tr>
            <tr>
              <td className="p-2">Worst</td>
              <td className="p-2">O(n²)</td>
            </tr>
            <tr>
              <td className="p-2">Space</td>
              <td className="p-2">O(1)</td>
            </tr>
            <tr>
              <td className="p-2">Stable</td>
              <td className="p-2">No ❌</td>
            </tr>
          </tbody>
        </table>
        <p className="text-gray-400 text-xs mt-2">
          It performs well for small datasets but is not efficient for large ones.
        </p>
      </div>

      {/* Right Simulation Panel */}
      <div className="w-full md:w-1/2 bg-gray-900 flex items-center justify-center p-8">
        <SelectionSortSimulation />
      </div>
    </div>
  );
}
