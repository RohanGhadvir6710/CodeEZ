"use client"
import React, { useState, useEffect, useRef } from "react";

// AVL Tree Node class
class AVLNode {
  constructor(val) {
    this.val = val;
    this.left = null;
    this.right = null;
    this.height = 1;
  }
}

// Helper functions for AVL Tree balancing

function height(node) {
  return node ? node.height : 0;
}

function getBalance(node) {
  return node ? height(node.left) - height(node.right) : 0;
}

function rightRotate(y) {
  const x = y.left;
  const T2 = x.right;
  x.right = y;
  y.left = T2;
  y.height = Math.max(height(y.left), height(y.right)) + 1;
  x.height = Math.max(height(x.left), height(x.right)) + 1;
  return x;
}

function leftRotate(x) {
  const y = x.right;
  const T2 = y.left;
  y.left = x;
  x.right = T2;
  x.height = Math.max(height(x.left), height(x.right)) + 1;
  y.height = Math.max(height(y.left), height(y.right)) + 1;
  return y;
}

function insertAVL(node, val, steps = []) {
  if (!node) {
    steps.push(`Insert node ${val}`);
    return [new AVLNode(val), steps];
  }

  if (val < node.val) {
    const [leftChild, leftSteps] = insertAVL(node.left, val, steps);
    node.left = leftChild;
    steps = leftSteps;
  } else if (val > node.val) {
    const [rightChild, rightSteps] = insertAVL(node.right, val, steps);
    node.right = rightChild;
    steps = rightSteps;
  } else {
    // Duplicate values not allowed
    steps.push(`Value ${val} already exists`);
    return [node, steps];
  }

  node.height = 1 + Math.max(height(node.left), height(node.right));
  const balance = getBalance(node);

  // Left Left Case
  if (balance > 1 && val < node.left.val) {
    steps.push(`Right rotate on ${node.val} (Left-Left case)`);
    return [rightRotate(node), steps];
  }

  // Right Right Case
  if (balance < -1 && val > node.right.val) {
    steps.push(`Left rotate on ${node.val} (Right-Right case)`);
    return [leftRotate(node), steps];
  }

  // Left Right Case
  if (balance > 1 && val > node.left.val) {
    steps.push(`Left rotate on ${node.left.val} (Left-Right case)`);
    node.left = leftRotate(node.left);
    steps.push(`Right rotate on ${node.val}`);
    return [rightRotate(node), steps];
  }

  // Right Left Case
  if (balance < -1 && val < node.right.val) {
    steps.push(`Right rotate on ${node.right.val} (Right-Left case)`);
    node.right = rightRotate(node.right);
    steps.push(`Left rotate on ${node.val}`);
    return [leftRotate(node), steps];
  }

  return [node, steps];
}

// Position nodes horizontally in order for SVG layout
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

export default function AVLTreeInfo() {
  const [root, setRoot] = useState(null);
  const [inputValue, setInputValue] = useState("");
  const [visitedNodes, setVisitedNodes] = useState([]);
  const [stepInfo, setStepInfo] = useState("");
  const [animationSteps, setAnimationSteps] = useState([]);
  const [stepIndex, setStepIndex] = useState(0);
  const [insertingValue, setInsertingValue] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [speedLabel, setSpeedLabel] = useState("1x");
  const speedMap = {
    "0.5x": 1000,
    "0.75x": 700,
    "1x": 500,
    "1.25x": 300,
    "1.5x": 200,
  };
  const [speed, setSpeed] = useState(speedMap[speedLabel]);

  const positions = React.useMemo(() => assignPositionsInOrder(root), [root]);

  // Animate insertion steps
  useEffect(() => {
    if (!isAnimating) return;
    if (stepIndex >= animationSteps.length) {
      setIsAnimating(false);
      setStepInfo("Insertion complete.");
      setVisitedNodes([]);
      setInsertingValue(null);
      return;
    }
    setStepInfo(animationSteps[stepIndex]);
    // Visited nodes highlight simulation (optional: parse val from current step for highlight)
    const valMatch = animationSteps[stepIndex].match(/node (\d+)/);
    if (valMatch) setVisitedNodes([parseInt(valMatch[1])]);
    else setVisitedNodes([]);
    const timer = setTimeout(() => setStepIndex(stepIndex + 1), speed);
    return () => clearTimeout(timer);
  }, [stepIndex, animationSteps, isAnimating, speed]);

  function handleSpeedChange(label) {
    setSpeedLabel(label);
    setSpeed(speedMap[label]);
  }

  function handleInsert() {
    if (inputValue === "") {
      setStepInfo("Please enter a value to insert.");
      return;
    }
    const val = Number(inputValue);
    if (!Number.isInteger(val)) {
      setStepInfo("Please enter a valid integer value.");
      return;
    }
    // Clone AVL tree before insert
    const clonedRoot = root ? structuredClone(root) : null;
    const [newRoot, steps] = insertAVL(clonedRoot, val, []);
    if (steps.includes(`Value ${val} already exists`)) {
      setStepInfo(`Value ${val} already exists in the AVL Tree.`);
      return;
    }
    setRoot(newRoot);
    setAnimationSteps(steps);
    setStepIndex(0);
    setInsertingValue(val);
    setIsAnimating(true);
    setInputValue("");
  }

  // Lines SVG generation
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
      {/* Left info & controls */}
      <div className="md:w-1/2 text-gray-200 max-w-lg">
        <h2 className="text-3xl font-extrabold text-teal-400 mb-4 text-center">AVL Tree (Self-Balancing BST)</h2>
        <p className="mb-4">
          AVL Tree maintains balance by rotating subtrees during insertion to keep operations efficient (O(log n)).
        </p>
        <ul className="list-disc list-inside text-gray-300 mb-6 space-y-2">
          <li>Balance factor is difference in height between left & right subtrees.</li>
          <li>Rotations (left, right, left-right, right-left) restore balance.</li>
          <li>This guarantees logarithmic worst-case height, improving search and insert time.</li>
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
          <label className="block mb-1 text-teal-300 font-semibold">Simulation Speed</label>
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
          {stepInfo || "Insert an integer and watch the AVL tree auto-balance!"}
        </div>
      </div>

      {/* Right SVG tree visualization */}
      <div className="md:w-1/2 flex flex-col items-center relative">
        <svg
          width={Math.max(...Object.values(positions).map(p => p.x)) + 80}
          height={(Math.max(...Object.values(positions).map(p => p.y)) || 90) + 80}
          className="rounded bg-gray-900"
        >
          {lines}
          {Object.entries(positions).map(([val, pos]) => {
            const numVal = Number(val);
            const highlighted = visitedNodes.includes(numVal) || (insertingValue === numVal && !isAnimating);
            return (
              <g key={val}>
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r={20}
                  fill={highlighted ? "#4ade80" : "#1e293b"}
                  stroke={highlighted ? "#16a34a" : "#475569"}
                  strokeWidth="3"
                />
                <text
                  x={pos.x}
                  y={pos.y + 6}
                  fill={highlighted ? "#000" : "#cbd5e1"}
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
