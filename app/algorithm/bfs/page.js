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
  // Example tree structure:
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

// Positions assigned with in-order to space nodes evenly
function assignPositions(root) {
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

function* bfsTraversal(root) {
  if (!root) return;
  const queue = [root];
  while (queue.length > 0) {
    const cur = queue.shift();
    yield cur.val;
    if (cur.left) queue.push(cur.left);
    if (cur.right) queue.push(cur.right);
  }
}

export default function BreadthFirstSearchInfo() {
  const root = React.useMemo(() => buildExampleTree(), []);
  const positions = React.useMemo(() => assignPositions(root), [root]);

  const [visited, setVisited] = useState([]);
  const [stepInfo, setStepInfo] = useState("");
  const [speedLabel, setSpeedLabel] = useState("1x");
  const speedMap = {
    "0.5x": 1000,
    "0.75x": 700,
    "1x": 500,
    "1.25x": 300,
    "1.5x": 200
  };
  const [speed, setSpeed] = useState(speedMap[speedLabel]);

  const traversalGenRef = useRef(null);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => {
      const next = traversalGenRef.current.next();
      if (!next.done) {
        setVisited(prev => [...prev, next.value]);
        setStepInfo(`Visited node ${next.value}`);
      } else {
        setStepInfo(`Breadth First Search complete. Visited ${visited.length} nodes.`);
        setIsRunning(false);
      }
    }, speed);
    return () => clearInterval(interval);
  }, [isRunning, speed, visited.length]);

  const startBFS = () => {
    if (isRunning) return;
    setVisited([]);
    traversalGenRef.current = bfsTraversal(root);
    setStepInfo("Starting Breadth First Search...");
    setIsRunning(true);
  };

  const handleSpeedChange = label => {
    setSpeedLabel(label);
    setSpeed(speedMap[label]);
  };

  // Draw lines connecting nodes
  const lines = [];
  function drawLines(node) {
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
      drawLines(node.left);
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
      drawLines(node.right);
    }
  }
  drawLines(root);

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-900 p-8 gap-8">
      {/* Left Info Panel */}
      <div className="md:w-1/2 max-w-lg text-gray-200 flex flex-col ">
        <div>
          <h2 className="text-3xl font-extrabold text-teal-400 mb-4 text-center">
            Breadth First Search (BFS) on Binary Tree
          </h2>
          <p className="mb-4">
            Breadth First Search (BFS) is an algorithm that visits all nodes at the current depth before moving to nodes at the next level. 
            Imagine exploring floors in a building floor by floor.
          </p>
          <ul className="list-disc list-inside text-gray-300 mb-6 space-y-2">
            <li>BFS uses a queue to track nodes waiting to be visited.</li>
            <li>It guarantees visiting every node in the order of increasing depth.</li>
            <li>BFS is used in shortest path problems, network broadcasting, and level-wise tree operations.</li>
          </ul>
          <p className="mb-8">
            In this visualization, click <strong>Start BFS</strong> to see nodes being visited level-by-level with animation and highlighted nodes.
          </p>
          <button
            disabled={isRunning}
            onClick={startBFS}
            className="bg-teal-600 px-6 py-2 rounded hover:bg-teal-700 disabled:opacity-50 block mx-auto mb-8"
          >
            Start BFS
          </button>
          <label className="block mb-2 font-semibold text-teal-300 text-center">Animation Speed</label>
          <div className="flex justify-center gap-3 max-w-md mx-auto mb-12">
            {Object.keys(speedMap).map(label => (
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
        <div className="bg-gray-800 rounded p-4 font-mono text-teal-300 text-center min-h-[60px] select-text">
          {stepInfo || "Click 'Start BFS' to watch traversal in action."}
        </div>
      </div>

      {/* Right Visualization Panel */}
      <div className="md:w-1/2 flex flex-col items-center overflow-x-auto">
        <svg
          width={Math.max(...Object.values(positions).map(p => p.x)) + 80}
          height={(Math.max(...Object.values(positions).map(p => p.y)) || 90) + 80}
          className="rounded bg-gray-900"
        >
          {lines}
          {Object.entries(positions).map(([val, pos]) => {
            const numVal = Number(val);
            const isVisited = visited.includes(numVal);
            return (
              <g key={val}>
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r={20}
                  fill={isVisited ? "#4ade80" : "#1e293b"}
                  stroke={isVisited ? "#16a34a" : "#475569"}
                  strokeWidth="3"
                />
                <text
                  x={pos.x}
                  y={pos.y + 6}
                  fill={isVisited ? "#000" : "#cbd5e1"}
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
        {visited.length > 0 && (
          <div className="mt-4 p-3 bg-gray-700 rounded text-white font-semibold text-center select-text overflow-x-auto whitespace-nowrap w-full max-w-lg">
            BFS visited nodes in order: {visited.join(", ")}
          </div>
        )}
      </div>
    </div>
  );
}
