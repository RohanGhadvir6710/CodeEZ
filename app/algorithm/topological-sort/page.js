"use client"
import React, { useState, useEffect, useRef } from "react";

// Directed acyclic graph (DAG) edges for topo sort
const graphData = {
  A: ["C"],
  B: ["C", "D"],
  C: ["E"],
  D: ["F"],
  E: ["H", "F"],
  F: ["G"],
  G: [],
  H: []
};

// Positions for visualization
const positions = {
  A: { x: 50, y: 200 },
  B: { x: 50, y: 100 },
  C: { x: 180, y: 150 },
  D: { x: 180, y: 80 },
  E: { x: 300, y: 200 },
  F: { x: 380, y: 140 },
  G: { x: 460, y: 140 },
  H: { x: 380, y: 240 }
};

function topologicalSortWithSteps(graph) {
  const inDegree = {};
  const nodes = Object.keys(graph);
  const steps = [];
  const visitedOrder = [];

  nodes.forEach(node => {
    inDegree[node] = 0;
  });

  // Calculate in-degree for each node
  for (const node of nodes) {
    for (const neighbor of graph[node]) {
      inDegree[neighbor]++;
    }
  }

  const queue = [];
  for (const node of nodes) {
    if (inDegree[node] === 0) {
      queue.push(node);
      steps.push({ type: "enqueue", node, inDegree: { ...inDegree } });
    }
  }

  while (queue.length > 0) {
    const current = queue.shift();
    visitedOrder.push(current);
    steps.push({ type: "visit", node: current, order: [...visitedOrder] });
    for (const neighbor of graph[current]) {
      inDegree[neighbor]--;
      steps.push({ type: "decrement", edge: [current, neighbor], inDegree: { ...inDegree } });
      if (inDegree[neighbor] === 0) {
        queue.push(neighbor);
        steps.push({ type: "enqueue", node: neighbor, inDegree: { ...inDegree } });
      }
    }
  }

  if (visitedOrder.length !== nodes.length) {
    steps.push({ type: "cycle" }); // Cycle detected
  } else {
    steps.push({ type: "done", order: visitedOrder });
  }

  return { steps, nodes };
}

export default function TopologicalSortVisualizer() {
  const { steps: initialSteps, nodes } = React.useMemo(() => topologicalSortWithSteps(graphData), []);
  const [steps, setSteps] = useState([]);
  const [isRunning, setIsRunning] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [stepInfo, setStepInfo] = useState("");
  const [speedLabel, setSpeedLabel] = useState("1x");
  const speedMap = { "0.5x": 1200, "0.75x": 900, "1x": 600, "1.25x": 400, "1.5x": 250 };
  const [speed, setSpeed] = useState(speedMap[speedLabel]);

  React.useEffect(() => {
    if (!isRunning || steps.length === 0) return;

    if (currentStepIndex >= steps.length) {
      setIsRunning(false);
      setStepInfo("Topological Sort complete.");
      return;
    }

    const timer = setTimeout(() => {
      const step = steps[currentStepIndex];
      switch (step.type) {
        case "enqueue":
          setStepInfo(`Node ${step.node} has in-degree zero and is added to the queue.`);
          break;
        case "visit":
          setStepInfo(`Visiting node ${step.node}. Current topological order: ${step.order.join(", ")}`);
          break;
        case "decrement":
          setStepInfo(`Decrement in-degree of node ${step.edge[1]} (from edge ${step.edge[0]} -> ${step.edge[1]}).`);
          break;
        case "cycle":
          setStepInfo("Cycle detected! Topological sort not possible.");
          break;
        case "done":
          setStepInfo(`Topological sort finished successfully. Order: ${step.order.join(", ")}`);
          break;
        default:
          setStepInfo("");
      }
      setCurrentStepIndex(i => i + 1);
    }, speed);

    return () => clearTimeout(timer);
  }, [isRunning, currentStepIndex, steps, speed]);

  const startVisualization = () => {
    setSteps(initialSteps);
    setCurrentStepIndex(0);
    setIsRunning(true);
    setStepInfo("Starting Topological Sort...");
  };

  const changeSpeed = label => {
    setSpeedLabel(label);
    setSpeed(speedMap[label]);
  };

  // Render edges (arrows) in the DAG
  function renderEdges() {
    const edgeElements = [];
    for (const from of nodes) {
      for (const to of graphData[from]) {
        edgeElements.push(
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
          </g>
        );
      }
    }
    return edgeElements;
  }

  // Highlight visited nodes in current step
  const visitedNodes = [];
  if (currentStepIndex > 0 && currentStepIndex <= steps.length) {
    for (let i = 0; i < currentStepIndex; i++) {
      const step = steps[i];
      if (step.type === "visit") visitedNodes.push(step.node);
    }
  }

  return (
    <div className="flex min-h-screen bg-gray-900 p-8 gap-8">
      {/* Left Info Panel */}
      <div className="w-1/3 max-w-lg text-gray-200 prose prose-invert overflow-y-auto">
        <h1 className="text-3xl font-extrabold text-teal-400 mb-6">Topological Sort</h1>
        <p>
          Topological Sort orders nodes in a Directed Acyclic Graph (DAG) so that for every directed edge from A to B, A comes before B in the ordering.
        </p>
        <h2 className="text-xl font-bold text-lime-400 mt-6">How It Works</h2>
        <ol className="list-decimal list-inside space-y-2 mb-6">
          <li>Compute in-degree (number of incoming edges) for all nodes.</li>
          <li>Add nodes with in-degree zero to a queue.</li>
          <li>Repeatedly remove a node from the queue, add it to the sorted order, and decrement in-degree of its neighbors.</li>
          <li>Enqueue any neighbors whose in-degree drops to zero.</li>
          <li>If all nodes are processed, a valid topological order is produced; otherwise, a cycle exists.</li>
        </ol>
        <p>Topological sort is widely used in build tools, scheduling, and resolving dependencies.</p>
      </div>

      {/* Right Panel Controls & Visualization */}
      <div className="w-2/3 flex flex-col items-center">
        <div className="mb-2 w-full flex justify-center">
          <button
            onClick={startVisualization}
            disabled={isRunning}
            className="bg-teal-600 px-6 py-2 rounded font-semibold hover:bg-teal-700 disabled:opacity-50"
          >
            Start Visualization
          </button>
        </div>
        <div className="mb-6 w-full flex justify-center gap-3">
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

        <svg width={400} height={280} className="rounded bg-gray-900 shadow-lg border border-gray-700 relative">
          <defs>
            <marker id="arrowhead" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto" fill="#4ade80">
              <path d="M0,0 L8,3 L0,6" />
            </marker>
          </defs>
          {renderEdges()}
          {nodes.map(node => (
            <g key={node}>
              <circle
                cx={positions[node].x}
                cy={positions[node].y}
                r={20}
                fill={visitedNodes.includes(node) ? "#4ade80" : "#1e293b"}
                stroke={visitedNodes.includes(node) ? "#16a34a" : "#475569"}
                strokeWidth="3"
              />
              <text
                x={positions[node].x}
                y={positions[node].y + 6}
                fill={visitedNodes.includes(node) ? "#000" : "#cbd5e1"}
                fontWeight="bold"
                fontSize="18"
                textAnchor="middle"
                pointerEvents="none"
              >
                {node}
              </text>
            </g>
          ))}
        </svg>

        <p className="mt-6 max-w-3xl text-teal-300 text-center font-semibold font-mono select-text wrap-break-word px-6">
          {stepInfo}
        </p>
      </div>
    </div>
  );
}
