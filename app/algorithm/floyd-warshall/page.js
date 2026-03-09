"use client"
import React, { useState, useEffect, useRef } from "react";

const INF = Infinity;
const nodes = ["A", "B", "C", "D"];
const graph = [
  [0, 3, INF, 7],
  [8, 0, 2, INF],
  [5, INF, 0, 1],
  [2, INF, INF, 0],
];

const positions = {
  A: { x: 80, y: 50 },
  B: { x: 240, y: 50 },
  C: { x: 80, y: 150 },
  D: { x: 240, y: 150 },
};

function floydWarshallWithSteps(graph) {
  const V = graph.length;
  let dist = graph.map(row => row.slice());
  let steps = [];

  for (let k = 0; k < V; k++) {
    let updatedThisIteration = false;
    for (let i = 0; i < V; i++) {
      for (let j = 0; j < V; j++) {
        if (dist[i][k] + dist[k][j] < dist[i][j]) {
          const oldDist = dist[i][j];
          dist[i][j] = dist[i][k] + dist[k][j];
          steps.push({
            type: "update",
            iteration: k + 1,
            from: nodes[i],
            to: nodes[j],
            via: nodes[k],
            oldDist,
            newDist: dist[i][j],
            distMatrix: dist.map(row => row.slice()),
          });
          updatedThisIteration = true;
        }
      }
    }
    steps.push({ type: "iteration_end", iteration: k + 1, distMatrix: dist.map(row => row.slice()), updated: updatedThisIteration });
  }
  steps.push({ type: "done", distMatrix: dist.map(row => row.slice()) });
  return { dist, steps };
}

export default function FloydWarshallVisualizer() {
  const [steps, setSteps] = useState([]);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [stepInfo, setStepInfo] = useState("");
  const [speedLabel, setSpeedLabel] = useState("1x");
  const speedMap = { "0.5x": 1200, "0.75x": 800, "1x": 500, "1.25x": 300, "1.5x": 200 };
  const [speed, setSpeed] = useState(speedMap[speedLabel]);
  const intervalRef = useRef(null);

  React.useEffect(() => {
    if (!isRunning) return;

    intervalRef.current = setInterval(() => {
      if (currentStepIndex >= steps.length) {
        clearInterval(intervalRef.current);
        setIsRunning(false);
        setStepInfo("Floyd-Warshall algorithm completed.");
        return;
      }

      const step = steps[currentStepIndex];
      if (step.type === "update") {
        setStepInfo(
          `Iteration k=${step.iteration}: Updated distance from node ${step.from} to ${step.to} ` +
          `via ${step.via} from ${step.oldDist} to ${step.newDist}.`
        );
      } else if (step.type === "iteration_end") {
        if (step.updated) setStepInfo(`Iteration k=${step.iteration} completed with updates.`);
        else setStepInfo(`Iteration k=${step.iteration} completed with no updates.`);
      } else if (step.type === "done") {
        setStepInfo("All pairs shortest paths computed.");
      }
      setCurrentStepIndex(prev => prev + 1);
    }, speed);

    return () => clearInterval(intervalRef.current);
  }, [isRunning, currentStepIndex, steps, speed]);

  function startVisualization() {
    const { steps } = floydWarshallWithSteps(graph);
    setSteps(steps);
    setCurrentStepIndex(0);
    setIsRunning(true);
    setStepInfo("Starting Floyd-Warshall Algorithm...");
  }

  function changeSpeed(label) {
    setSpeedLabel(label);
    setSpeed(speedMap[label]);
  }

  function renderEdges() {
    const edges = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = 0; j < nodes.length; j++) {
        if (i !== j) {
          edges.push(
            <g key={`${nodes[i]}-${nodes[j]}`}>
              <line
                x1={positions[nodes[i]].x}
                y1={positions[nodes[i]].y}
                x2={positions[nodes[j]].x}
                y2={positions[nodes[j]].y}
                stroke="#4ade80"
                strokeWidth="2"
                markerEnd="url(#arrowhead)"
                strokeDasharray={graph[i][j] === INF ? "5 5" : ""}
              />
              <text
                x={(positions[nodes[i]].x + positions[nodes[j]].x) / 2}
                y={(positions[nodes[i]].y + positions[nodes[j]].y) / 2 - 8}
                fill="#9ca3af"
                fontSize="12"
                fontWeight="bold"
                textAnchor="middle"
                pointerEvents="none"
              >
                {graph[i][j] === INF ? "∞" : graph[i][j]}
              </text>
            </g>
          );
        }
      }
    }
    return edges;
  }

  function renderNodes() {
    return nodes.map(node => {
      const step = currentStepIndex > 0 && currentStepIndex <= steps.length ? steps[Math.min(currentStepIndex - 1, steps.length - 1)] : null;
      let fill = "#1e293b";
      let stroke = "#475569";
      let textFill = "#cbd5e1";

      if (step) {
        if (step.type === "update" && (step.from === node || step.to === node || step.via === node)) {
          fill = "#4ade80";
          stroke = "#16a34a";
          textFill = "#000000";
        } else if (step.type === "iteration_end" || step.type === "done") {
          fill = "#22c55e";
          stroke = "#15803d";
          textFill = "#000000";
        }
      }
      return (
        <g key={node}>
          <circle cx={positions[node].x} cy={positions[node].y} r="22" fill={fill} stroke={stroke} strokeWidth="3" />
          <text
            x={positions[node].x}
            y={positions[node].y + 7}
            fill={textFill}
            fontWeight="bold"
            fontSize="18"
            textAnchor="middle"
            pointerEvents="none"
          >
            {node}
          </text>
        </g>
      );
    });
  }

  return (
    <div className="flex min-h-screen bg-gray-900 p-8 gap-8">
      {/* Left Panel - Information */}
      <div className="w-1/3 max-w-lg text-gray-200 overflow-y-auto prose prose-invert">
        <h1 className="text-3xl font-extrabold text-teal-400 mb-6">Floyd-Warshall Algorithm</h1>
        <p>
          Floyd-Warshall computes shortest paths between all pairs of nodes in a graph. It can handle negative weights and is based on dynamic programming.
        </p>
        <h2 className="text-xl font-bold text-lime-400 mt-6 mb-3">How It Works</h2>
        <ol className="list-decimal list-inside space-y-2 mb-6">
          <li>Start with the given graph’s distance matrix.</li>
          <li>Use three nested loops: For each intermediate node k, check if path from i to j through k is shorter than direct i to j.</li>
          <li>Update distances if a shorter path is found.</li>
          <li>Continue until shortest paths for every pair of nodes are found.</li>
        </ol>
        <p>This algorithm is useful for graphs with multiple paths and negative edge weights (but no negative cycles).</p>
      </div>

      {/* Right Panel - Controls and Visualization */}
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

        <svg width={360} height={220} className="rounded bg-gray-900 shadow-lg border border-gray-700 relative">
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
