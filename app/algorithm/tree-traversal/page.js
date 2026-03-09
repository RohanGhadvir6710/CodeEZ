"use client"
import React, { useState, useEffect, useRef } from "react";

class TreeNode {
  constructor(val) {
    this.val = val;
    this.left = null;
    this.right = null;
  }
}

function buildExampleTree() {
  // Binary tree:
  //       1
  //      / \
  //     2   3
  //    / \   \
  //   4   5   6
  const root = new TreeNode(1);
  root.left = new TreeNode(2);
  root.right = new TreeNode(3);
  root.left.left = new TreeNode(4);
  root.left.right = new TreeNode(5);
  root.right.right = new TreeNode(6);
  return root;
}

// Generator traversals for simulation
function* inorderTraversal(node) {
  if (node) {
    yield* inorderTraversal(node.left);
    yield node.val;
    yield* inorderTraversal(node.right);
  }
}

function* preorderTraversal(node) {
  if (node) {
    yield node.val;
    yield* preorderTraversal(node.left);
    yield* preorderTraversal(node.right);
  }
}

function* postorderTraversal(node) {
  if (node) {
    yield* postorderTraversal(node.left);
    yield* postorderTraversal(node.right);
    yield node.val;
  }
}

function* levelOrderTraversal(root) {
  if (!root) return;
  const queue = [root];
  while (queue.length > 0) {
    const node = queue.shift();
    yield node.val;
    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }
}

// Assign positions using inorder traversal for horizontal spacing:
function assignPositionsInOrder(root) {
  let positions = {};
  let xCounter = 0;

  function inOrderAssign(node, depth) {
    if (!node) return;
    inOrderAssign(node.left, depth + 1);
    positions[node.val] = { x: xCounter * 60 + 40, y: depth * 90 + 40 };
    xCounter++;
    inOrderAssign(node.right, depth + 1);
  }

  inOrderAssign(root, 0);
  return positions;
}

export default function BinaryTreeTraversalInfo() {
  const root = React.useMemo(() => buildExampleTree(), []);
  const positions = React.useMemo(() => assignPositionsInOrder(root), [root]);

  const speedMap = {
    "0.5x": 1000,
    "0.75x": 700,
    "1x": 500,
    "1.25x": 300,
    "1.5x": 200,
  };
  const [speedLabel, setSpeedLabel] = useState("1x");
  const [speed, setSpeed] = useState(speedMap[speedLabel]);
  const [visitedNodes, setVisitedNodes] = useState([]);
  const [currentTraversal, setCurrentTraversal] = useState(null);
  const [isRunning, setIsRunning] = useState(false);
  const traversalGenRef = useRef(null);
  const [stepInfo, setStepInfo] = useState("");

  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => {
      const next = traversalGenRef.current.next();
      if (!next.done) {
        setVisitedNodes((prev) => [...prev, next.value]);
        setStepInfo(`Visited node ${next.value}`);
      } else {
        setStepInfo(`Traversal complete: visited ${visitedNodes.length} nodes.`);
        setIsRunning(false);
      }
    }, speed);
    return () => clearInterval(interval);
  }, [isRunning, speed, visitedNodes.length]);

  const startTraversal = (type) => {
    setVisitedNodes([]);
    setCurrentTraversal(type);
    setStepInfo(`Starting ${type.charAt(0).toUpperCase() + type.slice(1)} traversal...`);
    switch (type) {
      case "inorder":
        traversalGenRef.current = inorderTraversal(root);
        break;
      case "preorder":
        traversalGenRef.current = preorderTraversal(root);
        break;
      case "postorder":
        traversalGenRef.current = postorderTraversal(root);
        break;
      case "levelorder":
        traversalGenRef.current = levelOrderTraversal(root);
        break;
      default:
        traversalGenRef.current = null;
    }
    setIsRunning(true);
  };

  function handleSpeedChange(label) {
    setSpeedLabel(label);
    setSpeed(speedMap[label]);
  }

  // Draw lines connecting nodes
  const lines = [];
  function buildLines(node) {
    if (!node) return;
    if (node.left) {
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
    if (node.right) {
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
      {/* Left panel */}
      <div className="md:w-1/2 text-gray-200 max-w-lg">
        <h2 className="text-3xl font-extrabold text-teal-400 mb-4 text-center">Binary Tree Traversal Simulation</h2>
        <p className="mb-4">
          Binary tree traversal is visiting nodes in a specific order. Methods include Inorder, Preorder, Postorder (all DFS), and Level-Order (BFS).
        </p>
        <ul className="list-disc list-inside text-gray-300 mb-8 space-y-2">
          <li><strong>Inorder:</strong> Left, Root, Right (sorted in BSTs)</li>
          <li><strong>Preorder:</strong> Root, Left, Right (tree copy)</li>
          <li><strong>Postorder:</strong> Left, Right, Root (tree deletion)</li>
          <li><strong>Level-Order:</strong> Visit nodes level by level</li>
        </ul>
        <div className="flex flex-wrap gap-3 justify-center">
          {["inorder", "preorder", "postorder", "levelorder"].map((type) => (
            <button
              key={type}
              disabled={isRunning}
              onClick={() => startTraversal(type)}
              className={`px-5 py-2 rounded font-semibold hover:opacity-80 disabled:opacity-50
                ${type === "inorder" ? "bg-teal-600" :
                  type === "preorder" ? "bg-lime-600" :
                  type === "postorder" ? "bg-purple-600" :
                  "bg-orange-600"}`}
            >
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
        </div>
        <div className="mt-6">
          <label className="block text-teal-300 font-semibold mb-1">Simulation Speed:</label>
          <div className="flex gap-3">
            {Object.keys(speedMap).map((label) => (
              <button
                key={label}
                onClick={() => handleSpeedChange(label)}
                disabled={isRunning}
                className={`px-3 py-1 rounded font-semibold border border-teal-500
                  ${speedLabel === label ? "bg-teal-600 text-white" : "bg-teal-900 text-teal-200"}
                  ${isRunning ? "opacity-50" : "hover:bg-teal-700"}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
      {/* Right panel */}
      <div className="md:w-1/2 flex flex-col items-center relative">
        <svg
          width={Math.max(...Object.values(positions).map(p => p.x)) + 60}
          height={(Math.max(...Object.values(positions).map(p => p.y)) || 90) + 60}
          className="bg-gray-900 rounded"
        >
          {lines}
          {Object.entries(positions).map(([val, pos]) => {
            const visited = visitedNodes.includes(Number(val));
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
        <div className="mt-6 p-4 bg-gray-800 rounded w-full font-mono text-teal-300 text-center min-h-10 select-text">
          {stepInfo || "Select a traversal and start simulation"}
        </div>
        {visitedNodes.length > 0 && (
          <div className="mt-3 p-3 bg-gray-700 rounded text-white font-semibold text-center select-text overflow-x-auto whitespace-nowrap w-full">
            Visited nodes in order: {visitedNodes.join(", ")}
          </div>
        )}
      </div>
    </div>
  );
}
