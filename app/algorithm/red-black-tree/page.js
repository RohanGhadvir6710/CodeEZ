"use client"
import React, { useState, useEffect, useRef } from "react";

// Red-Black Tree Node class
const RED = "red";
const BLACK = "black";

class RBNode {
  constructor(val, color = RED) {
    this.val = val;
    this.color = color;
    this.left = null;
    this.right = null;
    this.parent = null;
  }
}

// Helper functions for Red-Black Tree rotations and fix-ups

function leftRotate(root, x, steps) {
  const y = x.right;
  x.right = y.left;
  if (y.left) y.left.parent = x;

  y.parent = x.parent;
  if (!x.parent) {
    root = y;
  } else if (x === x.parent.left) {
    x.parent.left = y;
  } else {
    x.parent.right = y;
  }
  y.left = x;
  x.parent = y;

  steps.push(`Left rotate on node ${x.val}`);
  return root;
}

function rightRotate(root, y, steps) {
  const x = y.left;
  y.left = x.right;
  if (x.right) x.right.parent = y;

  x.parent = y.parent;
  if (!y.parent) {
    root = x;
  } else if (y === y.parent.left) {
    y.parent.left = x;
  } else {
    y.parent.right = x;
  }
  x.right = y;
  y.parent = x;

  steps.push(`Right rotate on node ${y.val}`);
  return root;
}

function insertFixup(root, z, steps) {
  while (z.parent && z.parent.color === RED) {
    if (z.parent === z.parent.parent.left) {
      let y = z.parent.parent.right;
      if (y && y.color === RED) {
        // Case 1
        steps.push(`Recoloring nodes ${z.parent.val}, ${y.val}, and ${z.parent.parent.val} (Case 1)`);
        z.parent.color = BLACK;
        y.color = BLACK;
        z.parent.parent.color = RED;
        z = z.parent.parent;
      } else {
        if (z === z.parent.right) {
          // Case 2
          z = z.parent;
          root = leftRotate(root, z, steps);
        }
        // Case 3
        steps.push(`Right rotate on node ${z.parent.parent.val} and recolor (Case 3)`);
        z.parent.color = BLACK;
        z.parent.parent.color = RED;
        root = rightRotate(root, z.parent.parent, steps);
      }
    } else {
      let y = z.parent.parent.left;
      if (y && y.color === RED) {
        // Case 1 mirror
        steps.push(`Recoloring nodes ${z.parent.val}, ${y.val}, and ${z.parent.parent.val} (Case 1 mirror)`);
        z.parent.color = BLACK;
        y.color = BLACK;
        z.parent.parent.color = RED;
        z = z.parent.parent;
      } else {
        if (z === z.parent.left) {
          // Case 2 mirror
          z = z.parent;
          root = rightRotate(root, z, steps);
        }
        // Case 3 mirror
        steps.push(`Left rotate on node ${z.parent.parent.val} and recolor (Case 3 mirror)`);
        z.parent.color = BLACK;
        z.parent.parent.color = RED;
        root = leftRotate(root, z.parent.parent, steps);
      }
    }
  }
  root.color = BLACK;
  steps.push("Root recolored black");
  return root;
}

function insertRB(root, val, steps) {
  let z = new RBNode(val);
  let y = null;
  let x = root;

  while (x) {
    y = x;
    if (z.val < x.val) x = x.left;
    else if (z.val > x.val) x = x.right;
    else {
      steps.push(`Value ${val} already exists.`);
      return [root, false, steps];
    }
  }
  z.parent = y;
  if (!y) {
    root = z;
  } else if (z.val < y.val) y.left = z;
  else y.right = z;

  steps.push(`Inserted node ${val} colored red`);

  root = insertFixup(root, z, steps);
  return [root, true, steps];
}

// Position nodes horizontally using in-order traversal
function assignPositionsInOrder(root) {
  let positions = {};
  let xCounter = 0;

  function inOrder(node, depth) {
    if (!node) return;
    inOrder(node.left, depth + 1);
    positions[node.val] = { x: xCounter * 60 + 40, y: depth * 90 + 40 };
    xCounter++;
    inOrder(node.right, depth + 1);
  }
  inOrder(root, 0);
  return positions;
}

export default function RedBlackTreeInfo() {
  const [root, setRoot] = useState(null);
  const [inputValue, setInputValue] = useState("");
  const [visitedNodes, setVisitedNodes] = useState([]);
  const [animationSteps, setAnimationSteps] = useState([]);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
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

  // Positions recalculated when tree changes
  const positions = React.useMemo(() => assignPositionsInOrder(root), [root]);

  const sleep = (ms) => new Promise(res => setTimeout(res, ms));

  // Animate steps for insertion
  useEffect(() => {
    if (!isAnimating || animationSteps.length === 0) return;
    if (currentStepIndex >= animationSteps.length) {
      setIsAnimating(false);
      setStepInfo("Insertion complete.");
      setVisitedNodes([]);
      setCurrentStepIndex(0);
      return;
    }
    setStepInfo(animationSteps[currentStepIndex]);
    // Optionally highlight current node from step text
    const valMatch = animationSteps[currentStepIndex].match(/node (\d+)/);
    if (valMatch) setVisitedNodes([parseInt(valMatch[1])]);
    else setVisitedNodes([]);
    const timer = setTimeout(() => setCurrentStepIndex(currentStepIndex + 1), speed);
    return () => clearTimeout(timer);
  }, [currentStepIndex, animationSteps, isAnimating, speed]);

  function handleSpeedChange(label) {
    setSpeedLabel(label);
    setSpeed(speedMap[label]);
  }

  function handleInsert() {
    if (inputValue === "") {
      setStepInfo("Please enter a value.");
      return;
    }
    const val = Number(inputValue);
    if (!Number.isInteger(val)) {
      setStepInfo("Value must be an integer.");
      return;
    }
    // Clone tree deeply
    const clonedRoot = root ? structuredClone(root) : null;
    const [newRoot, inserted, steps] = insertRB(clonedRoot, val, []);
    if (!inserted) {
      setStepInfo(`Value ${val} already exists.`);
      setInputValue("");
      return;
    }
    setRoot(newRoot);
    setAnimationSteps(steps);
    setCurrentStepIndex(0);
    setIsAnimating(true);
    setInputValue("");
  }

  // Build lines for SVG connections with null checks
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
      {/* Info and controls */}
      <div className="md:w-1/2 max-w-lg text-gray-200">
        <h2 className="text-3xl font-extrabold text-teal-400 mb-4 text-center">Red-Black Tree Simulation</h2>
        <p className="mb-4">
          Red-Black Trees balance a Binary Search Tree by coloring nodes red or black and enforcing rules, ensuring the tree remains approximately balanced for efficient operations.
        </p>
        <ul className="list-disc list-inside text-gray-300 mb-6 space-y-2">
          <li>Every node is red or black.</li>
          <li>The root is always black.</li>
          <li>Red nodes cannot have red children (no two reds in a row).</li>
          <li>Every path from a node to its descendant null nodes contains the same number of black nodes.</li>
          <li>Balancing is maintained with rotations and color flips during insertions.</li>
        </ul>
        <div>
          <label className="block mb-1 text-teal-300 font-semibold">Insert Node</label>
          <div className="flex gap-2 mb-4">
            <input
              type="number"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Enter integer"
              disabled={isAnimating}
              className="w-full p-2 rounded text-white"
            />
            <button
              onClick={handleInsert}
              disabled={isAnimating}
              className="bg-teal-600 px-4 py-2 rounded hover:bg-teal-700 disabled:opacity-50"
            >
              Insert
            </button>
          </div>
        </div>
        <div>
          <label className="block mb-1 text-teal-300 font-semibold">Animation Speed</label>
          <div className="flex flex-wrap gap-2">
            {Object.keys(speedMap).map(label => (
              <button
                key={label}
                onClick={() => handleSpeedChange(label)}
                disabled={isAnimating}
                className={`rounded px-3 py-1 text-sm font-semibold border border-teal-500
                  ${speedLabel === label ? "bg-teal-600 text-white" : "bg-teal-900 text-teal-200"}
                  ${isAnimating ? "opacity-50" : "hover:bg-teal-700"}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="bg-gray-800 p-4 rounded font-mono text-teal-300 min-h-[50px] text-center select-text mt-8">
          {stepInfo || "Enter a value above and watch the tree balance itself after insertion."}
        </div>
      </div>

      {/* Tree Visualization */}
      <div className="md:w-1/2 flex flex-col items-center relative">
        <svg
          width={Math.max(...Object.values(positions).map(p => p.x)) + 80}
          height={(Math.max(...Object.values(positions).map(p => p.y)) || 90) + 80}
          className="rounded bg-gray-900 shadow-lg"
        >
          {lines}
          {Object.entries(positions).map(([val, pos]) => {
            const numVal = Number(val);
            // Determine node color for fill
            const nodeColor = getNodeColor(root, numVal);
            const isActive = visitedNodes.includes(numVal);
            return (
              <g key={val}>
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r={20}
                  fill={isActive ? "#4ade80" : nodeColor}
                  stroke={isActive ? "#16a34a" : "#475569"}
                  strokeWidth="3"
                />
                <text
                  x={pos.x}
                  y={pos.y + 6}
                  fill={isActive ? "#000" : "#cbd5e1"}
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
      </div>
    </div>
  );
}

// Helper to find node color by value in tree
function getNodeColor(root, val) {
  if (!root) return "#1e293b";
  if (root.val === val) return root.color === "red" ? "#dc2626" : "#1e293b"; // red or black
  return val < root.val ? getNodeColor(root.left, val) : getNodeColor(root.right, val);
}
