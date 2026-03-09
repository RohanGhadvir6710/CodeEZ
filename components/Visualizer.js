"use client";
import React, { useEffect } from "react";
import * as d3 from "d3";

const Visualizer = () => {
  useEffect(() => {
    const svg = d3.select("#viz").attr("width", 500).attr("height", 200);
    const nodes = [
      { id: "fetch()", x: 100, y: 100 },
      { id: "await", x: 250, y: 100 },
      { id: "response", x: 400, y: 100 },
    ];

    svg
      .selectAll("circle")
      .data(nodes)
      .enter()
      .append("circle")
      .attr("cx", (d) => d.x)
      .attr("cy", (d) => d.y)
      .attr("r", 25)
      .attr("fill", "skyblue");

    svg
      .selectAll("text")
      .data(nodes)
      .enter()
      .append("text")
      .attr("x", (d) => d.x)
      .attr("y", (d) => d.y + 5)
      .attr("text-anchor", "middle")
      .text((d) => d.id);

    // Animate flow
    let i = 0;
    const animate = () => {
      svg
        .selectAll("circle")
        .attr("fill", (d, idx) => (idx === i ? "orange" : "skyblue"));
      i = (i + 1) % nodes.length;
    };
    const interval = setInterval(animate, 1000);
    return () => clearInterval(interval);
  }, []);

  return <svg id="viz"></svg>;
};

export default Visualizer;
