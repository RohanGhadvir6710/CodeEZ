"use client"
import React, { useState, useEffect, useRef } from "react";

class BSTNode {
  constructor(val) {
    this.val = val;
    this.left = null;
    this.right = null;
  }
}

function cloneTree(node) {
  if (!node) return null;
  const newNode = new BSTNode(node.val);
  newNode.left = cloneTree(node.left);
  newNode.right = cloneTree(node.right);
  return newNode;
}

function insertNode(root, val) {
  if (!root) return new BSTNode(val);
  if (val < root.val) root.left = insertNode(root.left, val);
  else if (val > root.val) root.right = insertNode(root.right, val);
  return root;
}

function buildBST(initialValues) {
  let root = null;
  for (const val of initialValues) {
    root = insertNode(root, val);
  }
  return root;
}

function assignPositions(root) {
  let positions = {};
  let xCounter = 0;

  function inOrderPositions(node, depth) {
    if (!node) return;
    inOrderPositions(node.left, depth + 1);
    positions[node.val] = { x: xCounter * 60 + 40, y: depth * 90 + 40 };
    xCounter++;
    inOrderPositions(node.right, depth + 1);
  }
  inOrderPositions(root, 0);
  return positions;
}

function* bstSearch(node, target) {
  while (node) {
    yield node.val;
    if (node.val === target) return true;
    node = target < node.val ? node.left : node.right;
  }
  return false;
}

export default function BinarySearchTreeInfo() {
  const [treeValues, setTreeValues] = useState([50, 30, 70, 20, 40, 60, 80]);
  const [inputValue, setInputValue] = useState("");
  const [root, setRoot] = useState(() => buildBST(treeValues));
  const [visitedNodes, setVisitedNodes] = useState([]);
  const [searchValue, setSearchValue] = useState(null);
  const [isSearching, setIsSearching] = useState(false);
  const [stepInfo, setStepInfo] = useState("");
  const [speedLabel, setSpeedLabel] = useState("1x");
  const speedMap = {
    "0.5x": 1000,
    "0.75x": 700,
    "1x": 500,
    "1.25x": 300,
    "1.5x": 200,
  };
  const [speed, setSpeed] = useState(speedMap[speedLabel]);
  const traversalGenRef = useRef(null);

  const positions = React.useMemo(() => assignPositions(root), [root]);

  const sleep = (ms) => new Promise(res => setTimeout(res, ms));

  async function startSearch() {
    if (isSearching || searchValue === null || !Number.isInteger(searchValue)) return;
    setVisitedNodes([]);
    setIsSearching(true);
    setStepInfo("Starting search...");
    traversalGenRef.current = bstSearch(root, searchValue);
    while (true) {
      const {value, done} = traversalGenRef.current.next();
      if (done) {
        setStepInfo(value ? `Found value ${searchValue} in BST` : `Value ${searchValue} not found in BST`);
        setIsSearching(false);
        break;
      } else {
        setVisitedNodes((prev) => [...prev, value]);
        setStepInfo(`Checking node ${value}`);
        await sleep(speed);
      }
    }
  }

  function handleInsert() {
    if (inputValue === "") return;
    const val = Number(inputValue);
    if (!Number.isInteger(val)) {
      setStepInfo("Please enter a valid integer.");
      return;
    }
    if (treeValues.includes(val)) {
      setStepInfo(`Value ${val} already exists in the BST.`);
      return;
    }
    // Clone before inserting to trigger React update
    const clonedRoot = cloneTree(root);
    const newRoot = insertNode(clonedRoot, val);
    setRoot(newRoot);
    setTreeValues([...treeValues, val]);
    setInputValue("");
    setStepInfo(`Inserted value ${val} into the BST.`);
  }

  function handleSpeedChange(label) {
    setSpeedLabel(label);
    setSpeed(speedMap[label]);
  }

  const lines = [];
  function buildLines(node) {
    if (!node) return;
    if (node.left && positions[node.left.val]) {
      lines.push(
        <line
          key={`${node.val}-${node.left.val}`}
          x1={positions[node.val].x}
          y1={positions[node.val].y}
          x2={positions[node.left.val].x}
          y2={positions[node.left.val].y}
          stroke="#4ade80"
          strokeWidth="2"
        />
      );
      buildLines(node.left);
    }
    if (node.right && positions[node.right.val]) {
      lines.push(
        <line
          key={`${node.val}-${node.right.val}`}
          x1={positions[node.val].x}
          y1={positions[node.val].y}
          x2={positions[node.right.val].x}
          y2={positions[node.right.val].y}
          stroke="#4ade80"
          strokeWidth="2"
        />
      );
      buildLines(node.right);
    }
  }
  buildLines(root);

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-900 p-8 gap-8">
      <div className="md:w-1/2 text-gray-200 max-w-lg">
        <h2 className="text-3xl font-extrabold text-teal-400 mb-4 text-center">
          Binary Search Tree (BST)
        </h2>
        <p className="mb-4">
          A Binary Search Tree (BST) organizes data to allow quick searches, insertions, and deletions.
        </p>
        <ul className="list-disc list-inside text-gray-300 mb-6 space-y-2">
          <li>Left subtree nodes contain smaller values.</li>
          <li>Right subtree nodes contain larger values.</li>
          <li>This property allows logarithmic time average complexity for operations.</li>
        </ul>
        <p className="mb-6">
          Insert new nodes using the input below. Search nodes and watch the traversal path highlighted.
        </p>
        <div className="mb-4">
          <label className="block mb-1 text-teal-300 font-semibold">Insert Node</label>
          <div className="flex gap-2">
            <input
              type="number"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Enter integer"
              disabled={isSearching}
              className="w-full p-2 rounded text-white"
            />
            <button
              onClick={handleInsert}
              disabled={isSearching}
              className="bg-teal-600 px-4 py-2 rounded hover:bg-teal-700 disabled:opacity-50"
            >
              Insert
            </button>
          </div>
        </div>
        <div className="mb-4">
          <label className="block mb-1 text-teal-300 font-semibold">Search Node</label>
          <div className="flex gap-2">
            <input
              type="number"
              onChange={(e) => setSearchValue(Number(e.target.value))}
              placeholder="Enter search value"
              disabled={isSearching}
              className="w-full p-2 rounded text-white"
            />
            <button
              onClick={startSearch}
              disabled={isSearching || searchValue === null}
              className="bg-lime-600 px-4 py-2 rounded hover:bg-lime-700 disabled:opacity-50"
            >
              Search
            </button>
          </div>
        </div>
        <div className="mb-4">
          <label className="block mb-1 text-teal-300 font-semibold">Simulation Speed</label>
          <div className="flex flex-wrap gap-2">
            {Object.keys(speedMap).map(label => (
              <button
                key={label}
                onClick={() => handleSpeedChange(label)}
                disabled={isSearching}
                className={`rounded px-3 py-1 text-sm font-semibold border border-teal-500
                  ${speedLabel === label ? "bg-teal-600 text-white" : "bg-teal-900 text-teal-200"}
                  ${isSearching ? "opacity-50" : "hover:bg-teal-700"}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="bg-gray-800 p-4 rounded font-mono text-teal-300 min-h-[50px] text-center select-text">
          {stepInfo || "Use the inputs above to insert or search values."}
        </div>
      </div>
      <div className="md:w-1/2 flex flex-col items-center relative">
        <svg
          width={Math.max(...Object.values(positions).map(p => p.x)) + 80}
          height={(Math.max(...Object.values(positions).map(p => p.y)) || 90) + 80}
          className="rounded bg-gray-900"
        >
          {lines}
          {Object.entries(positions).map(([val, pos]) => {
            const numVal = Number(val);
            const visited = visitedNodes.includes(numVal);
            return (
              <g key={val}>
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r={20}
                  fill={visited ? "#4ade80" : "#1e293b"}
                  stroke={visited ? "#16a34a" : "#475569"}
                  strokeWidth="3"
                />
                <text
                  x={pos.x}
                  y={pos.y + 6}
                  fill={visited ? "#000" : "#cbd5e1"}
                  fontWeight="bold"
                  fontSize="18"
                  textAnchor="middle"
                  pointerEvents="none"
                >
                  {val}
                </text>
              </g>
            );
          })}
        </svg>
        {visitedNodes.length > 0 && (
          <div className="mt-4 p-3 bg-gray-700 rounded text-white font-semibold text-center select-text overflow-x-auto whitespace-nowrap w-full max-w-lg">
            Searched path: {visitedNodes.join(", ")}
          </div>
        )}
      </div>
    </div>
  );
}
