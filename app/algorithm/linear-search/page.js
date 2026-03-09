"use client"
import React, { useState } from "react";
import { motion } from "framer-motion";

function LinearSearchSimulation() {
  const speedMap = {
    "0.5x": 800,
    "0.75x": 533,
    "1x": 400,
    "1.25x": 320,
    "1.5x": 267
  };
  const [speedLabel, setSpeedLabel] = useState("1x");
  const [speed, setSpeed] = useState(speedMap["1x"]);
  const [array, setArray] = useState([5, 3, 7, 1, 9, 4, 2]);
  const [highlight, setHighlight] = useState([]);
  const [foundIndex, setFoundIndex] = useState(null);
  const [searchValue, setSearchValue] = useState(7);
  const [isSearching, setIsSearching] = useState(false);
  const [stepInfo, setStepInfo] = useState("");
  const [currentLine, setCurrentLine] = useState(null);

  const sleep = (ms) => new Promise(res => setTimeout(res, ms));

  const resetArray = () => {
    if (isSearching) return;
    setArray(Array.from({ length: 7 }, () => Math.floor(Math.random() * 10) + 1));
    setHighlight([]);
    setFoundIndex(null);
    setStepInfo("");
    setCurrentLine(null);
  };

  const handleInputChange = (e) => {
    setSearchValue(Number(e.target.value));
  };

  const linearSearch = async () => {
    setIsSearching(true);
    setFoundIndex(null);
    setStepInfo("Starting Linear Search...");
    setCurrentLine(1);
    for (let i = 0; i < array.length; i++) {
      setHighlight([i]);
      setStepInfo(`Checking index ${i}, value ${array[i]}`);
      setCurrentLine(2);
      await sleep(speed);
      if (array[i] === searchValue) {
        setStepInfo(`Found value ${searchValue} at index ${i}`);
        setFoundIndex(i);
        setCurrentLine(3);
        setHighlight([i]);
        setIsSearching(false);
        return;
      }
    }
    setStepInfo(`Value ${searchValue} not found in array.`);
    setHighlight([]);
    setFoundIndex(null);
    setCurrentLine(4);
    setIsSearching(false);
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
          className="w-20 p-1 rounded text-white"
        />
      </div>
      {/* Controls */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={linearSearch}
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
              {"for (i = 0; i < arr.length; i++) {"}
            </div>
            <div className={currentLine === 2 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"  if (arr[i] === target) {"}
            </div>
            <div className={currentLine === 3 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"    return i; // Found target"}
            </div>
            <div className={currentLine === 2 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"  }"}
            </div>
            <div className={currentLine === 1 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"}"}
            </div>
            <div className={currentLine === 4 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"return -1; // Target not found"}
            </div>
          </code>
        </pre>
      </div>
    </div>
  );
}

export default function LinearSearchInfo() {
  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-900">
      {/* Left Info Panel */}
      <div className="w-full md:w-1/2 p-8 flex flex-col justify-center">
        <h2 className="text-2xl font-extrabold text-teal-400 mb-3">What is Linear Search?</h2>
        <p className="mb-4 text-gray-200">
          Linear Search is a simple searching algorithm that checks each element of a list sequentially until the target element is found or the list ends[web:57][web:58][web:59].
        </p>
        <ul className="list-disc ml-5 mb-4 text-gray-300">
          <li>Start at the first element.</li>
          <li>Compare current element with the target.</li>
          <li>Stop if found; otherwise continue to next element.</li>
          <li>Return index of found element or -1 if not found.</li>
        </ul>
        <p className="mb-8 text-gray-300">
          Linear Search is easy to implement but inefficient for large datasets due to its O(n) worst-case time complexity. It requires no extra space.
        </p>
        <h2 className="text-lg font-bold text-lime-400 mb-3">How Does Linear Search Work?</h2>
        <p className="mb-3 text-gray-200">
          Linear Search iterates through the array checking each element in order. If the current element matches the target, it returns that element's index immediately. If the end is reached without finding the target, it returns -1 indicating failure[web:57][web:58].
        </p>
        <pre className="bg-gray-800 rounded p-4 text-xs mb-4 overflow-x-auto text-teal-200">{`for (i = 0; i < arr.length; i++) {
  if (arr[i] === target) {
    return i; // Found target
  }
}
return -1; // Target not found`}</pre>
        <p className="mb-6 text-gray-300">
          Since it inspects elements one by one, Linear Search is suitable for unsorted data or when simplicity is more critical than speed.
        </p>
        <h2 className="text-lg font-bold text-lime-300 mb-2">Linear Search Complexity</h2>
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
              <td className="p-2">O(n)</td>
            </tr>
            <tr>
              <td className="p-2">Worst</td>
              <td className="p-2">O(n)</td>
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
          Linear Search is simple but generally inefficient compared to faster search algorithms like binary search on sorted data.
        </p>
      </div>
      {/* Right Simulation Panel */}
      <div className="w-full md:w-1/2 bg-gray-900 flex items-center justify-center p-8">
        <LinearSearchSimulation />
      </div>
    </div>
  );
}
