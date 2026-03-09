"use client"
import React, { useState, useEffect, useRef } from "react";

const graphData = {
  A: [{ to: "B", weight: 4 }, { to: "C", weight: 2 }],
  B: [{ to: "C", weight: 5 }, { to: "D", weight: 10 }],
  C: [{ to: "E", weight: 3 }],
  D: [{ to: "F", weight: 11 }],
  E: [{ to: "D", weight: 4 }],
  F: []
};

const positions = {
  A: { x: 80, y: 50 },
  B: { x: 200, y: 50 },
  C: { x: 80, y: 150 },
  D: { x: 320, y: 50 },
  E: { x: 200, y: 150 },
  F: { x: 400, y: 150 }
};

class MinHeap {
  constructor() {
    this.heap = [];
  }
  insert(key, value) {
    this.heap.push({ key, value });
    this.bubbleUp();
  }
  bubbleUp() {
    let idx = this.heap.length - 1;
    const element = this.heap[idx];
    while (idx > 0) {
      const parentIdx = Math.floor((idx - 1) / 2);
      const parent = this.heap[parentIdx];
      if (element.value >= parent.value) break;
      this.heap[parentIdx] = element;
      this.heap[idx] = parent;
      idx = parentIdx;
    }
  }
  extractMin() {
    const min = this.heap[0];
    const end = this.heap.pop();
    if (this.heap.length > 0) {
      this.heap[0] = end;
      this.sinkDown();
    }
    return min;
  }
  sinkDown() {
    let idx = 0;
    const length = this.heap.length;
    const element = this.heap[0];
    while (true) {
      let leftIdx = 2 * idx + 1;
      let rightIdx = 2 * idx + 2;
      let swapIdx = null;

      if (leftIdx < length) {
        if (this.heap[leftIdx].value < element.value) swapIdx = leftIdx;
      }
      if (rightIdx < length) {
        if ((swapIdx === null && this.heap[rightIdx].value < element.value) ||
            (swapIdx !== null && this.heap[rightIdx].value < this.heap[leftIdx].value)) {
          swapIdx = rightIdx;
        }
      }
      if (swapIdx === null) break;
      this.heap[idx] = this.heap[swapIdx];
      this.heap[swapIdx] = element;
      idx = swapIdx;
    }
  }
  isEmpty() {
    return this.heap.length === 0;
  }
}

function dijkstraAlgorithm(graph, start) {
  const distances = {};
  const previous = {};
  const heap = new MinHeap();
  const visitedNodes = [];
  const steps = [];

  Object.keys(graph).forEach(node => {
    distances[node] = Infinity;
    previous[node] = null;
  });
  distances[start] = 0;
  heap.insert(start, 0);

  while (!heap.isEmpty()) {
    const { key: currentNode } = heap.extractMin();

    if (visitedNodes.includes(currentNode)) continue;
    visitedNodes.push(currentNode);
    steps.push({ type: "visit", node: currentNode, distances: { ...distances } });

    for (const edge of graph[currentNode]) {
      const alt = distances[currentNode] + edge.weight;
      if (alt < distances[edge.to]) {
        distances[edge.to] = alt;
        previous[edge.to] = currentNode;
        heap.insert(edge.to, alt);
        steps.push({
          type: "update",
          node: edge.to,
          from: currentNode,
          newDistance: alt,
          distances: { ...distances }
        });
      }
    }
  }

  return { distances, previous, steps };
}

export default function DijkstraVisualizer() {
  const [startNode, setStartNode] = useState("A");
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [steps, setSteps] = useState([]);
  const [stepInfo, setStepInfo] = useState("");
  const [speedLabel, setSpeedLabel] = useState("1x");
  const speedMap = { "0.5x": 1000, "0.75x": 700, "1x": 500, "1.25x": 300, "1.5x": 200 };
  const [speed, setSpeed] = useState(speedMap[speedLabel]);

  useEffect(() => {
    if (!isRunning || steps.length === 0) return;
    if (currentStepIndex >= steps.length) {
      setIsRunning(false);
      setStepInfo("Dijkstra’s algorithm finished.");
      return;
    }
    const timer = setTimeout(() => {
      const step = steps[currentStepIndex];
      if (step.type === "visit") {
        setStepInfo(`Visiting node ${step.node}. Current shortest distances: ${JSON.stringify(step.distances)}`);
      } else if (step.type === "update") {
        setStepInfo(`Updating distance to node ${step.node} via ${step.from} with new distance ${step.newDistance}.`);
      }
      setCurrentStepIndex(currentStepIndex + 1);
    }, speed);
    return () => clearTimeout(timer);
  }, [currentStepIndex, isRunning, steps, speed]);

  const startVisualization = () => {
    const { steps } = dijkstraAlgorithm(graphData, startNode);
    setSteps(steps);
    setCurrentStepIndex(0);
    setIsRunning(true);
    setStepInfo("Starting Dijkstra's Algorithm...");
  };

  const handleSpeedChange = label => {
    setSpeedLabel(label);
    setSpeed(speedMap[label]);
  };

  const nodes = Object.keys(graphData);

  // Determine which node to highlight depending on current step
  const currentStep = isRunning && currentStepIndex > 0 && steps.length > 0 ? steps[Math.min(currentStepIndex - 1, steps.length - 1)] : null;

  return (
    <div className="flex min-h-screen bg-gray-900 p-8 gap-8">
      {/* Left Panel - Information */}
      <div className="w-1/3 max-w-lg text-gray-200 overflow-y-auto">
        <h1 className="text-3xl font-extrabold text-teal-400 mb-6">Dijkstra’s Shortest Path Algorithm</h1>
        <p className="mb-4">
          Dijkstra’s Algorithm finds shortest distances from one source node to all others in a weighted graph with non-negative weights.
        </p>
        <p className="mb-4">
          It iteratively selects the nearest unvisited node and updates distances to its neighbors using a priority queue.
        </p>
        <p className="mb-4">
          It is widely used in networking, GPS routing, robotics, and many optimization problems.
        </p>
        <h2 className="text-xl font-bold text-lime-400 my-3">How It Works</h2>
        <ol className="list-decimal list-inside mb-6 space-y-2">
          <li>Initialize distances: 0 for the source, infinity for others.</li>
          <li>Select the unvisited node with smallest distance.</li>
          <li>Update neighbors’ distances if a shorter path is found via this node.</li>
          <li>Mark node as visited and repeat until all nodes processed.</li>
        </ol>
      </div>

      {/* Right Panel - Controls and Visualization */}
      <div className="w-2/3 flex flex-col items-center">
        <div className="flex flex-wrap gap-4 mb-6 w-full justify-center">
          <select
            value={startNode}
            onChange={e => setStartNode(e.target.value)}
            disabled={isRunning}
            className="p-2 rounded text-black"
          >
            {nodes.map(node => (
              <option key={node} value={node}>{node}</option>
            ))}
          </select>

          <button
            onClick={startVisualization}
            disabled={isRunning}
            className="bg-teal-600 px-6 py-2 rounded hover:bg-teal-700 disabled:opacity-50 font-semibold"
          >
            Start Visualization
          </button>

          <div className="flex gap-3 items-center">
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

        <svg width={480} height={240} className="bg-gray-900 rounded shadow-lg border border-gray-700">
          {/* Edges */}
          {Object.entries(graphData).map(([from, edges]) =>
            edges.map(({ to, weight }) => (
              <g key={`${from}-${to}`}>
                <line
                  x1={positions[from].x}
                  y1={positions[from].y}
                  x2={positions[to].x}
                  y2={positions[to].y}
                  stroke="#4ade80"
                  strokeWidth="2"
                  markerEnd="url(#arrowhead)"
                />
                <text
                  x={(positions[from].x + positions[to].x) / 2}
                  y={(positions[from].y + positions[to].y) / 2 - 5}
                  fill="#9ca3af"
                  fontSize="12"
                  fontWeight="bold"
                  textAnchor="middle"
                  pointerEvents="none"
                >
                  {weight}
                </text>
              </g>
            ))
          )}

          <defs>
            <marker id="arrowhead" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto" fill="#4ade80">
              <path d="M0,0 L8,3 L0,6" />
            </marker>
          </defs>

          {/* Nodes */}
          {nodes.map(node => {
            const isCurrent = currentStep && currentStep.node === node;
            let fill = "#1e293b";
            let stroke = "#475569";
            let textFill = "#cbd5e1";

            if (isCurrent) {
              fill = "#4ade80";
              stroke = "#16a34a";
              textFill = "#000000";
            }

            return (
              <g key={node}>
                <circle cx={positions[node].x} cy={positions[node].y} r="22" fill={fill} stroke={stroke} strokeWidth="3" />
                <text
                  x={positions[node].x}
                  y={positions[node].y + 7}
                  fill={textFill}
                  fontWeight="bold"
                  fontSize="20"
                  textAnchor="middle"
                  pointerEvents="none"
                >
                  {node}
                </text>
              </g>
            );
          })}
        </svg>
        <p className="mt-6 max-w-3xl text-teal-300 text-center font-semibold font-mono select-text wrap-break-word px-6">
          {stepInfo}
        </p>
      </div>
    </div>
  );
}
