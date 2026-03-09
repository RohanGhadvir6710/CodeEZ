"use client"
import React, { useState } from "react";
import { motion } from "framer-motion";

function binarySearch(arr, low, high, target, speed, highlightFn, stepFn, currentLineFn) {
  return new Promise(async (resolve) => {
    while (low <= high) {
      let mid = Math.floor(low + (high - low) / 2);
      highlightFn([mid]);
      stepFn(`Binary search checking index ${mid}, value ${arr[mid]}`);
      currentLineFn(5);
      await new Promise(res => setTimeout(res, speed));
      if (arr[mid] === target) {
        resolve(mid);
        return;
      } else if (arr[mid] < target) {
        low = mid + 1;
      } else {
        high = mid - 1;
      }
    }
    resolve(-1);
  });
}

function ExponentialSearchSimulation() {
  const speedMap = {
    "0.5x": 800,
    "0.75x": 533,
    "1x": 400,
    "1.25x": 320,
    "1.5x": 267
  };

  const [speedLabel, setSpeedLabel] = useState("1x");
  const [speed, setSpeed] = useState(speedMap["1x"]);
  const [array, setArray] = useState([6, 11, 19, 24, 33, 54, 67, 81, 94, 99]);
  const [highlight, setHighlight] = useState([]);
  const [foundIndex, setFoundIndex] = useState(null);
  const [searchValue, setSearchValue] = useState(67);
  const [isSearching, setIsSearching] = useState(false);
  const [stepInfo, setStepInfo] = useState("");
  const [currentLine, setCurrentLine] = useState(null);

  const sleep = (ms) => new Promise(res => setTimeout(res, ms));

  const resetArray = () => {
    if (isSearching) return;
    let arr = [6, 11, 19, 24, 33, 54, 67, 81, 94, 99];
    setArray(arr);
    setHighlight([]);
    setFoundIndex(null);
    setStepInfo("");
    setCurrentLine(null);
  };

  const handleInputChange = (e) => {
    setSearchValue(Number(e.target.value));
  };

  const exponentialSearch = async () => {
    setIsSearching(true);
    let arr = [...array];
    let n = arr.length;
    let target = searchValue;
    setHighlight([]);
    setFoundIndex(null);
    setStepInfo("Starting Exponential Search...");
    setCurrentLine(1);
    await sleep(speed);
    if (arr[0] === target) {
      setStepInfo(`Found value ${target} at index 0`);
      setHighlight([0]);
      setFoundIndex(0);
      setIsSearching(false);
      setCurrentLine(null);
      return;
    }

    let i = 1;
    while (i < n && arr[i] <= target) {
      setHighlight([i]);
      setStepInfo(`Checking index ${i}, value ${arr[i]}`);
      setCurrentLine(2);
      await sleep(speed);
      i *= 2;
    }

    let low = Math.floor(i / 2);
    let high = Math.min(i, n - 1);
    setStepInfo(`Performing binary search between indexes ${low} and ${high}`);
    setCurrentLine(3);
    const result = await binarySearch(arr, low, high, target, speed, setHighlight, setStepInfo, setCurrentLine);
    if (result !== -1) {
      setFoundIndex(result);
      setStepInfo(`Found value ${target} at index ${result}`);
      setHighlight([result]);
    } else {
      setStepInfo(`Value ${target} not found in array.`);
      setHighlight([]);
    }
    setIsSearching(false);
    setCurrentLine(6);
  };

  function handleSpeedChange(label) {
    setSpeedLabel(label);
    setSpeed(speedMap[label]);
  }

  return (
    <div className="flex flex-col items-center bg-gray-900 rounded-xl p-4 w-full max-w-md mx-auto">
      {/* Speed Controls */}
      <div className="flex gap-2 mb-2 items-center">
        <span className="text-teal-300 font-bold">Speed:</span>
        {Object.keys(speedMap).map(label => (
          <button
            key={label}
            onClick={() => handleSpeedChange(label)}
            disabled={isSearching}
            className={`px-2 py-1 rounded font-semibold border border-teal-500 ml-1
              ${speedLabel === label ? "bg-teal-600 text-white" : "bg-teal-900 text-teal-200"}
              ${isSearching ? "opacity-50" : "hover:bg-teal-700"}`}
          >
            {label}
          </button>
        ))}
      </div>
      {/* Input */}
      <div className="flex gap-2 mb-4 items-center w-full justify-center">
        <label htmlFor="searchVal" className="text-teal-300 font-semibold">Search for:</label>
        <input
          id="searchVal"
          type="number"
          value={searchValue}
          onChange={handleInputChange}
          disabled={isSearching}
          placeholder="Enter value"
          className="w-20 p-1 rounded text-white bg-gray-700 placeholder-gray-400"
        />
      </div>
      {/* Controls */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={exponentialSearch}
          disabled={isSearching}
          className="bg-teal-500 px-3 py-1 rounded font-semibold hover:bg-teal-600 disabled:opacity-50"
        >
          {isSearching ? "Searching..." : "Start Search"}
        </button>
        <button
          onClick={resetArray}
          disabled={isSearching}
          className="bg-blue-500 px-3 py-1 rounded font-semibold hover:bg-blue-600 disabled:opacity-50"
        >
          Reset Array
        </button>
      </div>
      {/* Visualization */}
      <div className="flex gap-2 justify-center items-end mb-4 min-h-[140px] w-full overflow-x-auto">
        {array.map((num, idx) => {
          let bgClass = "bg-teal-700";
          if (foundIndex === idx) bgClass = "bg-green-400 text-black";
          else if (highlight.includes(idx)) bgClass = "bg-yellow-300 text-black";
          return (
            <motion.div
              key={idx}
              animate={{ height: num * 15 }}
              className={`w-10 flex items-end justify-center font-bold rounded-t-md shadow-md text-sm ${bgClass}`}
            >
              {num}
            </motion.div>
          );
        })}
      </div>
      {/* Step Info */}
      <div className="bg-gray-800 rounded-xl p-3 mb-4 text-teal-200 w-full text-center">
        <span className="font-semibold">Step:</span> {stepInfo}
      </div>
      {/* Code Panel */}
      <div className="bg-gray-800 p-3 rounded-xl w-full font-mono text-sm text-gray-200 overflow-x-auto">
        <pre>
          <code>
            <div className={currentLine === 1 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"if arr[0] == target return 0"}
            </div>
            <div className={currentLine === 2 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"i = 1"}
            </div>
            <div className={currentLine === 2 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"while i < n and arr[i] <= target:"}
            </div>
            <div className={currentLine === 2 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"  i = i * 2"}
            </div>
            <div className={currentLine === 3 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"return binarySearch(arr, i//2, min(i, n-1), target)"}
            </div>
            <div className={currentLine === 6 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"// binarySearch uses standard binary search inside the block"}
            </div>
          </code>
        </pre>
      </div>
    </div>
  );
}

export default function ExponentialSearchInfo() {
  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-900">
      {/* Left Info Panel */}
      <div className="w-full md:w-1/2 p-8 flex flex-col justify-start">
        <h2 className="text-2xl font-extrabold text-teal-400 mb-3">What is Exponential Search?</h2>
        <p className="mb-4 text-gray-200">
          Exponential Search is a search algorithm that combines ideas from binary search and jump search to quickly find the range where a target may lie, by exponentially increasing the index, then doing a binary search within that range[web:94][web:95][web:96].
        </p>
        <ul className="list-disc ml-5 mb-4 text-gray-300">
          <li>Check the first element for immediate match.</li>
          <li>Increase index exponentially (powers of 2) to find range.</li>
          <li>Perform binary search on identified range.</li>
          <li>Return the index of target if found, else -1.</li>
        </ul>
        <p className="mb-8 text-gray-300">
          This method is especially effective when the element to be searched is near the beginning of the sorted array, achieving time complexity of O(log i) where i is the position, better than plain binary search O(log n).
        </p>
        <h2 className="text-lg font-bold text-lime-400 mb-3">How Does Exponential Search Work?</h2>
        <p className="mb-3 text-gray-200">
          Exponential Search first probes indices at exponentially increasing steps (1, 2, 4, 8, etc.) until it finds a range where the target might exist, then runs a binary search on that range for final position[web:95].
        </p>
        <pre className="bg-gray-800 rounded p-4 text-xs mb-4 overflow-x-auto text-teal-200">
          {`if arr[0] == target return 0;
i = 1;
while i < n and arr[i] <= target:
  i = i * 2;
return binarySearch(arr, i/2, min(i, n-1), target);`}
        </pre>
        <p className="mb-6 text-gray-300">
          It balances speed by quickly narrowing the search range for large arrays where targets are often near the start.
        </p>
        <h2 className="text-lg font-bold text-lime-300 mb-2">Exponential Search Complexity</h2>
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
              <td className="p-2">O(1) if target at first index</td>
            </tr>
            <tr>
              <td className="p-2">Average</td>
              <td className="p-2">O(log i), i is the target position</td>
            </tr>
            <tr>
              <td className="p-2">Worst</td>
              <td className="p-2">O(log n)</td>
            </tr>
            <tr>
              <td className="p-2">Space</td>
              <td className="p-2">O(1)</td>
            </tr>
            <tr>
              <td className="p-2">Stable</td>
              <td className="p-2">N/A (search algorithm)</td>
            </tr>
          </tbody>
        </table>
        <p className="text-gray-400 text-xs mt-2">
          Exponential Search is a powerful algorithm when elements to search are likely near the start, offering faster search times than binary search in these cases.
        </p>
      </div>
      {/* Right Simulation Panel */}
      <div className="w-full md:w-1/2 bg-gray-900 flex items-center justify-center p-8">
        <ExponentialSearchSimulation />
      </div>
    </div>
  );
}
