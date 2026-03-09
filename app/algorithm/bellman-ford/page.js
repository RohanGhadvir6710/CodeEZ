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

function bellmanFord(graph, start) {
  const distances = {};
  const previous = {};
  const steps = [];

  Object.keys(graph).forEach(node => {
    distances[node] = Infinity;
    previous[node] = null;
  });
  distances[start] = 0;

  const nodes = Object.keys(graph);
  // Relax edges up to V-1 times
  for (let i = 0; i < nodes.length - 1; i++) {
    let anyUpdate = false;
    for (const u of nodes) {
      for (const edge of graph[u]) {
        const v = edge.to;
        const w = edge.weight;
        if (distances[u] !== Infinity && distances[u] + w < distances[v]) {
          distances[v] = distances[u] + w;
          previous[v] = u;
          anyUpdate = true;
          steps.push({
            type: "update",
            edge: [u, v],
            newDist: distances[v],
            distances: { ...distances }
          });
        }
      }
    }
    if (!anyUpdate) break; // Early stop if no updates
    steps.push({ type: "iteration_end", iteration: i + 1, distances: { ...distances } });
  }

  // Negative cycle detection (optional)
  for (const u of nodes) {
    for (const edge of graph[u]) {
      const v = edge.to;
      const w = edge.weight;
      if (distances[u] !== Infinity && distances[u] + w < distances[v]) {
        steps.push({ type: "negative_cycle" });
        return { distances, previous, steps };
      }
    }
  }

  steps.push({ type: "done", distances: { ...distances } });
  return { distances, previous, steps };
}

export default function BellmanFordVisualizer() {
  const [startNode, setStartNode] = useState("A");
  const [steps, setSteps] = useState([]);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [stepInfo, setStepInfo] = useState("");
  const [speedLabel, setSpeedLabel] = useState("1x");
  const speedMap = { "0.5x": 1000, "0.75x": 700, "1x": 500, "1.25x": 300, "1.5x": 200 };
  const [speed, setSpeed] = useState(speedMap[speedLabel]);

  useEffect(() => {
    if (!isRunning || steps.length === 0) return;
    if (currentStepIndex >= steps.length) {
      setIsRunning(false);
      setStepInfo("Bellman-Ford algorithm finished.");
      return;
    }
    const timer = setTimeout(() => {
      const step = steps[currentStepIndex];
      if (step.type === "update") {
        setStepInfo(`Relax edge (${step.edge[0]} -> ${step.edge[1]}), distance updated to ${step.newDist}. Distances: ${JSON.stringify(step.distances)}`);
      } else if (step.type === "iteration_end") {
        setStepInfo(`Iteration ${step.iteration} completed. Current distances: ${JSON.stringify(step.distances)}`);
      } else if (step.type === "negative_cycle") {
        setStepInfo("Graph contains a negative weight cycle! Shortest path not well-defined.");
        setIsRunning(false);
      } else if (step.type === "done") {
        setStepInfo(`Algorithm complete. Final distances: ${JSON.stringify(step.distances)}`);
      }
      setCurrentStepIndex(currentStepIndex + 1);
    }, speed);
    return () => clearTimeout(timer);
  }, [isRunning, steps, currentStepIndex, speed]);

  const startVisualization = () => {
    const { steps } = bellmanFord(graphData, startNode);
    setSteps(steps);
    setCurrentStepIndex(0);
    setIsRunning(true);
    setStepInfo("Starting Bellman-Ford Algorithm...");
  };

  const handleSpeedChange = label => {
    setSpeedLabel(label);
    setSpeed(speedMap[label]);
  };

  const nodes = Object.keys(graphData);

  return (
    <div className="flex min-h-screen bg-gray-900 p-8 gap-8">
      {/* Left Panel - Explanations */}
      <div className="w-1/3 max-w-lg text-gray-200 overflow-y-auto">
        <h1 className="text-3xl font-extrabold text-teal-400 mb-6">Bellman-Ford Algorithm</h1>
        <p className="mb-4">
          Bellman-Ford computes shortest paths from a start node to all other nodes, even with negative edge weights.
        </p>
        <p className="mb-4">
          Unlike Dijkstra, it can handle negative edges but is slower. It uses edge relaxation repeatedly to update distances.
        </p>
        <h2 className="text-xl font-bold text-lime-400 mb-3">How It Works</h2>
        <ol className="list-decimal list-inside mb-6 space-y-2">
          <li>Initialize all distances to infinity except start node = 0.</li>
          <li>Relax all edges repeatedly (V-1 times for V nodes).</li>
          <li>If a shorter path is found through an edge, update the distance.</li>
          <li>Check for negative cycles if any edges can still be relaxed.</li>
        </ol>
        <p className="mb-4">
          This ensures accurate shortest distances or detects negative weight cycles.
        </p>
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
            // Highlight nodes updated or visited in current step
            const step = currentStepIndex > 0 && currentStepIndex <= steps.length ? steps[Math.min(currentStepIndex - 1, steps.length - 1)] : null;
            let fill = "#1e293b";
            let stroke = "#475569";
            let textFill = "#cbd5e1";

            if (step) {
              if (step.type === "update" && step.edge[1] === node) {
                fill = "#4ade80";
                stroke = "#16a34a";
                textFill = "#000000";
              } else if (step.type === "visit" && step.node === node) {
                fill = "#22c55e";
                stroke = "#15803d";
                textFill = "#000000";
              }
            }

            return (
              <g key={node}>
                <circle cx={positions[node].x} cy={positions[node].y} r="22" fill={fill} stroke={stroke} strokeWidth="3" />
                <text x={positions[node].x} y={positions[node].y + 7} fill={textFill} fontWeight="bold" fontSize="20" textAnchor="middle" pointerEvents="none">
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
