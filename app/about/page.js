"use client";
import { motion } from "framer-motion";
import { Code2, Sparkles, Cpu, Heart, Globe } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="relative min-h-screen text-white py-16 px-6 overflow-hidden">
      {/* Background gradient same as other pages */}
      <div className="absolute inset-0 -z-10 ]" />

      {/* Header section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl font-bold flex justify-center items-center gap-3">
          <Code2 className="w-9 h-9 text-purple-400" />
          <span>About Code Simulation Playground</span>
        </h1>
        <p className="text-gray-300 text-sm mt-3 max-w-2xl mx-auto">
          Where logic meets visualization — learn, experiment, and understand algorithms
          through interactive coding and real-time animations.
        </p>
      </motion.div>

      {/* About content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="max-w-5xl mx-auto bg-white/10 backdrop-blur-lg border border-white/20 p-8 rounded-2xl shadow-xl"
      >
        {/* Section 1 - Vision */}
        <div className="mb-10">
          <h2 className="text-2xl font-semibold flex items-center gap-2 mb-3 text-purple-400">
            <Sparkles className="w-6 h-6" />
            Our Vision
          </h2>
          <p className="text-gray-300 leading-relaxed">
            Programming is not just about syntax — it’s about *understanding how code
            actually works*. Code Simulation Playground is designed to make algorithms and
            code execution **visual, interactive, and enjoyable**. Whether you’re learning
            sorting, recursion, or data structures, our step-by-step simulation brings logic
            to life.
          </p>
        </div>

        {/* Section 2 - What You Can Do */}
        <div className="mb-10">
          <h2 className="text-2xl font-semibold flex items-center gap-2 mb-3 text-green-400">
            <Cpu className="w-6 h-6" />
            What You Can Do Here
          </h2>
          <ul className="list-disc list-inside text-gray-300 space-y-2">
            <li>🧩 Write, edit, and run your own code directly in the browser.</li>
            <li>⚙️ Visualize every line of execution in real-time.</li>
            <li>📊 Explore algorithm animations for better understanding.</li>
            <li>💡 Practice coding challenges based on different algorithms.</li>
            <li>💾 Save your code progress locally — continue anytime!</li>
          </ul>
        </div>

        {/* Section 3 - Future Plans */}
        <div className="mb-10">
          <h2 className="text-2xl font-semibold flex items-center gap-2 mb-3 text-indigo-400">
            <Globe className="w-6 h-6" />
            The Road Ahead
          </h2>
          <p className="text-gray-300 leading-relaxed">
            Soon, we’ll add:
          </p>
          <ul className="list-disc list-inside text-gray-300 space-y-2 mt-2">
            <li>🌍 User profiles and cloud code saving.</li>
            <li>🧠 Problem difficulty levels and leaderboards.</li>
            <li>🧮 Visualizations for data structures like Trees, Graphs, and Heaps.</li>
            <li>📘 Learning paths for sorting, recursion, and dynamic programming.</li>
          </ul>
        </div>

        {/* Section 4 - Philosophy */}
        <div className="text-center">
          <h2 className="text-2xl font-semibold flex justify-center items-center gap-2 mb-3 text-pink-400">
            <Heart className="w-6 h-6" />
            Built with Passion
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto leading-relaxed">
            This project is built with the belief that **understanding is the true power of
            learning**. When you can *see* how your code works, you truly start to think like
            a developer. Code Simulation Playground aims to bridge that gap between logic
            and imagination.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
