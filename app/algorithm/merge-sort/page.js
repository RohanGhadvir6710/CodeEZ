"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";

function MergeSortSimulation() {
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

  async function mergeSort(arr, start = 0, end = arr.length - 1) {
    if (start >= end) return;

    const mid = Math.floor((start + end) / 2);
    setCurrentLine(1);
    setStepInfo(`Dividing array from ${start} to ${mid} and ${mid + 1} to ${end}`);
    await sleep(speed);

    await mergeSort(arr, start, mid);
    await mergeSort(arr, mid + 1, end);

    await merge(arr, start, mid, end);
  }

  async function merge(arr, start, mid, end) {
    let left = arr.slice(start, mid + 1);
    let right = arr.slice(mid + 1, end + 1);

    setCurrentLine(2);
    setStepInfo(`Merging [${left.join(", ")}] and [${right.join(", ")}]`);
    await sleep(speed);

    let i = 0,
      j = 0,
      k = start;

    while (i < left.length && j < right.length) {
      setHighlight([start + i, mid + 1 + j]);
      setStepInfo(`Comparing ${left[i]} and ${right[j]}`);
      setCurrentLine(3);
      await sleep(speed);

      if (left[i] <= right[j]) {
        arr[k] = left[i];
        i++;
      } else {
        arr[k] = right[j];
        j++;
      }
      k++;
      setArray([...arr]);
      await sleep(speed);
    }

    while (i < left.length) {
      arr[k] = left[i];
      i++;
      k++;
      setArray([...arr]);
      await sleep(speed);
    }

    while (j < right.length) {
      arr[k] = right[j];
      j++;
      k++;
      setArray([...arr]);
      await sleep(speed);
    }

    setStepInfo(`Merged section [${start}–${end}]`);
    setHighlight([]);
    setArray([...arr]);
    await sleep(speed);
  }

  const startMergeSort = async () => {
    if (isSorting) return;
    setIsSorting(true);
    let arr = [...array];
    await mergeSort(arr);
    setArray([...arr]);
    setSorted([...Array(arr.length).keys()]);
    setStepInfo("Sorting complete!");
    setIsSorting(false);
    setHighlight([]);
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

      {/* Main Controls */}
      <div className="flex gap-2 mb-4">
        <button
          className="bg-teal-500 px-3 py-1 rounded font-semibold hover:bg-teal-600 disabled:opacity-50"
          onClick={startMergeSort}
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
                  : highlight.includes(idx)
                  ? "bg-yellow-400 text-black"
                  : "bg-teal-700 text-white"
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
              {"function mergeSort(arr) {"}
            </div>
            {"  if (arr.length <= 1) return arr;"}
            <div className={currentLine === 1 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"  let mid = Math.floor(arr.length / 2);"}
            </div>
            {"  let left = mergeSort(arr.slice(0, mid));"}
            {"  let right = mergeSort(arr.slice(mid));"}
            <div className={currentLine === 2 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"  return merge(left, right);"}
            </div>
            {"}"}
            {"\n"}
            {"function merge(left, right) {"}
            <div className={currentLine === 3 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"  while (left[i] <= right[j]) merge them in order;"}
            </div>
            {"}"}
          </code>
        </pre>
      </div>
    </div>
  );
}

export default function MergeSortInfo() {
  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-900">
      {/* Left Info Panel */}
      <div className="w-full md:w-1/2 p-8 flex flex-col justify-center">
        <h2 className="text-2xl font-extrabold text-teal-400 mb-3">What is Merge Sort?</h2>
        <p className="mb-4 text-gray-200">
          Merge Sort is a <span className="text-lime-300 font-semibold">Divide and Conquer</span> algorithm.
          It divides the array into halves, recursively sorts them, and merges them back in order.
        </p>

        <ul className="list-disc ml-5 mb-4 text-gray-300">
          <li>Divide the array into two halves.</li>
          <li>Recursively sort both halves.</li>
          <li>Merge the sorted halves.</li>
        </ul>

        <h2 className="text-lg font-bold text-lime-400 mb-3">How Does Merge Sort Work?</h2>
        <p className="mb-3 text-gray-200">
          The key idea is to break the array down until you have subarrays of size one, then merge them
          while maintaining sorted order.
        </p>

        <pre className="bg-gray-800 rounded p-4 text-xs mb-4 overflow-x-auto text-teal-200">{`function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  let mid = Math.floor(arr.length / 2);
  let left = mergeSort(arr.slice(0, mid));
  let right = mergeSort(arr.slice(mid));
  return merge(left, right);
}

function merge(left, right) {
  let result = [];
  while (left.length && right.length) {
    if (left[0] <= right[0]) result.push(left.shift());
    else result.push(right.shift());
  }
  return [...result, ...left, ...right];
}`}</pre>

        <h2 className="text-lg font-bold text-lime-300 mb-2">Merge Sort Complexity</h2>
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
              <td className="p-2">O(n log n)</td>
            </tr>
            <tr>
              <td className="p-2">Space</td>
              <td className="p-2">O(n)</td>
            </tr>
            <tr>
              <td className="p-2">Stable</td>
              <td className="p-2">Yes ✅</td>
            </tr>
          </tbody>
        </table>
        <p className="text-gray-400 text-xs mt-2">
          Merge Sort is very efficient for large datasets and is a stable sorting algorithm.
        </p>
      </div>

      {/* Right Simulation Panel */}
      <div className="w-full md:w-1/2 bg-gray-900 flex items-center justify-center p-8">
        <MergeSortSimulation />
      </div>
    </div>
  );
}
