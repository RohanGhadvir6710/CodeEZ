"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";

function QuickSortSimulation() {
  const speedMap = {
    "0.5x": 800,
    "0.75x": 533,
    "1x": 400,
    "1.25x": 320,
    "1.5x": 267,
  };
  const [speedLabel, setSpeedLabel] = useState("1x");
  const [speed, setSpeed] = useState(speedMap[speedLabel]);
  const [array, setArray] = useState([40, 25, 60, 10, 80, 30]);
  const [highlight, setHighlight] = useState([]);
  const [pivotIndex, setPivotIndex] = useState(null);
  const [sorted, setSorted] = useState([]);
  const [isSorting, setIsSorting] = useState(false);
  const [stepInfo, setStepInfo] = useState("");
  const [currentLine, setCurrentLine] = useState(null);

  const sleep = (ms) => new Promise((res) => setTimeout(res, ms));

  const resetArray = () => {
    if (isSorting) return;
    setArray(Array.from({ length: 6 }, () => Math.floor(Math.random() * 90) + 10));
    setHighlight([]);
    setPivotIndex(null);
    setSorted([]);
    setStepInfo("");
    setCurrentLine(null);
  };

  async function quickSort(arr, low, high) {
    if (low < high) {
      setCurrentLine(1);
      setStepInfo(`Partitioning between index ${low} and ${high}`);
      const pi = await partition(arr, low, high);
      await quickSort(arr, low, pi - 1);
      await quickSort(arr, pi + 1, high);
    } else if (low === high) {
      setSorted((prev) => [...prev, low]);
    }
  }

  async function partition(arr, low, high) {
    let pivot = arr[high];
    setPivotIndex(high);
    setStepInfo(`Pivot selected: ${pivot}`);
    setCurrentLine(2);
    await sleep(speed);

    let i = low - 1;
    for (let j = low; j < high; j++) {
      setHighlight([j]);
      setStepInfo(`Comparing ${arr[j]} with pivot ${pivot}`);
      setCurrentLine(3);
      await sleep(speed);

      if (arr[j] < pivot) {
        i++;
        [arr[i], arr[j]] = [arr[j], arr[i]];
        setArray([...arr]);
        setStepInfo(`Swapped ${arr[i]} and ${arr[j]}`);
        setCurrentLine(4);
        await sleep(speed);
      }
    }
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    setArray([...arr]);
    setStepInfo(`Placed pivot ${pivot} at correct position`);
    setCurrentLine(5);
    await sleep(speed);
    setSorted((prev) => [...prev, i + 1]);
    return i + 1;
  }

  const startQuickSort = async () => {
    if (isSorting) return;
    setIsSorting(true);
    let arr = [...array];
    await quickSort(arr, 0, arr.length - 1);
    setHighlight([]);
    setPivotIndex(null);
    setIsSorting(false);
    setStepInfo("Sorting complete!");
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

      {/* Controls */}
      <div className="flex gap-2 mb-4">
        <button
          className="bg-teal-500 px-3 py-1 rounded font-semibold hover:bg-teal-600 disabled:opacity-50"
          onClick={startQuickSort}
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
                  : pivotIndex === idx
                  ? "bg-red-400 text-black"
                  : highlight.includes(idx)
                  ? "bg-yellow-300 text-black"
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
              {"function quickSort(arr, low, high) {"}
            </div>
            <div className={currentLine === 1 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"  if (low < high) {"}
            </div>
            <div className={currentLine === 2 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"    let pi = partition(arr, low, high);"}
            </div>
            <div className={currentLine === 3 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"    quickSort(arr, low, pi - 1);"}
            </div>
            <div className={currentLine === 3 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"    quickSort(arr, pi + 1, high);"}
            </div>
            {"  }"}
            {"}"}
          </code>
        </pre>
      </div>
    </div>
  );
}

export default function QuickSortInfo() {
  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-900">
      {/* Left Info Panel */}
      <div className="w-full md:w-1/2 p-8 flex flex-col justify-center">
        <h2 className="text-2xl font-extrabold text-teal-400 mb-3">What is Quick Sort?</h2>
        <p className="mb-4 text-gray-200">
          Quick Sort is a highly efficient sorting algorithm that uses a divide-and-conquer approach.
          It picks a pivot element, partitions the array into two halves — values smaller than the
          pivot go to the left, larger ones go to the right — and then recursively sorts those halves.
        </p>
        <ul className="list-disc ml-5 mb-4 text-gray-300">
          <li>Select a pivot element.</li>
          <li>Partition the array around the pivot.</li>
          <li>Recursively apply the same logic to subarrays.</li>
        </ul>
        <h2 className="text-lg font-bold text-lime-400 mb-3">Step-by-Step Explanation</h2>
        <p className="mb-3 text-gray-200">
          1️⃣ Choose a pivot (usually the last element).  
          2️⃣ Move all smaller elements to the left and larger ones to the right.  
          3️⃣ The pivot is now in its correct place.  
          4️⃣ Recursively sort both halves.
        </p>
        <pre className="bg-gray-800 rounded p-4 text-xs mb-4 overflow-x-auto text-teal-200">{`function quickSort(arr, low, high) {
  if (low < high) {
    let pi = partition(arr, low, high);
    quickSort(arr, low, pi - 1);
    quickSort(arr, pi + 1, high);
  }
}`}</pre>

        <h2 className="text-lg font-bold text-lime-300 mb-2">Quick Sort Complexity</h2>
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
              <td className="p-2">O(n log n)</td>
            </tr>
            <tr>
              <td className="p-2">Average</td>
              <td className="p-2">O(n log n)</td>
            </tr>
            <tr>
              <td className="p-2">Worst</td>
              <td className="p-2">O(n²)</td>
            </tr>
            <tr>
              <td className="p-2">Space</td>
              <td className="p-2">O(log n)</td>
            </tr>
            <tr>
              <td className="p-2">Stable</td>
              <td className="p-2">No</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Right Simulation Panel */}
      <div className="w-full md:w-1/2 bg-gray-900 flex items-center justify-center p-8">
        <QuickSortSimulation />
      </div>
    </div>
  );
}
