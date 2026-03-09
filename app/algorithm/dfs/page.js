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
  // Example tree:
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

function assignPositions(root) {
  let positions = {};
  let xCounter = 0;

  function inOrder(node, depth) {
    if (!node) return;
    inOrder(node.left, depth + 1);
    positions[node.val] = { x: xCounter * 60 + 40, y: depth * 80 + 40 };
    xCounter++;
    inOrder(node.right, depth + 1);
  }
  inOrder(root, 0);
  return positions;
}

function* dfsTraversal(root) {
  if (!root) return;
  const stack = [root];
  while (stack.length > 0) {
    const node = stack.pop();
    yield node.val;
    if (node.right) stack.push(node.right);
    if (node.left) stack.push(node.left);
  }
}

export default function DepthFirstSearchInfo() {
  const root = React.useMemo(() => buildExampleTree(), []);
  const positions = React.useMemo(() => assignPositions(root), [root]);

  const [visited, setVisited] = useState([]);
  const [stepText, setStepText] = useState("");
  const [speedLabel, setSpeedLabel] = useState("1x");
  const speedMap = { "0.5x": 1000, "0.75x": 700, "1x": 500, "1.25x": 300, "1.5x": 200 };
  const [speed, setSpeed] = useState(speedMap[speedLabel]);
  const traversalGenRef = useRef(null);
  const [isRunning, setIsRunning] = useState(false);

  // Detailed layman-friendly informational content with headings and paragraphs
  const infoContent = (
    <>
      <h2 className="text-2xl font-bold text-teal-400 mb-4">What is Depth First Search (DFS)?</h2>
      <p className="mb-4 text-gray-300">
        Depth First Search (DFS) is a way to traverse or explore the nodes of a tree or graph by moving as deep as possible down each branch before backtracking.
      </p>
      <p className="mb-4 text-gray-300">
        Imagine exploring a maze by always moving forward until you hit a dead end, then going back and trying other paths until all are explored.
      </p>
      <h3 className="text-xl font-semibold text-lime-400 mb-3">How Does DFS Work?</h3>
      <p className="mb-4 text-gray-300">
        DFS starts at the root node, visits it, then recursively traverses the left subtree followed by the right subtree. This traversal is called preorder traversal.
      </p>
      <pre className="bg-gray-800 rounded p-4 mb-4 text-sm font-mono text-teal-300 overflow-x-auto">
{`function dfs(node) {
  if (node === null) return;
  visit(node);
  dfs(node.left);
  dfs(node.right);
}`}
      </pre>
      <p className="mb-6 text-gray-300">
        It uses a stack data structure either explicitly or via recursion to keep track of nodes to visit next.
      </p>
      <h3 className="text-xl font-semibold text-lime-400 mb-3">When is DFS Useful?</h3>
      <ul className="list-disc list-inside mb-6 text-gray-300">
        <li>Solving puzzles and mazes</li>
        <li>Traversing file systems</li>
        <li>Checking connectivity in graphs</li>
        <li>Performing topological sorting</li>
      </ul>
      <p className="mb-3 text-gray-300 italic font-light">
        Use the interactive panel on the right to start DFS traversal on a sample binary tree and watch the step-by-step nodes visited.
      </p>
    </>
  );

  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => {
      const next = traversalGenRef.current.next();
      if (!next.done) {
        setVisited(prev => [...prev, next.value]);
        setStepText(`Visited node ${next.value}`);
      } else {
        setStepText(`DFS complete! Visited ${visited.length} nodes.`);
        setIsRunning(false);
      }
    }, speed);
    return () => clearInterval(interval);
  }, [isRunning, speed, visited.length]);

  const startDFS = () => {
    if (isRunning) return;
    setVisited([]);
    traversalGenRef.current = dfsTraversal(root);
    setStepText("Starting Depth First Search...");
    setIsRunning(true);
  };

  const changeSpeed = label => {
    setSpeedLabel(label);
    setSpeed(speedMap[label]);
  };

  const lines = [];
  function buildLines(node) {
    if (!node) return;
    if (node.left && positions[node.left.val]) {
      lines.push(<line key={`${node.val}-${node.left.val}`} x1={positions[node.val].x} y1={positions[node.val].y} x2={positions[node.left.val].x} y2={positions[node.left.val].y} stroke="#4ade80" strokeWidth="2" />);
      buildLines(node.left);
    }
    if (node.right && positions[node.right.val]) {
      lines.push(<line key={`${node.val}-${node.right.val}`} x1={positions[node.val].x} y1={positions[node.val].y} x2={positions[node.right.val].x} y2={positions[node.right.val].y} stroke="#4ade80" strokeWidth="2" />);
      buildLines(node.right);
    }
  }
  buildLines(root);

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-900 p-8 gap-8">
      {/* Left: Detailed information panel */}
      <div className="md:w-1/2 max-w-lg text-gray-200 overflow-y-auto">
        {infoContent}
      </div>

      {/* Right: Interactive simulation panel */}
      <div className="md:w-1/2 flex flex-col items-center">
        <button disabled={isRunning} onClick={startDFS} className="bg-teal-600 px-6 py-2 rounded font-semibold hover:bg-teal-700 disabled:opacity-50 mb-6">
          Start DFS
        </button>
        <div className="flex justify-center gap-3 mb-6">
          {Object.keys(speedMap).map(label => (
            <button key={label} onClick={() => changeSpeed(label)} disabled={isRunning}
              className={`px-3 py-1 rounded font-semibold border border-teal-500
              ${speedLabel === label ? "bg-teal-600 text-white" : "bg-teal-900 text-teal-200"}
              ${isRunning ? "opacity-50" : "hover:bg-teal-700"}`}>
              {label}
            </button>
          ))}
        </div>
        <svg width={Math.max(...Object.values(positions).map(p => p.x)) + 80} height={(Math.max(...Object.values(positions).map(p => p.y)) || 90) + 80} className="rounded bg-gray-900">
          {lines}
          {Object.entries(positions).map(([val, pos]) => {
            const valNum = Number(val);
            const isVisited = visited.includes(valNum);
            return (
              <g key={val}>
                <circle cx={pos.x} cy={pos.y} r={20} fill={isVisited ? "#4ade80" : "#1e293b"} stroke={isVisited ? "#16a34a" : "#475569"} strokeWidth="3" />
                <text x={pos.x} y={pos.y + 6} fill={isVisited ? "#000" : "#cbd5e1"} fontWeight="bold" fontSize="18" textAnchor="middle" pointerEvents="none">{val}</text>
              </g>
            );
          })}
        </svg>
        {visited.length > 0 && (
          <div className="mt-4 p-3 bg-gray-700 rounded text-white font-semibold text-center select-text overflow-x-auto whitespace-nowrap w-full max-w-lg">
            DFS visited nodes in order: {visited.join(", ")}
          </div>
        )}
      </div>
    </div>
  );
}
