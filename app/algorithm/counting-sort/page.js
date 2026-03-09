"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";

function CountingSortSimulation() {
  const speedMap = {
    "0.5x": 800,
    "0.75x": 533,
    "1x": 400,
    "1.25x": 320,
    "1.5x": 267
  };

  const [speedLabel, setSpeedLabel] = useState("1x");
  const [speed, setSpeed] = useState(speedMap[speedLabel]);
  const [array, setArray] = useState([4, 2, 2, 8, 3, 3, 1]);
  const [highlight, setHighlight] = useState([]);
  const [countArray, setCountArray] = useState([]);
  const [sorted, setSorted] = useState([]);
  const [isSorting, setIsSorting] = useState(false);
  const [stepInfo, setStepInfo] = useState("");
  const [currentLine, setCurrentLine] = useState(null);

  const sleep = (ms) => new Promise((res) => setTimeout(res, ms));

  const resetArray = () => {
    if (isSorting) return;
    setArray(Array.from({ length: 7 }, () => Math.floor(Math.random() * 10)));
    setHighlight([]);
    setCountArray([]);
    setSorted([]);
    setStepInfo("");
    setCurrentLine(null);
  };

  const countingSort = async () => {
    setIsSorting(true);
    let arr = [...array];
    const max = Math.max(...arr);
    let count = Array(max + 1).fill(0);

    // Counting occurrences
    for (let i = 0; i < arr.length; i++) {
      count[arr[i]] += 1;
      setCountArray([...count]);
      setHighlight([i]);
      setStepInfo(`Counting occurrence of ${arr[i]}`);
      setCurrentLine(2);
      await sleep(speed);
    }

    // Reconstruct sorted array
    let sortedArr = [];
    for (let num = 0; num < count.length; num++) {
      while (count[num] > 0) {
        sortedArr.push(num);
        count[num]--;
        setArray([...sortedArr, ...arr.slice(sortedArr.length)]);
        setCountArray([...count]);
        setHighlight([sortedArr.length - 1]);
        setStepInfo(`Placing ${num} into sorted array`);
        setCurrentLine(3);
        await sleep(speed);
      }
    }

    setHighlight([]);
    setSorted([...Array(arr.length).keys()]);
    setStepInfo("Sorting complete!");
    setCurrentLine(null);
    setIsSorting(false);
  };

  const handleSpeedChange = (label) => {
    setSpeedLabel(label);
    setSpeed(speedMap[label]);
  };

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

      {/* Main Controls */}
      <div className="flex gap-2 mb-4">
        <button
          className="bg-teal-500 px-3 py-1 rounded font-semibold hover:bg-teal-600 disabled:opacity-50"
          onClick={countingSort}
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

      {/* Array Visualization */}
      <div className="flex gap-2 justify-center items-end mb-4 min-h-40">
        {array.map((num, idx) => (
          <motion.div
            key={idx}
            animate={{ height: num * 20 }}
            className={`w-10 flex items-end justify-center font-bold rounded-t-md shadow-md
              ${sorted.includes(idx)
                ? "bg-green-400 text-black"
                : highlight.includes(idx)
                ? "bg-yellow-300 text-black"
                : "bg-teal-700"}`}
          >
            {num}
          </motion.div>
        ))}
      </div>

      {/* Count Array Visualization */}
      {countArray.length > 0 && (
        <div className="flex gap-2 justify-center items-end mb-4 min-h-20">
          {countArray.map((cnt, idx) => (
            <motion.div
              key={idx}
              animate={{ height: cnt * 20 }}
              className="w-10 flex items-end justify-center font-bold rounded-t-md shadow-md bg-orange-400 text-black"
            >
              {cnt}
            </motion.div>
          ))}
        </div>
      )}

      {/* Step Info */}
      <div className="bg-gray-800 rounded-xl p-3 mb-4 text-teal-200 w-full text-center">
        <span className="font-semibold">Step:</span> {stepInfo}
      </div>

      {/* Code Panel */}
      <div className="bg-gray-800 p-3 rounded-xl w-full mb-1 font-mono text-sm text-gray-200">
        <pre>
          <code>
            <div className={currentLine === 2 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"// Counting occurrences"}
            </div>
            <div className={currentLine === 2 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"count[arr[i]]++;"}
            </div>
            <div className={currentLine === 3 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"// Reconstruct sorted array using count array"}
            </div>
            <div className={currentLine === 3 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"place each number according to count"}
            </div>
          </code>
        </pre>
      </div>
    </div>
  );
}

export default function CountingSortInfo() {
  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-900">
      {/* Left Info Panel */}
      <div className="w-full md:w-1/2 p-8 flex flex-col justify-center pt-0">
        <h2 className="text-2xl font-extrabold text-teal-400 mb-3">What is Counting Sort?</h2>
        <p className="mb-4 text-gray-200">
          Counting Sort counts how many times each number occurs in the array and places them in order. It’s perfect for small ranges of integers.
        </p>
        <ul className="list-disc ml-5 mb-4 text-gray-300">
          <li>Count occurrences of each number.</li>
          <li>Reconstruct the array based on counts.</li>
          <li>Non-comparative, unlike Bubble or Quick Sort.</li>
        </ul>
        <p className="mb-8 text-gray-300">
          Very fast for small integer ranges but uses extra space for the count array.
        </p>
        <h2 className="text-lg font-bold text-lime-400 mb-3">Counting Sort Complexity</h2>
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
              <td className="p-2">O(n + k)</td>
            </tr>
            <tr>
              <td className="p-2">Average</td>
              <td className="p-2">O(n + k)</td>
            </tr>
            <tr>
              <td className="p-2">Worst</td>
              <td className="p-2">O(n + k)</td>
            </tr>
            <tr>
              <td className="p-2">Space</td>
              <td className="p-2">O(k) extra space</td>
            </tr>
            <tr>
              <td className="p-2">Stable</td>
              <td className="p-2">Yes</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Right Simulation Panel */}
      <div className="w-full md:w-1/2 bg-gray-900 flex items-center justify-center p-8 pt-0">
        <CountingSortSimulation />
      </div>
    </div>
  );
}
