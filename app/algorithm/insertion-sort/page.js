"use client";
import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";

function InsertionSortSimulation() {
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
  const [sorted, setSorted] = useState([]);
  const [stepInfo, setStepInfo] = useState("");
  const [currentLine, setCurrentLine] = useState(null);
  const [isSorting, setIsSorting] = useState(false);

  const sleep = (ms) => new Promise((res) => setTimeout(res, ms));

  const resetArray = () => {
    if (isSorting) return;
    setArray(Array.from({ length: 6 }, () => Math.floor(Math.random() * 90) + 10));
    setHighlight([]);
    setSorted([]);
    setStepInfo("");
    setCurrentLine(null);
  };

  const insertionSort = async () => {
    setIsSorting(true);
    let arr = [...array];
    let sortedIndices = [];

    for (let i = 1; i < arr.length; i++) {
      let key = arr[i];
      let j = i - 1;
      setStepInfo(`Picked ${key} for insertion.`);
      setCurrentLine(1);
      await sleep(speed);

      while (j >= 0 && arr[j] > key) {
        setHighlight([j, j + 1]);
        setStepInfo(`Shifting ${arr[j]} right as it's greater than ${key}.`);
        setCurrentLine(2);
        arr[j + 1] = arr[j];
        setArray([...arr]);
        await sleep(speed);
        j--;
      }

      arr[j + 1] = key;
      setArray([...arr]);
      setHighlight([j + 1]);
      setStepInfo(`Inserted ${key} at correct position.`);
      setCurrentLine(3);
      await sleep(speed);

      sortedIndices = Array.from({ length: i + 1 }, (_, k) => k);
      setSorted([...sortedIndices]);
    }

    setStepInfo("✅ Sorting complete!");
    setHighlight([]);
    setSorted(Array.from({ length: array.length }, (_, i) => i));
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
        <span className="text-lime-300 font-bold">Simulation Speed:</span>
        {Object.keys(speedMap).map((label) => (
          <button
            key={label}
            onClick={() => handleSpeedChange(label)}
            disabled={isSorting}
            className={`px-2 py-1 rounded font-semibold border border-lime-500 ml-1
              ${speedLabel === label ? "bg-lime-600 text-white" : "bg-lime-900 text-lime-200"}
              ${isSorting ? "opacity-50" : "hover:bg-lime-700"}`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Main Controls */}
      <div className="flex gap-2 mb-4">
        <button
          className="bg-lime-500 px-3 py-1 rounded font-semibold hover:bg-lime-600 disabled:opacity-50"
          onClick={insertionSort}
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
                  ? "bg-yellow-300 text-black"
                  : "bg-lime-700"
              }`}
          >
            {num}
          </motion.div>
        ))}
      </div>

      {/* Step Info */}
      <div className="bg-gray-800 rounded-xl p-3 mb-4 text-lime-200 w-full text-center">
        <span className="font-semibold">Step:</span> {stepInfo}
      </div>

      {/* Code Panel */}
      <div className="bg-gray-800 p-3 rounded-xl w-full mb-1 font-mono text-sm text-gray-200">
        <pre>
          <code>
            <div className={currentLine === 1 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"for (i = 1; i < n; i++) {"}
            </div>
            <div className={currentLine === 2 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"  key = arr[i]; j = i - 1;"}
            </div>
            <div className={currentLine === 2 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"  while (j >= 0 && arr[j] > key) {"}
            </div>
            {"    arr[j + 1] = arr[j]; j--; "}
            <div className={currentLine === 3 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"  }"}
            </div>
            <div className={currentLine === 3 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"  arr[j + 1] = key;"}
            </div>
            {"}"}
          </code>
        </pre>
      </div>
    </div>
  );
}

export default function InsertionSortInfo() {
  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-900">
      {/* Left Info Panel */}
      <div className="w-full md:w-1/2 p-8 flex flex-col justify-center">
        <h2 className="text-2xl font-extrabold text-lime-400 mb-3">What is Insertion Sort?</h2>
        <p className="mb-4 text-gray-200">
          Insertion Sort works the same way you sort playing cards in your hands.
          It builds the sorted array one element at a time by comparing and inserting
          the current element at its correct position.
        </p>

        <ul className="list-disc ml-5 mb-4 text-gray-300">
          <li>Start from the second element (key).</li>
          <li>Compare it with elements before it.</li>
          <li>Shift elements greater than key to the right.</li>
          <li>Insert key at correct position.</li>
        </ul>

        <h2 className="text-lg font-bold text-teal-400 mb-3">How Does Insertion Sort Work?</h2>
        <pre className="bg-gray-800 rounded p-4 text-xs mb-4 overflow-x-auto text-lime-200">{`for (i = 1; i < n; i++) {
  key = arr[i];
  j = i - 1;
  while (j >= 0 && arr[j] > key) {
    arr[j + 1] = arr[j];
    j--;
  }
  arr[j + 1] = key;
}`}</pre>

        <h2 className="text-lg font-bold text-teal-300 mb-2">Insertion Sort Complexity</h2>
        <table className="bg-gray-800 rounded w-full mb-2 text-sm text-gray-200">
          <thead>
            <tr className="text-lime-300">
              <th className="p-2 text-left">Case</th>
              <th className="p-2 text-left">Time Complexity</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="p-2">Best</td>
              <td className="p-2">O(n)</td>
            </tr>
            <tr>
              <td className="p-2">Average</td>
              <td className="p-2">O(n²)</td>
            </tr>
            <tr>
              <td className="p-2">Worst</td>
              <td className="p-2">O(n²)</td>
            </tr>
            <tr>
              <td className="p-2">Space</td>
              <td className="p-2">O(1)</td>
            </tr>
            <tr>
              <td className="p-2">Stable</td>
              <td className="p-2">Yes ✅</td>
            </tr>
          </tbody>
        </table>

        <p className="text-gray-400 text-xs mt-2">
          Insertion Sort is efficient for small datasets and nearly sorted arrays.
        </p>
      </div>

      {/* Right Simulation Panel */}
      <div className="w-full md:w-1/2 bg-gray-900 flex items-center justify-center p-8">
        <InsertionSortSimulation />
      </div>
    </div>
  );
}
