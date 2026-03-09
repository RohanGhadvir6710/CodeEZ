"use client"
import React, { useState } from "react";
import { motion } from "framer-motion";

// Insertion Sort helper for sorting buckets
function insertionSort(bucket) {
  for (let i = 1; i < bucket.length; i++) {
    let key = bucket[i];
    let j = i - 1;
    while (j >= 0 && bucket[j] > key) {
      bucket[j + 1] = bucket[j];
      j--;
    }
    bucket[j + 1] = key;
  }
}

function BucketSortSimulation() {
  const speedMap = {
    "0.5x": 800,
    "0.75x": 533,
    "1x": 400,
    "1.25x": 320,
    "1.5x": 267
  };
  const [speedLabel, setSpeedLabel] = useState("1x");
  const [speed, setSpeed] = useState(speedMap["1x"]);
  const [array, setArray] = useState([0.78, 0.17, 0.39, 0.26, 0.72, 0.94, 0.21, 0.12, 0.23, 0.68]);
  const [buckets, setBuckets] = useState([]);
  const [highlight, setHighlight] = useState([]);
  const [sortedIndices, setSortedIndices] = useState([]);
  const [isSorting, setIsSorting] = useState(false);
  const [stepInfo, setStepInfo] = useState("");
  const [currentLine, setCurrentLine] = useState(null);

  const sleep = (ms) => new Promise(res => setTimeout(res, ms));

  const resetArray = () => {
    if (isSorting) return;
    setArray(Array.from({ length: 10 }, () => Math.random()));
    setBuckets([]);
    setHighlight([]);
    setSortedIndices([]);
    setStepInfo("");
    setCurrentLine(null);
  };

  const bucketSort = async () => {
    setIsSorting(true);
    let n = array.length;
    let arr = [...array];
    let newBuckets = Array.from({ length: n }, () => []);
    setStepInfo("Distributing elements into buckets...");
    setCurrentLine(1);
    await sleep(speed);

    // 1. Distribute elements into buckets
    for (let i = 0; i < n; i++) {
      let idx = Math.floor(n * arr[i]);
      newBuckets[idx].push(arr[i]);
      setHighlight([i]);
      setBuckets([...newBuckets]);
      setStepInfo(`Element ${arr[i].toFixed(2)} placed in bucket ${idx}`);
      await sleep(speed);
    }
    setHighlight([]);

    // 2. Sort each bucket using insertion sort
    setStepInfo("Sorting each bucket...");
    setCurrentLine(2);
    for (let i = 0; i < n; i++) {
      insertionSort(newBuckets[i]);
      setBuckets([...newBuckets]);
      setStepInfo(`Sorted bucket ${i}`);
      await sleep(speed);
    }

    // 3. Concatenate buckets into sorted array
    setStepInfo("Concatenating buckets...");
    setCurrentLine(3);
    let sortedArr = [];
    let sortedIdxs = [];
    for (let i = 0; i < n; i++) {
      for (let val of newBuckets[i]) {
        sortedIdxs.push(sortedArr.length);
        sortedArr.push(val);
      }
    }
    setSortedIndices([...sortedIdxs]);
    setArray(sortedArr);
    setBuckets([...newBuckets]);
    setHighlight([]);
    setStepInfo("Sorting complete!");
    setCurrentLine(null);
    setIsSorting(false);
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
        {Object.keys(speedMap).map(label => (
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
          onClick={bucketSort}
          disabled={isSorting}
          className="bg-teal-500 px-3 py-1 rounded font-semibold hover:bg-teal-600 disabled:opacity-50"
        >
          {isSorting ? "Sorting..." : "Start Simulation"}
        </button>
        <button
          onClick={resetArray}
          disabled={isSorting}
          className="bg-blue-500 px-3 py-1 rounded font-semibold hover:bg-blue-600 disabled:opacity-50"
        >
          Reset Array
        </button>
      </div>
      {/* Visualization */}
      <div className="flex gap-2 justify-center items-end mb-4 min-h-40 w-full overflow-x-auto">
        {array.map((num, idx) => (
          <motion.div
            key={idx}
            animate={{ height: num * 300 }}
            className={`w-8 flex items-end justify-center font-bold rounded-t-md shadow-md text-xs
              ${sortedIndices.includes(idx)
                ? "bg-green-400 text-black"
                : highlight.includes(idx)
                ? "bg-yellow-300 text-black"
                : "bg-teal-700"}
            `}
          >
            {num.toFixed(2)}
          </motion.div>
        ))}
      </div>
      {/* Buckets Visualization */}
      <div className="flex flex-wrap gap-1 mb-4 max-w-full justify-center overflow-x-auto">
        {buckets.map((bucket, i) => (
          <div key={i} className="min-w-10 border border-teal-600 rounded p-1 bg-gray-800 flex flex-col items-center text-xs text-teal-300">
            <div className="mb-1">{i}</div>
            {bucket.length === 0 ? (
              <div className="text-gray-700">-</div>
            ) : (
              bucket.map((val, j) => <div key={j} className="text-white">{val.toFixed(2)}</div>)
            )}
          </div>
        ))}
      </div>
      {/* Step Info */}
      <div className="bg-gray-800 rounded-xl p-3 text-teal-200 w-full text-center mb-4">
        <span className="font-semibold">Step:</span> {stepInfo}
      </div>
      {/* Code Panel with Line Highlighting */}
      <div className="bg-gray-800 p-3 rounded-xl w-full font-mono text-sm text-gray-200">
        <pre>
          <code>
            <div className={currentLine === 1 ? "bg-yellow-700/70 rounded p-1" : ""}>
              {"buckets = array of empty lists (one per input element)"}
            </div>
            <div className={currentLine === 2 ? "bg-yellow-700/70 rounded p-1" : ""}>
              {"for each element x in array:"}
            </div>
            <div className={currentLine === 2 ? "bg-yellow-700/70 rounded p-1" : ""}>
              {"  place x in bucket[int(n*x)]"}
            </div>
            <div className={currentLine === 3 ? "bg-yellow-700/70 rounded p-1" : ""}>
              {"for each bucket:"}
            </div>
            <div className={currentLine === 3 ? "bg-yellow-700/70 rounded p-1" : ""}>
              {"  sort bucket (Insertion Sort)"}
            </div>
            <div className={currentLine === 4 ? "bg-yellow-700/70 rounded p-1" : ""}>
              {"concatenate buckets into array"}
            </div>
          </code>
        </pre>
      </div>
    </div>
  );
}

export default function BucketSortInfo() {
  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-900">
      {/* Left Info Panel */}
      <div className="w-full md:w-1/2 p-8 flex flex-col justify-center">
        <h2 className="text-2xl font-extrabold text-teal-400 mb-3">What is Bucket Sort?</h2>
        <p className="mb-4 text-gray-200">
          Bucket Sort is a sorting algorithm that distributes elements into several buckets, sorts each bucket individually (usually using insertion sort), and then concatenates all buckets to produce the sorted array[web:44][web:42][web:45].
        </p>
        <ul className="list-disc ml-5 mb-4 text-gray-300">
          <li>Divide the range of elements into buckets.</li>
          <li>Distribute elements to appropriate buckets based on a normalized scale.</li>
          <li>Sort each bucket individually with a stable algorithm like insertion sort.</li>
          <li>Combine sorted buckets to get the fully sorted array.</li>
        </ul>
        <p className="mb-8 text-gray-300">
          It works especially well when input elements are uniformly distributed over a range and offers good average performance, with stability depending on the chosen bucket sorting method[web:44][web:46].
        </p>
        <h2 className="text-lg font-bold text-lime-400 mb-3">How Does Bucket Sort Work?</h2>
        <p className="mb-3 text-gray-200">
          The algorithm maps each element into a bucket by multiplying its value by the number of buckets (usually the array length), then sorts values in each bucket and concatenates them. The distribution ensures a balanced load and efficient sorting within buckets[web:42][web:44][web:45].
        </p>
        <pre className="bg-gray-800 rounded p-4 text-xs mb-4 overflow-x-auto text-teal-200">
          {`buckets = array of empty lists (one per input element)
for each element x in array:
  place x in bucket[int(n * x)]
for each bucket:
  sort bucket (Insertion Sort)
concatenate buckets into array`}
        </pre>
        <p className="mb-6 text-gray-300">
          Bucket Sort is often used for data in the range [0,1) but can be adapted to other ranges by appropriate normalization.
        </p>
        <h2 className="text-lg font-bold text-lime-300 mb-2">Bucket Sort Complexity</h2>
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
              <td className="p-2">O(n + k) where k is number of buckets[web:44][web:45]</td>
            </tr>
            <tr>
              <td className="p-2">Average</td>
              <td className="p-2">O(n + k) average if input uniformly distributed[web:44][web:42]</td>
            </tr>
            <tr>
              <td className="p-2">Worst</td>
              <td className="p-2">O(n²) if all elements land in one bucket[web:44]</td>
            </tr>
            <tr>
              <td className="p-2">Space</td>
              <td className="p-2">O(n + k)[web:44][web:45]</td>
            </tr>
            <tr>
              <td className="p-2">Stable</td>
              <td className="p-2">Yes, if stable sorting used within buckets[web:44][web:42]</td>
            </tr>
          </tbody>
        </table>
        <p className="text-gray-400 text-xs mt-2">
          Bucket Sort is effective with floating point and uniformly distributed data where intermediate bucket sorting can leverage stable algorithms to maintain order.
        </p>
      </div>
      {/* Right Simulation Panel */}
      <div className="w-full md:w-1/2 bg-gray-900 flex items-center justify-center p-8 overflow-x-auto">
        <BucketSortSimulation />
      </div>
    </div>
  );
}
