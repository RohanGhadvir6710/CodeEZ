"use client"
import React, { useState, useEffect, useRef } from "react";

// Sample graph edges: [from, to, weight]
const edgesData = [
  ["A", "B", 4],
  ["A", "H", 8],
  ["B", "C", 8],
  ["B", "H", 11],
  ["C", "D", 7],
  ["C", "F", 4],
  ["C", "I", 2],
  ["D", "E", 9],
  ["D", "F", 14],
  ["E", "F", 10],
  ["F", "G", 2],
  ["G", "H", 1],
  ["G", "I", 6],
  ["H", "I", 7],
];

// Positions of nodes in SVG for visualization
const positions = {
  A: { x: 50, y: 100 },
  B: { x: 130, y: 30 },
  C: { x: 230, y: 30 },
  D: { x: 330, y: 100 },
  E: { x: 330, y: 200 },
  F: { x: 230, y: 200 },
  G: { x: 130, y: 200 },
  H: { x: 50, y: 30 },
  I: { x: 340, y: 30 },
};

// Disjoint Set Union (Union Find) structure for cycle detection
class DisjointSet {
  constructor(elements) {
    this.parent = {};
    this.rank = {};
    elements.forEach(e => {
      this.parent[e] = e;
      this.rank[e] = 0;
    });
  }

  find(x) {
    if (this.parent[x] !== x) this.parent[x] = this.find(this.parent[x]);
    return this.parent[x];
  }

  union(x, y) {
    const rootX = this.find(x);
    const rootY = this.find(y);
    if (rootX === rootY) return false;

    if (this.rank[rootX] < this.rank[rootY]) this.parent[rootX] = rootY;
    else if (this.rank[rootX] > this.rank[rootY]) this.parent[rootY] = rootX;
    else {
      this.parent[rootY] = rootX;
      this.rank[rootX]++;
    }
    return true;
  }
}

function kruskalAlgorithm(edges) {
  const steps = [];
  const nodes = Array.from(new Set(edges.flatMap(e => [e[0], e[1]])));
  const ds = new DisjointSet(nodes);
  const mstEdges = [];

  // Sort edges by weight ascending
  const sortedEdges = [...edges].sort((a, b) => a[2] - b[2]);

  for (const [u, v, w] of sortedEdges) {
    steps.push({ type: "consider", edge: [u, v], weight: w });
    if (ds.union(u, v)) {
      mstEdges.push([u, v, w]);
      steps.push({ type: "add", edge: [u, v], weight: w, mst: [...mstEdges] });
    } else {
      steps.push({ type: "skip", edge: [u, v], weight: w });
    }
  }
  steps.push({ type: "done", mst: [...mstEdges] });

  return { steps, nodes, mstEdges };
}

export default function KruskalVisualizer() {
  const [steps, setSteps] = useState([]);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [stepInfo, setStepInfo] = useState("");
  const [speedLabel, setSpeedLabel] = useState("1x");
  const speedMap = { "0.5x": 1200, "0.75x": 900, "1x": 600, "1.25x": 400, "1.5x": 250 };
  const [speed, setSpeed] = useState(speedMap[speedLabel]);

  React.useEffect(() => {
    if (!isRunning || steps.length === 0) return;

    if (currentStepIndex >= steps.length) {
      setIsRunning(false);
      setStepInfo("Kruskal's algorithm completed. MST constructed.");
      return;
    }

    const timer = setTimeout(() => {
      const step = steps[currentStepIndex];
      if (step.type === "consider") {
        setStepInfo(`Considering edge (${step.edge[0]} - ${step.edge[1]}) with weight ${step.weight}.`);
      } else if (step.type === "add") {
        setStepInfo(`Edge (${step.edge[0]} - ${step.edge[1]}) added to MST.`);
      } else if (step.type === "skip") {
        setStepInfo(`Edge (${step.edge[0]} - ${step.edge[1]}) skipped (cycle detected).`);
      } else if (step.type === "done") {
        setStepInfo("Minimum Spanning Tree construction completed.");
      }
      setCurrentStepIndex(currentStepIndex + 1);
    }, speed);

    return () => clearTimeout(timer);
  }, [isRunning, currentStepIndex, steps, speed]);

  const startVisualization = () => {
    const { steps } = kruskalAlgorithm(edgesData);
    setSteps(steps);
    setCurrentStepIndex(0);
    setIsRunning(true);
    setStepInfo("Starting Kruskal's Algorithm...");
  };

  const handleSpeedChange = label => {
    setSpeedLabel(label);
    setSpeed(speedMap[label]);
  };

  // Get edges on MST in current step for highlighting
  const mstEdges =
    currentStepIndex > 0 && steps.length > 0 && currentStepIndex - 1 < steps.length ? (
      steps[currentStepIndex - 1].mst || []
    ) : [];

  // Render edges with highlighting for MST edges or skipped edges
  function renderEdges() {
    return edgesData.map(([u, v, w]) => {
      const inMST = mstEdges.some(([mU, mV]) =>
        (mU === u && mV === v) || (mU === v && mV === u)
      );

      const strokeColor = inMST ? "#22c55e" : "#4ade80";
      const strokeDash = inMST ? "0" : "4 4";

      return (
        <g key={`${u}-${v}`}>
          <line
            x1={positions[u].x}
            y1={positions[u].y}
            x2={positions[v].x}
            y2={positions[v].y}
            stroke={strokeColor}
            strokeWidth={inMST ? 4 : 2}
            strokeDasharray={strokeDash}
            markerEnd="url(#arrowhead)"
          />
          <text
            x={(positions[u].x + positions[v].x) / 2}
            y={(positions[u].y + positions[v].y) / 2 - 8}
            fill="#9ca3af"
            fontSize="12"
            fontWeight="bold"
            textAnchor="middle"
            pointerEvents="none"
          >
            {w}
          </text>
        </g>
      );
    });
  }

  // Render all nodes
  function renderNodes() {
    return Object.keys(positions).map(node => (
      <g key={node}>
        <circle cx={positions[node].x} cy={positions[node].y} r="22" fill="#1e293b" stroke="#475569" strokeWidth="3" />
        <text
          x={positions[node].x}
          y={positions[node].y + 7}
          fill="#cbd5e1"
          fontWeight="bold"
          fontSize="18"
          textAnchor="middle"
          pointerEvents="none"
        >
          {node}
        </text>
      </g>
    ));
  }

  return (
    <div className="flex min-h-screen bg-gray-900 p-8 gap-8">
      {/* Left Info Panel */}
      <div className="w-1/3 max-w-lg text-gray-200 overflow-y-auto prose prose-invert">
        <h1 className="text-3xl font-extrabold text-teal-400 mb-6">Kruskal's Minimum Spanning Tree Algorithm</h1>
        <p>
          Kruskal’s Algorithm finds the minimum spanning tree (MST) of a connected graph by selecting edges in increasing order of weight without forming cycles.
        </p>
        <h2 className="text-xl font-bold text-lime-400 mt-6 mb-3">How It Works</h2>
        <ol className="list-decimal list-inside space-y-2">
          <li>Sort all edges by weight in ascending order.</li>
          <li>Iteratively add the smallest edge that does not form a cycle (using Union-Find for cycle detection).</li>
          <li>Continue until all nodes connected (MST formed).</li>
        </ol>
        <p>This greedy algorithm efficiently finds a minimal total weight spanning tree.</p>
      </div>

      {/* Right Controls and Visualization */}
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

        <svg width={400} height={230} className="rounded bg-gray-900 shadow-lg border border-gray-700 relative">
          <defs>
            <marker id="arrowhead" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto" fill="#4ade80">
              <path d="M0,0 L8,3 L0,6" />
            </marker>
          </defs>

          {renderEdges()}
          {renderNodes()}
        </svg>

        <p className="mt-6 max-w-3xl text-teal-300 text-center font-semibold font-mono select-text wrap-break-word px-6">
          {stepInfo}
        </p>
      </div>
    </div>
  );
}
