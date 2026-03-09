"use client"
import React, { useState } from "react";
import { motion } from "framer-motion";

function ShellSortSimulation() {
  const speedMap = {
    "0.5x": 800,
    "0.75x": 533,
    "1x": 400,
    "1.25x": 320,
    "1.5x": 267
  };

  const [speedLabel, setSpeedLabel] = useState("1x");
  const [speed, setSpeed] = useState(speedMap["1x"]);
  const [array, setArray] = useState([9, 8, 3, 7, 5, 6, 4, 1]);
  const [highlight, setHighlight] = useState([]);
  const [sortedIndices, setSortedIndices] = useState([]);
  const [isSorting, setIsSorting] = useState(false);
  const [stepInfo, setStepInfo] = useState("");
  const [currentLine, setCurrentLine] = useState(null);

  const sleep = (ms) => new Promise(res => setTimeout(res, ms));

  const resetArray = () => {
    if (isSorting) return;
    setArray(Array.from({ length: 8 }, () => Math.floor(Math.random() * 20) + 1));
    setHighlight([]);
    setSortedIndices([]);
    setStepInfo("");
    setCurrentLine(null);
  };

  const shellSort = async () => {
    setIsSorting(true);
    let arr = [...array];
    let n = arr.length;
    let sortedIdxs = [];
    setStepInfo("Starting Shell Sort...");
    setCurrentLine(1);
    await sleep(speed);

    // Start with a big gap, then reduce the gap
    for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
      setStepInfo(`Sorting with gap = ${gap}`);
      setCurrentLine(2);
      await sleep(speed);

      // Do a gapped insertion sort for this gap size
      for (let i = gap; i < n; i++) {
        let temp = arr[i];
        let j = i;
        setHighlight([i]);
        setStepInfo(`Considering element ${temp} at index ${i}`);
        await sleep(speed);

        while (j >= gap && arr[j - gap] > temp) {
          setHighlight([j, j-gap]);
          arr[j] = arr[j - gap];
          setArray([...arr]);
          setStepInfo(`Shifting ${arr[j - gap]} from index ${j-gap} to ${j}`);
          j -= gap;
          await sleep(speed);
        }
        arr[j] = temp;
        setArray([...arr]);
        setSortedIndices([...sortedIdxs]);
        setStepInfo(`Placed element ${temp} at position ${j}`);
        await sleep(speed);
      }
    }
    for (let i = 0; i < n; i++) sortedIdxs.push(i);
    setSortedIndices(sortedIdxs);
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
      {/* Main Controls */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={shellSort}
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
            animate={{ height: num * 15 }}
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
      {/* Step Info */}
      <div className="bg-gray-800 rounded-xl p-3 mb-4 text-teal-200 w-full text-center">
        <span className="font-semibold">Step:</span> {stepInfo}
      </div>
      {/* Code panel with line highlighting */}
      <div className="bg-gray-800 p-3 rounded-xl w-full mb-1 font-mono text-sm text-gray-200 overflow-x-auto">
        <pre>
          <code>
            <div className={currentLine === 1 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"for gap = n/2; gap > 0; gap /= 2 {"}
            </div>
            <div className={currentLine === 2 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"  for i = gap to n-1 {"}
            </div>
            <div className={currentLine === 2 ? "bg-yellow-700/70 p-1 rounded" : ""}>
              {"    temp = arr[i];"}
              <br />
              {"    j = i;"}
              <br />
              {"    while (j >= gap && arr[j - gap] > temp) {"}
              <br />
              {"      arr[j] = arr[j - gap];"}
              <br />
              {"      j -= gap;"}
              <br />
              {"    }"}
              <br />
              {"    arr[j] = temp;"}
              <br />
              {"  }"}
            </div>
            {"}"}
          </code>
        </pre>
      </div>
    </div>
  );
}

export default function ShellSortInfo() {
  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-900">
      {/* Left Info Panel */}
      <div className="w-full md:w-1/2 p-8 flex flex-col justify-center">
        <h2 className="text-2xl font-extrabold text-teal-400 mb-3">What is Shell Sort?</h2>
        <p className="mb-4 text-gray-200">
          Shell Sort is a generalization of Insertion Sort that allows sorting of distant elements to speed up the process. It starts by sorting pairs far apart, progressively reducing the gap between elements compared, finishing with a final insertion sort[web:53][web:55][web:56].
        </p>
        <ul className="list-disc ml-5 mb-4 text-gray-300">
          <li>Begin with a large gap and reduce it each pass.</li>
          <li>Perform gapped insertion sorts for each gap.</li>
          <li>Ends with a gap of 1, which is a standard insertion sort.</li>
        </ul>
        <p className="mb-8 text-gray-300">
          This approach improves efficiency over simple insertion sort by diminishing large amounts of disorder quickly and works well on medium-sized datasets.
        </p>
        <h2 className="text-lg font-bold text-lime-400 mb-3">How Does Shell Sort Work?</h2>
        <p className="mb-3 text-gray-200">
          Shell Sort sorts elements separated by a gap distance, reducing the gap step by step. Each sublist with elements at gap intervals is insertion sorted, reducing disorder until the final pass with gap=1 fully sorts the list[web:53].
        </p>
        <pre className="bg-gray-800 rounded p-4 text-xs mb-4 overflow-x-auto text-teal-200">
          {`for gap = n/2; gap > 0; gap /= 2 {
  for i = gap to n-1 {
    temp = arr[i];
    j = i;
    while (j >= gap && arr[j - gap] > temp) {
      arr[j] = arr[j - gap];
      j -= gap;
    }
    arr[j] = temp;
  }
}`}
        </pre>
        <p className="mb-6 text-gray-300">
          The algorithm's performance depends on gap sequence but often achieves better than quadratic time, with an average time complexity between O(n log n) and O(n^(3/2)).
        </p>
        <h2 className="text-lg font-bold text-lime-300 mb-2">Shell Sort Complexity</h2>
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
              <td className="p-2">O(n log n)[web:53][web:55]</td>
            </tr>
            <tr>
              <td className="p-2">Average</td>
              <td className="p-2">Between O(n log n) and O(n^(3/2))[web:53][web:55]</td>
            </tr>
            <tr>
              <td className="p-2">Worst</td>
              <td className="p-2">O(n²)[web:53][web:55]</td>
            </tr>
            <tr>
              <td className="p-2">Space</td>
              <td className="p-2">O(1)[web:53][web:55]</td>
            </tr>
            <tr>
              <td className="p-2">Stable</td>
              <td className="p-2">No[web:56]</td>
            </tr>
          </tbody>
        </table>
        <p className="text-gray-400 text-xs mt-2">
          Shell Sort is practical and performs well on medium-sized arrays but does not guarantee stable sorting.
        </p>
      </div>
      {/* Right Simulation Panel */}
      <div className="w-full md:w-1/2 bg-gray-900 flex items-center justify-center p-8 overflow-x-auto">
        <ShellSortSimulation />
      </div>
    </div>
  );
}
