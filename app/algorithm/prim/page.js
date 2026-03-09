"use client"
import React, { useState, useEffect, useRef } from "react";

// Graph represented as adjacency lists: node -> array of {to, weight}
const graphData = {
  A: [{ to: "B", weight: 4 }, { to: "H", weight: 8 }],
  B: [{ to: "A", weight: 4 }, { to: "H", weight: 11 }, { to: "C", weight: 8 }],
  C: [{ to: "B", weight: 8 }, { to: "I", weight: 2 }, { to: "D", weight: 7 }, { to: "F", weight: 4 }],
  D: [{ to: "C", weight: 7 }, { to: "F", weight: 14 }, { to: "E", weight: 9 }],
  E: [{ to: "D", weight: 9 }, { to: "F", weight: 10 }],
  F: [{ to: "E", weight: 10 }, { to: "D", weight: 14 }, { to: "C", weight: 4 }, { to: "G", weight: 2 }],
  G: [{ to: "F", weight: 2 }, { to: "H", weight: 1 }, { to: "I", weight: 6 }],
  H: [{ to: "A", weight: 8 }, { to: "B", weight: 11 }, { to: "G", weight: 1 }, { to: "I", weight: 7 }],
  I: [{ to: "C", weight: 2 }, { to: "G", weight: 6 }, { to: "H", weight: 7 }],
};

// Node positions for SVG visualization
const positions = {
  A: { x: 50, y: 100 },
  B: { x: 125, y: 40 },
  C: { x: 220, y: 40 },
  D: { x: 320, y: 100 },
  E: { x: 320, y: 190 },
  F: { x: 220, y: 190 },
  G: { x: 120, y: 190 },
  H: { x: 50, y: 40 },
  I: { x: 260, y: 120 },
};

function primAlgorithm(graph, start) {
  const nodes = Object.keys(graph);
  const mstSet = new Set();
  const mstEdges = [];
  const steps = [];

  const distances = {};
  const parents = {};

  nodes.forEach(node => {
    distances[node] = Infinity;
    parents[node] = null;
  });
  distances[start] = 0;

  while (mstSet.size < nodes.length) {
    // Select min distance node not in MST
    let u = null;
    let minDist = Infinity;
    for (const node of nodes) {
      if (!mstSet.has(node) && distances[node] < minDist) {
        minDist = distances[node];
        u = node;
      }
    }
    if (u === null) break;

    mstSet.add(u);
    steps.push({
      type: "add_node",
      node: u,
      mstEdges: [...mstEdges],
      distances: { ...distances },
      parents: { ...parents },
    });
    if (parents[u] !== null) {
      mstEdges.push([parents[u], u]);
      steps.push({
        type: "add_edge",
        edge: [parents[u], u],
        mstEdges: [...mstEdges],
      });
    }

    for (const neighbor of graph[u]) {
      if (!mstSet.has(neighbor.to) && neighbor.weight < distances[neighbor.to]) {
        distances[neighbor.to] = neighbor.weight;
        parents[neighbor.to] = u;
        steps.push({
          type: "update_distance",
          node: neighbor.to,
          from: u,
          newDist: neighbor.weight,
          distances: { ...distances },
        });
      }
    }
  }
  steps.push({ type: "done", mstEdges: [...mstEdges], distances: { ...distances } });
  return { mstEdges, steps, nodes };
}

export default function PrimVisualizer() {
  const [steps, setSteps] = useState([]);
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [stepInfo, setStepInfo] = useState("");
  const [speedLabel, setSpeedLabel] = useState("1x");
  const speedMap = { "0.5x": 1200, "0.75x": 900, "1x": 600, "1.25x": 400, "1.5x": 250 };
  const [speed, setSpeed] = useState(speedMap[speedLabel]);
  const [startNode, setStartNode] = useState("A");

  React.useEffect(() => {
    if (!isRunning || steps.length === 0) return;
    if (currentStepIdx >= steps.length) {
      setIsRunning(false);
      setStepInfo("Prim's algorithm completed. MST constructed.");
      return;
    }

    const timer = setTimeout(() => {
      const step = steps[currentStepIdx];
      switch (step.type) {
        case "add_node":
          setStepInfo(`Added node ${step.node} to MST.`);
          break;
        case "add_edge":
          setStepInfo(`Added edge (${step.edge[0]} - ${step.edge[1]}) to MST.`);
          break;
        case "update_distance":
          setStepInfo(`Updated distance to node ${step.node} via ${step.from} with new distance ${step.newDist}.`);
          break;
        case "done":
          setStepInfo("MST construction complete.");
          break;
        default:
          setStepInfo("");
      }
      setCurrentStepIdx(idx => idx + 1);
    }, speed);

    return () => clearTimeout(timer);
  }, [isRunning, currentStepIdx, steps, speed]);

  const startVisualization = () => {
    const { steps } = primAlgorithm(graphData, startNode);
    setSteps(steps);
    setCurrentStepIdx(0);
    setIsRunning(true);
    setStepInfo("Starting Prim's Algorithm...");
  };

  const changeSpeed = (label) => {
    setSpeedLabel(label);
    setSpeed(speedMap[label]);
  };

  // Current MST edges for highlighting
  const currentMSTEdges = currentStepIdx > 0 && currentStepIdx <= steps.length ? steps[Math.min(currentStepIdx - 1, steps.length - 1)].mstEdges || [] : [];

  function renderEdges() {
    return edgesData().map(([u, v, w]) => {
      const inMST = currentMSTEdges.some(([mU, mV]) => (mU === u && mV === v) || (mU === v && mV === u));
      return (
        <g key={`${u}-${v}`}>
          <line
            x1={positions[u].x}
            y1={positions[u].y}
            x2={positions[v].x}
            y2={positions[v].y}
            stroke={inMST ? "#22c55e" : "#4ade80"}
            strokeWidth={inMST ? 4 : 2}
            strokeDasharray={inMST ? "0" : "5 5"}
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

  // We derive edges list from adjacency for rendering
  function edgesData() {
    const eds = [];
    Object.entries(graphData).forEach(([u, edges]) => {
      edges.forEach(({ to: v, weight: w }) => {
        // To prevent duplicates in undirected graph, add one direction only
        const edgeExists = eds.some(([a, b]) => (a === u && b === v) || (a === v && b === u));
        if (!edgeExists) eds.push([u, v, w]);
      });
    });
    return eds;
  }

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
      {/* Left Panel Info */}
      <div className="w-1/3 max-w-lg prose prose-invert text-gray-200 overflow-y-auto">
        <h1 className="text-3xl font-extrabold text-teal-400 mb-6">Prim’s Minimum Spanning Tree Algorithm</h1>
        <p>
          Prim’s Algorithm builds a Minimum Spanning Tree (MST) by growing a single tree, starting from an arbitrary vertex and adding the cheapest edge from the tree to a vertex outside it.
        </p>
        <h2 className="text-xl font-bold text-lime-400 mb-3">How Prim's Algorithm Works:</h2>
        <ol className="list-decimal list-inside space-y-2 mb-6">
          <li>Start with one vertex, mark it as part of MST.</li>
          <li>Find the least weighted edge that connects a vertex in MST to one outside MST.</li>
          <li>Add this edge and vertex to MST.</li>
          <li>Repeat until all vertices are included.</li>
        </ol>
        <p>This greedy approach produces a minimum-weight spanning tree connecting all vertices.</p>
      </div>

      {/* Right Panel Controls & Visualization */}
      <div className="w-2/3 flex flex-col items-center">
        <div className="mb-2 w-full flex justify-center">
          <button
            onClick={startVisualization}
            disabled={isRunning}
            className="bg-teal-600 px-6 py-2 rounded text-white font-semibold hover:bg-teal-700 disabled:opacity-50"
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
