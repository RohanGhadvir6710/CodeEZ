"use client"
import React, { useState, useEffect, useRef } from "react";

function lcsDP(s1, s2) {
  const m = s1.length;
  const n = s2.length;
  const dp = Array.from({ length: m + 1 }, () =>
    new Array(n + 1).fill(0)
  );
  const steps = [];

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (s1[i - 1] === s2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1;
        steps.push({
          i,
          j,
          val: dp[i][j],
          matched: true,
          s1Char: s1[i - 1],
          s2Char: s2[j - 1],
          dp: dp.map(row => [...row]),
        });
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
        steps.push({
          i,
          j,
          val: dp[i][j],
          matched: false,
          s1Char: s1[i - 1],
          s2Char: s2[j - 1],
          dp: dp.map(row => [...row]),
        });
      }
    }
  }

  // Backtrack to get LCS string
  let lcsStr = "";
  let i = m,
    j = n;
  while (i > 0 && j > 0) {
    if (s1[i - 1] === s2[j - 1]) {
      lcsStr = s1[i - 1] + lcsStr;
      i--;
      j--;
    } else if (dp[i - 1][j] > dp[i][j - 1]) {
      i--;
    } else {
      j--;
    }
  }

  return { dp, steps, lcsStr };
}

export default function LCSVisualizer() {
  const [str1, setStr1] = useState("ABCBDAB");
  const [str2, setStr2] = useState("BDCABA");
  const [isRunning, setIsRunning] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [steps, setSteps] = useState([]);
  const [speedLabel, setSpeedLabel] = useState("1x");
  const speedMap = { "0.5x": 1000, "0.75x": 700, "1x": 500, "1.25x": 300, "1.5x": 200 };
  const [speed, setSpeed] = useState(speedMap[speedLabel]);
  const [stepInfo, setStepInfo] = useState("");
  const [lcsResult, setLcsResult] = useState("");
  const intervalRef = useRef(null);

  useEffect(() => {
    if (!isRunning) return;
    if (stepIndex >= steps.length) {
      clearInterval(intervalRef.current);
      setIsRunning(false);
      setStepInfo(`LCS computation complete! Result: "${lcsResult}"`);
      return;
    }
    const step = steps[stepIndex];
    setStepInfo(
      `Filling dp[${step.i}][${step.j}]: comparing '${step.s1Char}' and '${step.s2Char}' ` +
      `(matched: ${step.matched}). Value assigned: ${step.val}`
    );
    setStepIndex(idx => idx + 1);
  }, [isRunning, stepIndex, steps, lcsResult]);

  function startAnimation() {
    if (str1.length === 0 || str2.length === 0) {
      setStepInfo("Please enter two non-empty strings.");
      return;
    }
    const { steps, lcsStr } = lcsDP(str1, str2);
    setSteps(steps);
    setStepIndex(0);
    setIsRunning(true);
    setLcsResult(lcsStr);
    setStepInfo("Starting LCS computation...");
  }

  function changeSpeed(label) {
    setSpeedLabel(label);
    setSpeed(speedMap[label]);
  }

  // Current step for highlight
  const currentStep = stepIndex > 0 && stepIndex <= steps.length ? steps[Math.min(stepIndex - 1, steps.length - 1)] : null;

  return (
    <div className="flex min-h-screen bg-gray-900 p-8 gap-8">
      {/* Left Info Panel */}
      <div className="w-1/3 max-w-lg prose prose-invert text-teal-300 overflow-y-auto">
        <h1 className="text-3xl font-extrabold mb-6">Longest Common Subsequence (LCS)</h1>
        <p className="text-white">
          LCS finds the longest sequence common to two strings, possibly non-contiguous but maintaining order.
        </p>
        <h2 className="text-xl font-bold text-lime-400 mt-6 mb-3">How It Works</h2>
        <ul className="list-disc list-inside space-y-2 mb-6 text-white">
          <li>Create a DP table where dp[i][j] holds the length of LCS for substrings s1[:i] and s2[:j].</li>
          <li>If chars match, dp[i][j] = 1 + dp[i-1][j-1]; else dp[i][j] = max(dp[i-1][j], dp[i][j-1]).</li>
          <li>Backtrack dp table to reconstruct the LCS string.</li>
        </ul>
        <p className="text-white">This algorithm runs in O(m*n) time and space.</p>
      </div>

      {/* Right Animation and Controls */}
      <div className="w-2/3 flex flex-col items-center">
        <div className="max-w-lg mb-4 w-full">
          <label className="block text-teal-300 mb-2 font-semibold">String 1:</label>
          <input
            type="text"
            value={str1}
            onChange={e => setStr1(e.target.value.toUpperCase())}
            disabled={isRunning}
            className="w-full p-2 rounded text-white"
            placeholder="Enter first string"
          />
        </div>
        <div className="max-w-lg mb-4 w-full">
          <label className="block text-teal-300 mb-2 font-semibold">String 2:</label>
          <input
            type="text"
            value={str2}
            onChange={e => setStr2(e.target.value.toUpperCase())}
            disabled={isRunning}
            className="w-full p-2 rounded text-white"
            placeholder="Enter second string"
          />
        </div>
        <button
          className="bg-teal-600 py-2 px-6 rounded hover:bg-teal-700 disabled:opacity-50 mb-6 font-semibold"
          onClick={startAnimation}
          disabled={isRunning}
        >
          Start Visualization
        </button>
        <div className="flex gap-3 max-w-lg w-full justify-center mb-12">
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

        <table className="table-fixed border-collapse border border-gray-700 text-teal-300 font-mono text-center max-w-4xl">
          <thead>
            <tr>
              <th className="border border-gray-700 px-2 py-1"></th>
              {[..." "].concat(str2.split("")).map((ch, i) => (
                <th key={i} className="border border-gray-700 px-2 py-1">{ch}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[..." "].concat(str1.split("")).map((ch, i) => (
              <tr key={i}>
                <th className="border border-gray-700 px-2 py-1 bg-gray-800 font-bold">{ch}</th>
                {Array(str2.length + 1).fill(0).map((_, j) => {
                  if (i === 0 && j === 0) return <td key={j} className="border border-gray-700 px-2 py-1 bg-gray-900"></td>;
                  const isCurrent = currentStep && currentStep.i === i && currentStep.j === j;
                  const val = i === 0 || j === 0 ? 0 : (currentStep ? currentStep.dp[i][j] : 0);
                  return (
                    <td
                      key={j}
                      className={`border border-gray-700 px-2 py-1 ${isCurrent ? "bg-yellow-600 text-black font-bold" : ""}`}
                    >
                      {val}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>

        <div className="max-w-4xl mt-6 text-teal-300 font-semibold text-center font-mono select-text px-4">
          {stepInfo}
        </div>
      </div>
    </div>
  );
}
