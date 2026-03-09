"use client"
import React, { useState } from "react";
import { motion } from "framer-motion";

function BinarySearchSimulation() {
  const speedMap = {
    "0.5x": 800,
    "0.75x": 533,
    "1x": 400,
    "1.25x": 320,
    "1.5x": 267
  };

  const [speedLabel, setSpeedLabel] = useState("1x");
  const [speed, setSpeed] = useState(speedMap["1x"]);
  const [array, setArray] = useState([2, 4, 6, 8, 10, 12, 14]);
  const [highlightRange, setHighlightRange] = useState([0, array.length - 1]);
  const [midIndex, setMidIndex] = useState(null);
  const [foundIndex, setFoundIndex] = useState(null);
  const [searchValue, setSearchValue] = useState(10);
  const [isSearching, setIsSearching] = useState(false);
  const [stepInfo, setStepInfo] = useState("");
  const [currentLine, setCurrentLine] = useState(null);

  const sleep = (ms) => new Promise(res => setTimeout(res, ms));

  const resetArray = () => {
    if (isSearching) return;
    // Ensure sorted array for binary search
    let arr = Array.from({ length: 7 }, () => Math.floor(Math.random() * 20) + 1).sort((a,b) => a-b);
    setArray(arr);
    setHighlightRange([0, arr.length - 1]);
    setMidIndex(null);
    setFoundIndex(null);
    setStepInfo("");
    setCurrentLine(null);
  };

  const handleInputChange = (e) => {
    setSearchValue(Number(e.target.value));
  };

  const binarySearch = async () => {
    setIsSearching(true);
    let arr = [...array];
    let low = 0;
    let high = arr.length - 1;
    setFoundIndex(null);
    setStepInfo("Starting Binary Search...");
    setCurrentLine(1);
    while (low <= high) {
      setHighlightRange([low, high]);
      let mid = low + Math.floor((high - low) / 2);
      setMidIndex(mid);
      setStepInfo(`Checking middle index ${mid}, value ${arr[mid]}`);
      setCurrentLine(2);
      await sleep(speed);
      if (arr[mid] === searchValue) {
        setStepInfo(`Found value ${searchValue} at index ${mid}`);
        setFoundIndex(mid);
        setHighlightRange([mid, mid]);
        setCurrentLine(3);
        setIsSearching(false);
        return;
      } else if (arr[mid] < searchValue) {
        setStepInfo(`Searching right half (values > ${arr[mid]})`);
        setCurrentLine(4);
        low = mid + 1;
      } else {
        setStepInfo(`Searching left half (values < ${arr[mid]})`);
        setCurrentLine(5);
        high = mid - 1;
      }
      await sleep(speed);
    }
    setStepInfo(`Value ${searchValue} not found in array.`);
    setFoundIndex(null);
    setMidIndex(null);
    setHighlightRange([]);
    setCurrentLine(6);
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
          placeholder="Enter number"
          className="w-20 p-1 rounded text-white bg-gray-700 placeholder-gray-400"
        />
      </div>
      {/* Controls */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={binarySearch}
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
          else if (idx === midIndex) bgClass = "bg-yellow-400 text-black";
          else if (idx >= highlightRange[0] && idx <= highlightRange[1]) bgClass = "bg-blue-500 text-white";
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
      {/* Code Panel with Line Highlighting */}
      <div className="bg-gray-800 p-3 rounded-xl w-full font-mono text-sm text-gray-200 overflow-x-auto">
        <pre>
          <code>
            <div className={currentLine === 1 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"low = 0; high = array.length - 1"}
            </div>
            <div className={currentLine === 2 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"while (low <= high) {"}
            </div>
            <div className={currentLine === 2 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"  mid = low + Math.floor((high - low)/2);"}
            </div>
            <div className={currentLine === 2 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"  if (array[mid] === target) return mid;"}
            </div>
            <div className={currentLine === 4 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"  else if (array[mid] < target) low = mid + 1;"}
            </div>
            <div className={currentLine === 5 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"  else high = mid - 1;"}
            </div>
            <div className={currentLine === 2 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"}"}
            </div>
            <div className={currentLine === 6 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"return -1;"}
            </div>
          </code>
        </pre>
      </div>
    </div>
  );
}

export default function BinarySearchInfo() {
  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-900">
      {/* Left Info Panel */}
      <div className="w-full md:w-1/2 p-8 flex flex-col justify-center">
        <h2 className="text-2xl font-extrabold text-teal-400 mb-3">What is Binary Search?</h2>
        <p className="mb-4 text-gray-200">
          Binary Search is an efficient searching algorithm that finds the position of a target value within a sorted array by repeatedly dividing the search interval in half[web:67][web:70][web:75].
        </p>
        <ul className="list-disc ml-5 mb-4 text-gray-300">
          <li>Start with the entire sorted array as the search space.</li>
          <li>Look at the middle element of the current search space.</li>
          <li>If the middle element matches the target, return its index.</li>
          <li>If the target is less, search the left half; if more, search the right half.</li>
          <li>Repeat until the target is found or the search interval is empty.</li>
        </ul>
        <p className="mb-8 text-gray-300">
          Binary Search is much faster than linear search on sorted data, with a time complexity of O(log n) and requires O(1) extra space.
        </p>
        <h2 className="text-lg font-bold text-lime-400 mb-3">How Does Binary Search Work?</h2>
        <p className="mb-3 text-gray-200">
          By comparing the target with the middle element of the array or subarray and narrowing the search space to one half each iteration, binary search quickly eliminates half of the remaining elements[web:67][web:70].
        </p>
        <pre className="bg-gray-800 rounded p-4 text-xs mb-4 overflow-x-auto text-teal-200">{`low = 0; high = arr.length - 1;
while (low <= high) {
  mid = low + Math.floor((high - low) / 2);
  if (arr[mid] === target) return mid;
  else if (arr[mid] < target) low = mid + 1;
  else high = mid - 1;
}
return -1;`}</pre>
        <p className="mb-6 text-gray-300">
          This divide-and-conquer approach guarantees a logarithmic time complexity, but requires the input array to be sorted beforehand.
        </p>
        <h2 className="text-lg font-bold text-lime-300 mb-2">Binary Search Complexity</h2>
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
              <td className="p-2">O(log n)</td>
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
          Binary search requires sorted input but provides a fast and efficient search method with logarithmic scaling.
        </p>
      </div>
      {/* Right Simulation Panel */}
      <div className="w-full md:w-1/2 bg-gray-900 flex items-center justify-center p-8">
        <BinarySearchSimulation />
      </div>
    </div>
  );
}
