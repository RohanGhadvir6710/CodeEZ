"use client"
import React, { useState } from "react";
import { motion } from "framer-motion";

function InterpolationSearchSimulation() {
  const speedMap = {
    "0.5x": 800,
    "0.75x": 533,
    "1x": 400,
    "1.25x": 320,
    "1.5x": 267
  };

  const [speedLabel, setSpeedLabel] = useState("1x");
  const [speed, setSpeed] = useState(speedMap["1x"]);
  const [array, setArray] = useState([10, 12, 13, 16, 18, 19, 20, 21, 22, 23, 24, 33, 35, 42, 47]);
  const [highlight, setHighlight] = useState([]);
  const [midIndex, setMidIndex] = useState(null);
  const [foundIndex, setFoundIndex] = useState(null);
  const [searchValue, setSearchValue] = useState(18);
  const [isSearching, setIsSearching] = useState(false);
  const [stepInfo, setStepInfo] = useState("");
  const [currentLine, setCurrentLine] = useState(null);

  const sleep = (ms) => new Promise(res => setTimeout(res, ms));

  const resetArray = () => {
    if (isSearching) return;
    setArray([10, 12, 13, 16, 18, 19, 20, 21, 22, 23, 24, 33, 35, 42, 47]);
    setHighlight([]);
    setMidIndex(null);
    setFoundIndex(null);
    setStepInfo("");
    setCurrentLine(null);
  };

  const handleInputChange = (e) => {
    setSearchValue(Number(e.target.value));
  };

  const interpolationSearch = async () => {
    setIsSearching(true);
    let arr = [...array];
    let low = 0;
    let high = arr.length - 1;
    setFoundIndex(null);
    setStepInfo("Starting Interpolation Search...");
    setCurrentLine(1);

    while (low <= high && searchValue >= arr[low] && searchValue <= arr[high]) {
      // Prevent division by zero when arr[high] == arr[low]
      if (arr[high] === arr[low]) {
        if (arr[low] === searchValue) {
          setMidIndex(low);
          setFoundIndex(low);
          setHighlight([low]);
          setStepInfo(`Found value ${searchValue} at index ${low}`);
          setCurrentLine(6);
          setIsSearching(false);
          return;
        } else {
          break;
        }
      }
      const pos = Math.floor(low + ((searchValue - arr[low]) * (high - low)) / (arr[high] - arr[low]));
      setMidIndex(pos);
      setHighlight([pos]);
      setStepInfo(`Probing position at index ${pos}, value ${arr[pos]}`);
      setCurrentLine(2);
      await sleep(speed);

      if (arr[pos] === searchValue) {
        setFoundIndex(pos);
        setStepInfo(`Found value ${searchValue} at index ${pos}`);
        setCurrentLine(3);
        setIsSearching(false);
        return;
      }

      if (arr[pos] < searchValue) {
        setStepInfo(`Value at position ${pos} is less than target, searching right side`);
        setCurrentLine(4);
        low = pos + 1;
      } else {
        setStepInfo(`Value at position ${pos} is greater than target, searching left side`);
        setCurrentLine(5);
        high = pos - 1;
      }
      await sleep(speed);
    }
    setStepInfo(`Value ${searchValue} not found in array.`);
    setHighlight([]);
    setMidIndex(null);
    setFoundIndex(null);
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
          placeholder="Enter value"
          className="w-20 p-1 rounded text-white bg-gray-700 placeholder-gray-400"
        />
      </div>
      {/* Controls */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={interpolationSearch}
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
          else if (highlight.includes(idx)) bgClass = "bg-blue-500 text-white";
          return (
            <motion.div
              key={idx}
              animate={{ height: num * 10 }}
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
              {"low = 0; high = arr.length - 1;"}
            </div>
            <div className={currentLine === 2 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"while (low <= high && search >= arr[low] && search <= arr[high]) {"}
            </div>
            <div className={currentLine === 2 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"  pos = low + ((search - arr[low]) * (high - low)) / (arr[high] - arr[low]);"}
            </div>
            <div className={currentLine === 3 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"  if (arr[pos] === search) return pos;"}
            </div>
            <div className={currentLine === 4 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"  else if (arr[pos] < search) low = pos + 1;"}
            </div>
            <div className={currentLine === 5 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"  else high = pos - 1;"}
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

export default function InterpolationSearchInfo() {
  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-900">
      {/* Left Info Panel */}
      <div className="w-full md:w-1/2 p-8 flex flex-col justify-center">
        <h2 className="text-2xl font-extrabold text-teal-400 mb-3">What is Interpolation Search?</h2>
        <p className="mb-4 text-gray-200">
          Interpolation Search is an improved search algorithm based on binary search that estimates the probable position of a target value within a uniformly distributed and sorted array, allowing faster searches than binary search for certain datasets[web:85][web:86][web:88].
        </p>
        <ul className="list-disc ml-5 mb-4 text-gray-300">
          <li>Calculate position using linear interpolation formula based on target and boundary values.</li>
          <li>Probe the computed index and compare the target value.</li>
          <li>Adapt search boundaries based on comparison results.</li>
          <li>Repeat until target is found or search space is exhausted.</li>
        </ul>
        <p className="mb-8 text-gray-300">
          It performs best on uniformly distributed data and can outperform binary search, but on skewed data it may degrade to linear search in the worst case.
        </p>
        <h2 className="text-lg font-bold text-lime-400 mb-3">How Does Interpolation Search Work?</h2>
        <p className="mb-3 text-gray-200">
          Using the target's estimated position via a formula factoring in the target and the values at current low and high indices, interpolation search probes the array. It then narrows the search range by adjusting low or high based on findings and repeats this probing and narrowing process[web:86][web:88].
        </p>
        <pre className="bg-gray-800 rounded p-4 text-xs mb-4 overflow-x-auto text-teal-200">
          {`low = 0; high = arr.length - 1;
while low <= high and search >= arr[low] and search <= arr[high]:
  pos = low + ((search - arr[low]) * (high - low)) / (arr[high] - arr[low])
  if arr[pos] == search:
    return pos
  else if arr[pos] < search:
    low = pos + 1
  else:
    high = pos - 1
return -1`}
        </pre>
        <p className="mb-6 text-gray-300">
          This formula-based approach accelerates search on well-distributed data by estimating likely target location directly rather than inspecting the midpoint as in binary search.
        </p>
        <h2 className="text-lg font-bold text-lime-300 mb-2">Interpolation Search Complexity</h2>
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
              <td className="p-2">O(log log n)</td>
            </tr>
            <tr>
              <td className="p-2">Average</td>
              <td className="p-2">O(log log n)</td>
            </tr>
            <tr>
              <td className="p-2">Worst</td>
              <td className="p-2">O(n) (skewed/non-uniform data)</td>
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
          Interpolation Search is ideal for uniformly distributed data where it can provide superior search times to binary search, but caution is needed with irregular distributions.
        </p>
      </div>
      {/* Right Simulation Panel */}
      <div className="w-full md:w-1/2 bg-gray-900 flex items-center justify-center p-8">
        <InterpolationSearchSimulation />
      </div>
    </div>
  );
}
