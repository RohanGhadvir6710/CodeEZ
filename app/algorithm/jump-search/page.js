"use client"
import React, { useState } from "react";
import { motion } from "framer-motion";

function JumpSearchSimulation() {
  const speedMap = {
    "0.5x": 800,
    "0.75x": 533,
    "1x": 400,
    "1.25x": 320,
    "1.5x": 267
  };

  const [speedLabel, setSpeedLabel] = useState("1x");
  const [speed, setSpeed] = useState(speedMap["1x"]);
  const [array, setArray] = useState([1, 3, 5, 7, 9, 11, 13, 15, 17, 19]);
  const [highlight, setHighlight] = useState([]);
  const [foundIndex, setFoundIndex] = useState(null);
  const [searchValue, setSearchValue] = useState(11);
  const [isSearching, setIsSearching] = useState(false);
  const [stepInfo, setStepInfo] = useState("");
  const [currentLine, setCurrentLine] = useState(null);

  const sleep = (ms) => new Promise(res => setTimeout(res, ms));

  const resetArray = () => {
    if (isSearching) return;
    // Sorted array required for jump search
    let arr = Array.from({ length: 10 }, (_, i) => 2 * i + 1);
    setArray(arr);
    setHighlight([]);
    setFoundIndex(null);
    setStepInfo("");
    setCurrentLine(null);
  };

  const handleInputChange = (e) => {
    setSearchValue(Number(e.target.value));
  };

  const jumpSearch = async () => {
    setIsSearching(true);
    let arr = [...array];
    let n = arr.length;
    let step = Math.floor(Math.sqrt(n));

    let prev = 0;
    let curr = 0;
    setStepInfo(`Jumping with step size ${step}`);
    setCurrentLine(1);

    // Jump in blocks
    while (curr < n && arr[curr] < searchValue) {
      setHighlight([curr]);
      setStepInfo(`Jumped to index ${curr} with value ${arr[curr]}`);
      await sleep(speed);
      prev = curr;
      curr += step;
      setCurrentLine(2);
    }

    if (curr >= n) curr = n - 1;

    setStepInfo(`Linear search within block from index ${prev} to ${curr}`);
    setCurrentLine(3);

    // Linear search within identified block
    for (let i = prev; i <= curr; i++) {
      setHighlight([i]);
      setStepInfo(`Checking index ${i} with value ${arr[i]}`);
      if (arr[i] === searchValue) {
        setStepInfo(`Found value ${searchValue} at index ${i}`);
        setFoundIndex(i);
        setCurrentLine(4);
        setIsSearching(false);
        return;
      }
      await sleep(speed);
    }

    setStepInfo(`Value ${searchValue} not found in array.`);
    setHighlight([]);
    setFoundIndex(null);
    setIsSearching(false);
    setCurrentLine(5);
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
      {/* Input for search value */}
      <div className="flex gap-2 mb-4 items-center w-full justify-center">
        <label htmlFor="searchVal" className="text-teal-300 font-semibold">Search for:</label>
        <input
          id="searchVal"
          type="number"
          value={searchValue}
          onChange={handleInputChange}
          disabled={isSearching}
          placeholder="Enter number"
          className="w-20 p-1 rounded text-white bg-gray-700 placeholder-gray-400"
        />
      </div>
      {/* Controls */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={jumpSearch}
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
        {array.map((num, idx) => (
          <motion.div
            key={idx}
            animate={{ height: num * 15 }}
            className={`w-10 flex items-end justify-center font-bold rounded-t-md shadow-md
              ${foundIndex === idx ? "bg-green-400 text-black"
                : highlight.includes(idx) ? "bg-yellow-300 text-black"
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
      <div className="bg-gray-800 p-3 rounded-xl w-full font-mono text-sm text-gray-200 overflow-x-auto">
        <pre>
          <code>
            <div className={currentLine === 1 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"step = Math.floor(Math.sqrt(array.length));"}
            </div>
            <div className={currentLine === 2 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"while (current < array.length && array[current] < target) {"}
            </div>
            <div className={currentLine === 3 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"  prev = current;"}
              <br />
              {"  current += step;"}
              <br />
              {"}"}
            </div>
            <div className={currentLine === 4 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"for i from prev to min(current, array.length - 1) {"}
            </div>
            <div className={currentLine === 4 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"  if array[i] == target:"}
            </div>
            <div className={currentLine === 5 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"    return i;"}
            </div>
            <div className={currentLine === 5 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"return -1;"}
            </div>
          </code>
        </pre>
      </div>
    </div>
  );
}

export default function JumpSearchInfo() {
  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-900">
      {/* Left Info Panel */}
      <div className="w-full md:w-1/2 p-8 flex flex-col justify-center">
        <h2 className="text-2xl font-extrabold text-teal-400 mb-3">What is Jump Search?</h2>
        <p className="mb-4 text-gray-200">
          Jump Search is a searching algorithm for sorted arrays. It improves on linear search by jumping ahead fixed steps and then doing a linear search within the identified block[web:76][web:78][web:81].
        </p>
        <ul className="list-disc ml-5 mb-4 text-gray-300">
          <li>Calculate optimal step size as square root of array length.</li>
          <li>Jump ahead by step size until value exceeds or equals target.</li>
          <li>Do linear search within the last block to find target.</li>
          <li>Return index of found element or -1 if not present.</li>
        </ul>
        <p className="mb-8 text-gray-300">
          Jump Search offers a tradeoff between linear and binary search and is efficient for ordered data where random access is available.
        </p>
        <h2 className="text-lg font-bold text-lime-400 mb-3">How Does Jump Search Work?</h2>
        <p className="mb-3 text-gray-200">
          The algorithm skips elements in jumps of size √n looking for the block where the target may lie. Once identified, it scans this block linearly to find the target[web:76][web:78].
        </p>
        <pre className="bg-gray-800 rounded p-4 text-xs mb-4 overflow-x-auto text-teal-200">{`step = Math.floor(Math.sqrt(array.length));
while (current < array.length && array[current] < target) {
  prev = current;
  current += step;
}
for i in prev to min(current, array.length - 1) {
  if array[i] == target:
    return i;
}
return -1;`}</pre>
        <p className="mb-6 text-gray-300">
          This method balances jump and linear steps to enhance efficiency over pure linear search, especially on large sorted arrays.
        </p>
        <h2 className="text-lg font-bold text-lime-300 mb-2">Jump Search Complexity</h2>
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
              <td className="p-2">O(1)</td>
            </tr>
            <tr>
              <td className="p-2">Average</td>
              <td className="p-2">O(√n)</td>
            </tr>
            <tr>
              <td className="p-2">Worst</td>
              <td className="p-2">O(√n)</td>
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
          Jump Search performs well where random access exists and array is sorted, providing a balance between linear and binary search techniques.
        </p>
      </div>
      {/* Right Simulation Panel */}
      <div className="w-full md:w-1/2 bg-gray-900 flex items-center justify-center p-8">
        <JumpSearchSimulation />
      </div>
    </div>
  );
}
