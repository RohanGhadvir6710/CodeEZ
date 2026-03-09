"use client";
import * as d3 from "d3";
import { useEffect, useRef } from "react";

export default function CodeVisualizer({ currentLine, totalLines }) {
  const svgRef = useRef();

  useEffect(() => {
    const svg = d3.select(svgRef.current);
    const width = Math.min(900, window.innerWidth - 120);
    const height = 140;
    svg.attr("width", width).attr("height", height);

    // clear previous
    svg.selectAll("*").remove();

    // layout
    const margin = { left: 30, right: 30 };
    const xScale = d3
      .scaleLinear()
      .domain([1, Math.max(1, totalLines)])
      .range([margin.left, width - margin.right]);
    const y = height / 2;

    // build nodes data (one node per line)
    const nodes = Array.from({ length: totalLines }, (_, i) => ({
      id: i + 1,
      x: xScale(i + 1),
      y,
    }));

    // draw connectors
    svg
      .append("g")
      .selectAll("line")
      .data(nodes.slice(1))
      .join("line")
      .attr("x1", (d, i) => nodes[i].x)
      .attr("x2", (d) => d.x)
      .attr("y1", y)
      .attr("y2", y)
      .attr("stroke", "#94a3b8")
      .attr("stroke-width", 2)
      .attr("opacity", 0.6);

    // draw nodes (circles)
    svg
      .append("g")
      .selectAll("circle")
      .data(nodes)
      .join("circle")
      .attr("cx", (d) => d.x)
      .attr("cy", (d) => d.y)
      .attr("r", (d) => (d.id === currentLine ? 16 : 12))
      .attr("fill", (d) => (d.id === currentLine ? "#8b5cf6" : "#475569"))
      .attr("stroke", (d) => (d.id === currentLine ? "#fff" : "#cbd5e1"))
      .attr("stroke-width", 1.5)
      .transition()
      .duration(250);

    // labels under nodes
    svg
      .append("g")
      .selectAll("text")
      .data(nodes)
      .join("text")
      .attr("x", (d) => d.x)
      .attr("y", (d) => d.y + 36)
      .attr("text-anchor", "middle")
      .attr("font-size", 11)
      .attr("fill", (d) => (d.id === currentLine ? "#e6e6ff" : "#94a3b8"))
      .text((d) => (d.id === currentLine ? `Line ${d.id}` : `${d.id}`));

    // small pulse on current node
    const currentNode = nodes.find((n) => n.id === currentLine);
    if (currentNode) {
      const pulse = svg
        .append("circle")
        .attr("cx", currentNode.x)
        .attr("cy", currentNode.y)
        .attr("r", 0)
        .attr("fill", "#8b5cf6")
        .attr("opacity", 0.18);

      pulse
        .transition()
        .duration(400)
        .attr("r", 40)
        .attr("opacity", 0)
        .remove();
    }
  }, [currentLine, totalLines]);

  return (
    <div className="mt-6 mx-auto max-w-4xl">
      <h3 className="text-sm text-purple-300 mb-2">Execution Flow</h3>
      <svg ref={svgRef} style={{ width: "100%", height: 140 }} />
    </div>
  );
}
