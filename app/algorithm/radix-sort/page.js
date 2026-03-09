"use client"
import React, { useState } from "react";
import { motion } from "framer-motion";

// Helper functions
function getDigit(num, place) {
  return Math.floor(Math.abs(num) / Math.pow(10, place)) % 10;
}

function digitCount(num) {
  if (num === 0) return 1;
  return Math.floor(Math.log10(Math.abs(num))) + 1;
}

function mostDigits(arr) {
  let maxDigits = 0;
  for (let num of arr) {
    maxDigits = Math.max(maxDigits, digitCount(num));
  }
  return maxDigits;
}

function RadixSortSimulation() {
  const speedMap = {
    "0.5x": 800,
    "0.75x": 533,
    "1x": 400,
    "1.25x": 320,
    "1.5x": 267
  };

  const [speedLabel, setSpeedLabel] = useState("1x");
  const [speed, setSpeed] = useState(speedMap[speedLabel]);
  const [array, setArray] = useState([170, 45, 75, 90, 802, 24, 2, 66]);
  const [highlight, setHighlight] = useState([]);
  const [stepInfo, setStepInfo] = useState("");
  const [currentLine, setCurrentLine] = useState(null);
  const [isSorting, setIsSorting] = useState(false);
  const [buckets, setBuckets] = useState(Array(10).fill([]));
  const [sortedIndices, setSortedIndices] = useState([]);

  const sleep = (ms) => new Promise(res => setTimeout(res, ms));

  const resetArray = () => {
    if (isSorting) return;
    setArray(Array.from({ length: 8 }, () => Math.floor(Math.random() * 900) + 1));
    setHighlight([]);
    setSortedIndices([]);
    setBuckets(Array(10).fill([]));
    setStepInfo("");
    setCurrentLine(null);
  };

  const radixSort = async () => {
    setIsSorting(true);
    let arr = [...array];
    let maxDigitCount = mostDigits(arr);
    setStepInfo(`Maximum digits in array: ${maxDigitCount}`);
    setCurrentLine(1);
    await sleep(speed);

    for (let k = 0; k < maxDigitCount; k++) {
      // Create empty buckets for this pass
      let newBuckets = Array.from({ length: 10 }, () => []);
      setBuckets(newBuckets);
      setStepInfo(`Distributing elements by digit at place ${k}`);
      setCurrentLine(2);
      await sleep(speed);

      // Place elements into buckets by current digit
      for (let i = 0; i < arr.length; i++) {
        let digit = getDigit(arr[i], k);
        newBuckets[digit].push(arr[i]);
        setHighlight([i]);
        setBuckets([...newBuckets]);
        setStepInfo(`Placed ${arr[i]} in bucket ${digit}`);
        await sleep(speed);
      }
      setHighlight([]);

      // Flatten buckets back into arr
      let idx = 0;
      let sortedIdxs = [];
      for (let b = 0; b < newBuckets.length; b++) {
        for (let val of newBuckets[b]) {
          arr[idx] = val;
          sortedIdxs.push(idx);
          idx++;
        }
      }
      setSortedIndices([...sortedIdxs]);
      setArray([...arr]);
      setBuckets([...newBuckets]);
      setStepInfo(`After collecting buckets for digit place ${k}`);
      setCurrentLine(3);
      await sleep(speed);
    }
    setStepInfo("Sorting complete!");
    setCurrentLine(null);
    setIsSorting(false);
    setHighlight([]);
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
          className="bg-teal-500 px-3 py-1 rounded font-semibold hover:bg-teal-600 disabled:opacity-50"
          onClick={radixSort}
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
            animate={{ height: num * 0.8 }}
            className={`w-10 flex items-end justify-center font-bold rounded-t-md shadow-md
              ${sortedIndices.includes(idx)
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
      {/* Buckets Visualization */}
      <div className="flex justify-center gap-1 flex-wrap mb-4 w-full max-w-md">
        {buckets.map((bucket, idx) => (
          <div key={idx} className="flex flex-col items-center border border-teal-700 rounded p-1 w-10 min-h-10">
            <div className="text-teal-300 text-xs">[{idx}]</div>
            {bucket.map((val, i) => (
              <div key={i} className="text-gray-200 text-sm">{val}</div>
            ))}
          </div>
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
              {"maxDigitCount = mostDigits(arr);"}
            </div>
            <div className={currentLine === 2 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"for (let k = 0; k < maxDigitCount; k++) {"}
            </div>
            <div className={currentLine === 3 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"  // Create buckets and distribute elements by kth digit"}
            </div>
            <div className={currentLine === 3 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"  // Collect back into array"}
            </div>
            {"}"}
          </code>
        </pre>
      </div>
    </div>
  );
}

export default function RadixSortInfo() {
  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-900">
      {/* Left Info Panel */}
      <div className="w-full md:w-1/2 p-8 flex flex-col justify-center">
        <h2 className="text-2xl font-extrabold text-teal-400 mb-3">What is Radix Sort?</h2>
        <p className="mb-4 text-gray-200">
          Radix Sort is a non-comparative sorting algorithm that sorts integers by processing digits from least significant to most significant, grouping numbers into buckets by each digit to build the sorted list[web:31][web:34][web:35].
        </p>
        <ul className="list-disc ml-5 mb-4 text-gray-300">
          <li>Determine the maximum number of digits (maxDigitCount).</li>
          <li>For each digit place from least to most significant, distribute numbers into buckets based on the current digit.</li>
          <li>Collect numbers back from buckets to build the partially sorted array.</li>
          <li>Repeat until all digit places are processed.</li>
        </ul>
        <p className="mb-8 text-gray-300">
          Radix Sort is stable and efficient for integer sorting and is especially useful for large numbers with fixed digit widths, but requires extra space for buckets[web:31][web:34][web:35].
        </p>
        <h2 className="text-lg font-bold text-lime-400 mb-3">How Does Radix Sort Work?</h2>
        <p className="mb-3 text-gray-200">
          By examining digits from right to left, Radix Sort groups elements into buckets according to the digit value at each placement. After distributing all elements by a digit, it recombines them in order before moving to the next more significant digit[web:31][web:34].
        </p>
        <pre className="bg-gray-800 rounded p-4 text-xs mb-4 overflow-x-auto text-teal-200">
          {`maxDigitCount = mostDigits(arr);
for (let k = 0; k < maxDigitCount; k++) {
  // distribute elements into buckets by kth digit
  // collect elements back to array
}`}
        </pre>
        <p className="mb-6 text-gray-300">
          The process ensures the whole list is sorted after all digit places are processed, with intermediate stages showing incremental ordering.
        </p>
        <h2 className="text-lg font-bold text-lime-300 mb-2">Radix Sort Complexity</h2>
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
              <td className="p-2">O(n × k) where k is number of digits[web:31][web:34]</td>
            </tr>
            <tr>
              <td className="p-2">Average</td>
              <td className="p-2">O(n × k)[web:31][web:34]</td>
            </tr>
            <tr>
              <td className="p-2">Worst</td>
              <td className="p-2">O(n × k)[web:31][web:34]</td>
            </tr>
            <tr>
              <td className="p-2">Space</td>
              <td className="p-2">O(n + k)[web:31][web:34]</td>
            </tr>
            <tr>
              <td className="p-2">Stable</td>
              <td className="p-2">Yes[web:31][web:35]</td>
            </tr>
          </tbody>
        </table>
        <p className="text-gray-400 text-xs mt-2">
          Radix Sort excels at sorting large batches of fixed-length integers but requires additional memory for bucket storage.
        </p>
      </div>
      {/* Right Simulation Panel */}
      <div className="w-full md:w-1/2 bg-gray-900 flex items-center justify-center p-8">
        <RadixSortSimulation />
      </div>
    </div>
  );
}
