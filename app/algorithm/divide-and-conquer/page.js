"use client"
import React, { useState, useEffect, useRef } from "react";

function* mergeSortGen(arr) {
  if (arr.length <= 1) {
    yield { type: "base", array: [...arr] };
    return arr;
  }
  const mid = Math.floor(arr.length / 2);
  const left = yield* mergeSortGen(arr.slice(0, mid));
  const right = yield* mergeSortGen(arr.slice(mid));
  const merged = [];
  let i = 0, j = 0;
  yield { type: "merge_start", left: [...left], right: [...right] };
  while (i < left.length && j < right.length) {
    if (left[i] < right[j]) {
      merged.push(left[i]);
      yield { type: "merge_pick", picked: left[i], merged: [...merged], left, right, i, j };
      i++;
    } else {
      merged.push(right[j]);
      yield { type: "merge_pick", picked: right[j], merged: [...merged], left, right, i, j };
      j++;
    }
  }
  while (i < left.length) {
    merged.push(left[i]);
    yield { type: "merge_pick", picked: left[i], merged: [...merged], left, right, i, j };
    i++;
  }
  while (j < right.length) {
    merged.push(right[j]);
    yield { type: "merge_pick", picked: right[j], merged: [...merged], left, right, i, j };
    j++;
  }
  yield { type: "merge_end", merged: [...merged] };
  return merged;
}

export default function MergeSortVisualizer() {
  const initialArray = [38, 27, 43, 3, 9, 82, 10];
  const [array, setArray] = useState(initialArray);
  const [currentArray, setCurrentArray] = useState([]);
  const [isRunning, setIsRunning] = useState(false);
  const [stepInfo, setStepInfo] = useState("");
  const [speedLabel, setSpeedLabel] = useState("1x");
  const speedMap = { "0.5x": 1200, "0.75x": 900, "1x": 600, "1.25x": 400, "1.5x": 250 };
  const [speed, setSpeed] = useState(speedMap[speedLabel]);

  const genRef = useRef(null);
  const [stepIndex, setStepIndex] = useState(0);

  const sleep = (ms) => new Promise(res => setTimeout(res, ms));

  useEffect(() => {
    if (!isRunning) return;

    const timer = setTimeout(async () => {
      const { value, done } = genRef.current.next();
      if (done) {
        setIsRunning(false);
        setStepInfo("Sorting completed!");
        setCurrentArray([...value]);
        return;
      }
      handleStep(value);
      setStepIndex(i => i + 1);
    }, speed);

    return () => clearTimeout(timer);
  }, [isRunning, stepIndex, speed]);

  const handleStep = (step) => {
    switch (step.type) {
      case "base":
        setStepInfo(`Base case reached with array: [${step.array.join(", ")}]`);
        setCurrentArray([...step.array]);
        break;
      case "merge_start":
        setStepInfo(`Merging two arrays: [${step.left.join(", ")}] and [${step.right.join(", ")}]`);
        break;
      case "merge_pick":
        setStepInfo(`Picked ${step.picked}, merged array now: [${step.merged.join(", ")}]`);
        break;
      case "merge_end":
        setStepInfo(`Merge completed: [${step.merged.join(", ")}]`);
        setCurrentArray([...step.merged]);
        break;
      default:
        break;
    }
  };

  const startSorting = () => {
    genRef.current = mergeSortGen(array);
    setStepIndex(0);
    setIsRunning(true);
    setStepInfo("Starting Merge Sort...");
  };

  const changeSpeed = (label) => {
    setSpeedLabel(label);
    setSpeed(speedMap[label]);
  };

  const resetArray = () => {
    if (isRunning) return;
    const arr = Array.from({ length: 7 }, () => Math.floor(Math.random() * 99) + 1);
    setArray(arr);
    setCurrentArray(arr);
    setStepInfo("");
  };

  return (
    <div className="flex min-h-screen bg-gray-900 p-8 gap-8">
      {/* Left Info Panel */}
      <div className="w-1/3 max-w-lg prose prose-invert text-teal-300 overflow-y-auto">
        <h1 className="text-3xl font-extrabold mb-6">Merge Sort - Divide and Conquer</h1>
        <p>
          Merge Sort is a classic divide-and-conquer algorithm that divides the input array into halves, recursively sorts them, and merges the sorted halves.
        </p>
        <h2 className="text-xl font-bold text-lime-400 mt-6">How it works</h2>
        <ul className="list-disc list-inside space-y-2">
          <li>Divide the array into two halves recursively until subarrays have one element.</li>
          <li>Merge the subarrays while sorting them into a larger sorted array.</li>
          <li>This merging process produces a fully sorted array.</li>
        </ul>
        <p>This algorithm runs in O(n log n) time and requires O(n) extra space.</p>
      </div>

      {/* Right Simulation Panel */}
      <div className="w-2/3 flex flex-col items-center">
        <div className="mb-4 flex gap-3">
          <button
            className="bg-teal-600 py-2 px-6 rounded hover:bg-teal-700 disabled:opacity-50 font-semibold"
            onClick={startSorting}
            disabled={isRunning}
          >
            Start Sorting
          </button>
          <button
            className="bg-blue-600 py-2 px-6 rounded hover:bg-blue-700 disabled:opacity-50 font-semibold"
            onClick={resetArray}
            disabled={isRunning}
          >
            Reset Array
          </button>
        </div>
        <div className="flex gap-3 mb-8">
          {Object.keys(speedMap).map(label => (
            <button
              key={label}
              onClick={() => changeSpeed(label)}
              disabled={isRunning}
              className={`px-3 py-1 rounded font-semibold border border-teal-500
                ${speedLabel === label ? "bg-teal-600 text-white" : "bg-teal-900 text-teal-200"}
                ${isRunning ? "opacity-50" : "hover:bg-teal-700"}`}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="flex gap-2 justify-center items-end mb-8 min-h-[150px] w-full overflow-x-auto max-w-3xl">
          {currentArray.map((num, i) => (
            <div
              key={i}
              className="w-10 bg-blue-600 rounded-t-md flex items-end justify-center font-bold shadow-md"
              style={{ height: `${num * 3}px`, color: "white" }}
            >
              {num}
            </div>
          ))}
        </div>

        <div className="max-w-4xl text-teal-300 font-semibold text-center font-mono select-text">{stepInfo}</div>
      </div>
    </div>
  );
}
