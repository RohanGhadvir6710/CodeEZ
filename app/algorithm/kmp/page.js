"use client"
import React, { useState, useEffect, useRef } from "react";

function buildLPS(pattern) {
  const lps = new Array(pattern.length).fill(0);
  let length = 0,
    i = 1;
  while (i < pattern.length) {
    if (pattern[i] === pattern[length]) {
      length++;
      lps[i] = length;
      i++;
    } else {
      if (length !== 0) length = lps[length - 1];
      else {
        lps[i] = 0;
        i++;
      }
    }
  }
  return lps;
}

function* kmpSearch(text, pattern) {
  const lps = buildLPS(pattern);
  yield { type: "build_lps", lps: [...lps] };

  let i = 0,
    j = 0;
  while (i < text.length) {
    yield { type: "compare", i, j, match: text[i] === pattern[j] };
    if (text[i] === pattern[j]) {
      i++;
      j++;
      if (j === pattern.length) {
        yield { type: "found", index: i - j };
        j = lps[j - 1];
      }
    } else {
      if (j !== 0) j = lps[j - 1];
      else i++;
    }
  }
  yield { type: "done" };
}

function KmpSimulation() {
  const speedMap = {
    "0.5x": 800,
    "0.75x": 533,
    "1x": 400,
    "1.25x": 320,
    "1.5x": 267,
  };

  const [speedLabel, setSpeedLabel] = useState("1x");
  const [speed, setSpeed] = useState(speedMap["1x"]);

  const [text, setText] = useState("ABABDABACDABABCABAB");
  const [pattern, setPattern] = useState("ABABCABAB");

  const [highlightTextIndex, setHighlightTextIndex] = useState(-1);
  const [highlightPatternIndex, setHighlightPatternIndex] = useState(-1);
  const [lpsArray, setLpsArray] = useState([]);
  const [foundIndices, setFoundIndices] = useState([]);

  const [stepInfo, setStepInfo] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const genRef = useRef(null);

  const sleep = (ms) => new Promise((res) => setTimeout(res, ms));

  useEffect(() => {
    if (!isSearching) return;
    const timer = setTimeout(() => {
      const { value, done } = genRef.current.next();
      if (done) {
        setIsSearching(false);
        setStepInfo("Search completed.");
        setHighlightTextIndex(-1);
        setHighlightPatternIndex(-1);
        return;
      }
      handleStep(value);
      setStepIndex((idx) => idx + 1);
    }, speed);
    return () => clearTimeout(timer);
  }, [isSearching, stepIndex, speed]);

  function handleStep(step) {
    switch (step.type) {
      case "build_lps":
        setLpsArray(step.lps);
        setStepInfo("Longest Prefix Suffix (LPS) array constructed.");
        setHighlightTextIndex(-1);
        setHighlightPatternIndex(-1);
        setFoundIndices([]);
        break;
      case "compare":
        setHighlightTextIndex(step.i);
        setHighlightPatternIndex(step.j);
        setStepInfo(
          `Comparing text[${step.i}] and pattern[${step.j}] - ${
            step.match ? "match" : "mismatch"
          }`
        );
        break;
      case "found":
        setFoundIndices((prev) => [...prev, step.index]);
        setStepInfo(`Pattern found starting at index ${step.index}.`);
        break;
      case "done":
        setStepInfo("KMP search finished.");
        setHighlightTextIndex(-1);
        setHighlightPatternIndex(-1);
        break;
      default:
        break;
    }
  }

  function startSearch() {
    if (!pattern || !text || pattern.length > text.length) {
      setStepInfo("Pattern must be non-empty and shorter than text.");
      return;
    }
    genRef.current = kmpSearch(text, pattern);
    setStepIndex(0);
    setIsSearching(true);
    setFoundIndices([]);
    setStepInfo("Starting KMP Search...");
  }

  function changeSpeed(label) {
    setSpeedLabel(label);
    setSpeed(speedMap[label]);
  }

  return (
    <div className="flex flex-col items-center bg-gray-900 rounded-xl p-4 w-full max-w-md mx-auto">
      {/* Speed Controls */}
      <div className="flex gap-2 mb-2 items-center">
        <span className="text-teal-300 font-bold">Speed:</span>
        {Object.keys(speedMap).map((label) => (
          <button
            key={label}
            onClick={() => changeSpeed(label)}
            disabled={isSearching}
            className={`px-2 py-1 rounded font-semibold border border-teal-500 ml-1
              ${speedLabel === label ? "bg-teal-600 text-white" : "bg-teal-900 text-teal-200"}
              ${isSearching ? "opacity-50" : "hover:bg-teal-700"}`}
          >
            {label}
          </button>
        ))}
      </div>
      {/* Input for text */}
      <div className="flex gap-2 mb-4 items-center w-full justify-center">
        <label htmlFor="text" className="text-teal-300 font-semibold">Text:</label>
        <input
          id="text"
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value.toUpperCase())}
          disabled={isSearching}
          placeholder="Enter text"
          className="flex-1 p-1 rounded text-white"
        />
      </div>
      {/* Input for pattern */}
      <div className="flex gap-2 mb-4 items-center w-full justify-center">
        <label htmlFor="pattern" className="text-teal-300 font-semibold">Pattern:</label>
        <input
          id="pattern"
          type="text"
          value={pattern}
          onChange={(e) => setPattern(e.target.value.toUpperCase())}
          disabled={isSearching}
          placeholder="Enter pattern"
          className="flex-1 p-1 rounded text-white"
        />
      </div>
      {/* Controls */}
      <button
        onClick={startSearch}
        disabled={isSearching}
        className="bg-teal-600 py-2 px-6 rounded hover:bg-teal-700 disabled:opacity-50 font-semibold mb-4"
      >
        Start Search
      </button>
      {/* Visualization - Text, Pattern with highlights and LPS */}
      <div className="max-w-4xl overflow-x-auto whitespace-nowrap bg-gray-800 p-4 rounded text-teal-300 font-mono select-text mb-4">
        <div>
          <strong>Text:</strong>&nbsp;
          {text.split("").map((ch, i) => (
            <span
              key={i}
              style={{
                backgroundColor: i === highlightTextIndex ? "#4ade80" : undefined,
                color: highlightTextIndex === i ? "#000" : undefined,
                fontWeight: foundIndices.includes(i) ? "bold" : "normal",
              }}
            >
              {ch}
            </span>
          ))}
        </div>
        <div style={{ marginTop: 8 }}>
          <strong>Pattern:</strong>&nbsp;
          {pattern.split("").map((ch, i) => (
            <span
              key={i}
              style={{
                backgroundColor: i === highlightPatternIndex ? "#4ade80" : undefined,
                color: i === highlightPatternIndex ? "#000" : undefined,
              }}
            >
              {ch}
            </span>
          ))}
        </div>
        <div style={{ marginTop: 12 }}>
          <strong>LPS Array:</strong> [{lpsArray.join(", ")}]
        </div>
      </div>
      {/* Step Info */}
      <div className="max-w-4xl text-teal-300 font-semibold text-center font-mono select-text">{stepInfo}</div>
    </div>
  );
}

export default function KMPInfo() {
  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-900">
      {/* Left Info Panel */}
      <div className="w-full md:w-1/2 p-8 flex flex-col prose prose-invert text-teal-300 max-w-lg">
        <h2 className="text-2xl font-extrabold mb-3">What is the KMP Algorithm?</h2>
        <p className="text-white">
          Knuth-Morris-Pratt is a linear time pattern matching algorithm which avoids redundant comparisons by using information from previous matches.
        </p>
        <h3 className="text-xl font-semibold mt-6 mb-2 text-yellow-400">How it works</h3>
        <ul className="text-white">
          <li>Preprocess the pattern to create LPS (Longest Prefix Suffix) array.</li>
          <li>Scan the text and use the LPS to skip unnecessary character comparisons.</li>
          <li>Find all occurrences of the pattern efficiently.</li>
        </ul>
        <p className="mt-4 text-white">
          KMP achieves O(n + m) time complexity where n is text length and m is pattern length.
        </p>
      </div>
      {/* Right Simulation Panel */}
      <div className="w-full md:w-1/2 p-8 flex items-center ">
        <KmpSimulation />
      </div>
    </div>
  );
}
