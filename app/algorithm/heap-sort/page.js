"use client"
import React, { useState } from "react";
import { motion } from "framer-motion";

// Heapify helper
async function heapify(arr, n, i, delay, highlightFn, stepFn, sortedFn, sortedIndices) {
  let largest = i;
  let left = 2 * i + 1;
  let right = 2 * i + 2;

  highlightFn([i, left, right].filter(idx => idx < n));
  stepFn(`Heapifying subtree at index ${i}`);
  await new Promise(res => setTimeout(res, delay));

  if (left < n && arr[left] > arr[largest]) largest = left;
  if (right < n && arr[right] > arr[largest]) largest = right;

  if (largest !== i) {
    [arr[i], arr[largest]] = [arr[largest], arr[i]];
    stepFn(`Swapped ${arr[i]} and ${arr[largest]}`);
    await new Promise(res => setTimeout(res, delay));
    await heapify(arr, n, largest, delay, highlightFn, stepFn, sortedFn, sortedIndices);
  }
}

function HeapSortSimulation() {
  const speedMap = {
    "0.5x": 800,
    "0.75x": 533,
    "1x": 400,
    "1.25x": 320,
    "1.5x": 267
  };
  const [speedLabel, setSpeedLabel] = useState("1x");
  const [speed, setSpeed] = useState(speedMap["1x"]);
  const [array, setArray] = useState([70, 40, 15, 85, 30, 60]);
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

  const heapSort = async () => {
    setIsSorting(true);
    let arr = [...array];
    let n = arr.length;
    let sortedIndices = [];
    setStepInfo("Building max heap...");
    setCurrentLine(1);

    // Build max heap
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
      setCurrentLine(2);
      await heapify(arr, n, i, speed, setHighlight, setStepInfo, setSorted, sortedIndices);
      setArray([...arr]);
      await sleep(speed);
    }

    // Sorting
    for (let i = n - 1; i > 0; i--) {
      setHighlight([0, i]);
      setStepInfo(`Swapping root ${arr[0]} with ${arr[i]}`);
      setCurrentLine(3);
      [arr[0], arr[i]] = [arr[i], arr[0]];
      sortedIndices.push(i);
      setArray([...arr]);
      setSorted([...sortedIndices]);
      await sleep(speed);

      setStepInfo(`Heapifying reduced heap`);
      setCurrentLine(4);
      await heapify(arr, i, 0, speed, setHighlight, setStepInfo, setSorted, sortedIndices);
      setArray([...arr]);
      await sleep(speed);
    }
    sortedIndices.push(0);
    setSorted([...sortedIndices]);
    setHighlight([]);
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
      {/* Main controls */}
      <div className="flex gap-2 mb-4">
        <button
          className="bg-teal-500 px-3 py-1 rounded font-semibold hover:bg-teal-600 disabled:opacity-50"
          onClick={heapSort}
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
              {"for (i = n/2 - 1; i >= 0; i--)\n  heapify(arr, n, i);"}
            </div>
            <div className={currentLine === 2 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"// Main heap sort loop"}
            </div>
            <div className={currentLine === 3 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"for (i = n-1; i > 0; i--) {"}
            </div>
            <div className={currentLine === 4 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"  swap(arr[0], arr[i]);"}
              {"  heapify(arr, i, 0);"}
            </div>
            {"}"}
          </code>
        </pre>
      </div>
    </div>
  );
}

export default function HeapSortInfo() {
  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-900">
      {/* Left Info Panel */}
      <div className="w-full md:w-1/2 p-8 flex flex-col justify-center">
        <h2 className="text-2xl font-extrabold text-teal-400 mb-3">What is Heap Sort?</h2>
        <p className="mb-4 text-gray-200">
          Heap Sort is an efficient algorithm that arranges numbers by turning the array into a binary heap and repeatedly removing the largest element to build the sorted array[web:2][web:3][web:6][web:8].
        </p>
        <ul className="list-disc ml-5 mb-4 text-gray-300">
          <li>Build a max heap from the array.</li>
          <li>Swap the root with the last element.</li>
          <li>Restore the heap and repeat until sorted.</li>
        </ul>
        <p className="mb-8 text-gray-300">
          Heap Sort is faster for large lists and always uses O(n log n) time, but is not stable and can be less cache-efficient than other sorts like Quick Sort[web:3][web:6][web:7][web:11].
        </p>
        <h2 className="text-lg font-bold text-lime-400 mb-3">How Does Heap Sort Work?</h2>
        <p className="mb-3 text-gray-200">
          Heap Sort first builds a max heap so that the largest value is at the root. It then swaps this root with the end of the array, shrinks the heap, and restores the heap property repeatedly. Each swap puts one value into its correct sorted position at the end[web:8][web:10].
        </p>
        <pre className="bg-gray-800 rounded p-4 text-xs mb-4 overflow-x-auto text-teal-200">{`for (i = n/2 - 1; i >= 0; i--)
  heapify(arr, n, i);

for (i = n-1; i > 0; i--) {
  swap arr[0] and arr[i];
  heapify(arr, i, 0);
}`}</pre>
        <p className="mb-6 text-gray-300">
          Heap Sort operates in-place, so it only uses constant extra space, but does not preserve duplicate order.
        </p>
        <h2 className="text-lg font-bold text-lime-300 mb-2">Heap Sort Complexity</h2>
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
              <td className="p-2">O(n log n)[web:3][web:7]</td>
            </tr>
            <tr>
              <td className="p-2">Average</td>
              <td className="p-2">O(n log n)[web:3][web:7]</td>
            </tr>
            <tr>
              <td className="p-2">Worst</td>
              <td className="p-2">O(n log n)[web:3][web:11]</td>
            </tr>
            <tr>
              <td className="p-2">Space</td>
              <td className="p-2">O(1) (in-place)[web:3][web:7][web:19]</td>
            </tr>
            <tr>
              <td className="p-2">Stable</td>
              <td className="p-2">No[web:3][web:7]</td>
            </tr>
          </tbody>
        </table>
        <p className="text-gray-400 text-xs mt-2">
          For huge datasets, Heap Sort provides steady performance but lacks stability compared to Merge Sort.
        </p>
      </div>

      {/* Right Simulation Panel */}
      <div className="w-full md:w-1/2 bg-gray-900 flex items-center justify-center p-8">
        <HeapSortSimulation />
      </div>
    </div>
  );
}
