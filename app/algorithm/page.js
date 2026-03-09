"use client";
import React, { useState, useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Brain, ChevronRight, Code2, Search } from "lucide-react";
import connectDB from "@/db/connectDb";

// Algorithm Data
const algorithms = [
  // Sorting Algorithms
  { category: "Sorting", name: "Bubble Sort", path: "/algorithm/bubble-sort", tagline: "Simple and classic", description: "Compares and swaps adjacent elements repeatedly to sort the array." },
  { category: "Sorting", name: "Selection Sort", path: "/algorithm/selection-sort", tagline: "Finds the smallest each time", description: "Selects the smallest element and places it at the beginning iteratively." },
  { category: "Sorting", name: "Insertion Sort", path: "/algorithm/insertion-sort", tagline: "Sort as you go", description: "Inserts elements one by one in the correct position." },
  { category: "Sorting", name: "Merge Sort", path: "/algorithm/merge-sort", tagline: "Divide & Conquer", description: "Splits the array into halves, sorts them, and merges efficiently." },
  { category: "Sorting", name: "Quick Sort", path: "/algorithm/quick-sort", tagline: "Fastest in practice", description: "Uses a pivot to partition and recursively sort subarrays." },
  { category: "Sorting", name: "Heap Sort", path: "/algorithm/heap-sort", tagline: "Heap-powered sorting", description: "Builds a heap and repeatedly extracts the top element." },
  { category: "Sorting", name: "Counting Sort", path: "/algorithm/counting-sort", tagline: "Non-comparison sort", description: "Counts element occurrences and reconstructs the sorted array." },
  { category: "Sorting", name: "Radix Sort", path: "/algorithm/radix-sort", tagline: "Digit by digit", description: "Sorts numbers by each digit using a stable sub-sort." },
  { category: "Sorting", name: "Bucket Sort", path: "/algorithm/bucket-sort", tagline: "Distributed sorting", description: "Distributes elements into buckets and sorts them individually." },
  { category: "Sorting", name: "Shell Sort", path: "/algorithm/shell-sort", tagline: "Improved insertion sort", description: "Compares elements spaced apart to improve efficiency." },

  //  Searching Algorithms
  { category: "Searching", name: "Linear Search", path: "/algorithm/linear-search", tagline: "Straightforward search", description: "Checks each element one by one until the key is found." },
  { category: "Searching", name: "Binary Search", path: "/algorithm/binary-search", tagline: "Divide and conquer search", description: "Halves the search space each time — efficient on sorted data." },
  { category: "Searching", name: "Jump Search", path: "/algorithm/jump-search", tagline: "Jump ahead and check", description: "Jumps fixed steps and then does linear search backwards." },
  { category: "Searching", name: "Interpolation Search", path: "/algorithm/interpolation-search", tagline: "Position-based search", description: "Estimates position using interpolation to search efficiently." },
  { category: "Searching", name: "Exponential Search", path: "/algorithm/exponential-search", tagline: "Rapid range detection", description: "Finds the range exponentially before using binary search." },

  // Tree Algorithms
  { category: "Tree", name: "Binary Tree Traversal", path: "/algorithm/tree-traversal", tagline: "DFS and BFS", description: "Traverses nodes using Preorder, Inorder, or Postorder approaches." },
  { category: "Tree", name: "Binary Search Tree (BST)", path: "/algorithm/bst", tagline: "Organized storage", description: "Stores elements for efficient insertion, deletion, and search." },
  { category: "Tree", name: "AVL Tree", path: "/algorithm/avl-tree", tagline: "Self-balancing BST", description: "Automatically balances to ensure O(log n) operations." },
  { category: "Tree", name: "Red-Black Tree", path: "/algorithm/red-black-tree", tagline: "Balanced BST", description: "Balances the tree using color properties after insertions or deletions." },

  //Graph Algorithms
  { category: "Graph", name: "Breadth First Search (BFS)", path: "/algorithm/bfs", tagline: "Level by level", description: "Explores all neighbors before moving deeper — uses a queue." },
  { category: "Graph", name: "Depth First Search (DFS)", path: "/algorithm/dfs", tagline: "Deep exploration", description: "Explores as deep as possible before backtracking — uses recursion or stack." },
  { category: "Graph", name: "Dijkstra’s Algorithm", path: "/algorithm/dijkstra", tagline: "Shortest path finder", description: "Finds shortest paths from a source to all other vertices." },
  { category: "Graph", name: "Bellman-Ford Algorithm", path: "/algorithm/bellman-ford", tagline: "Handles negative weights", description: "Computes shortest paths even with negative edge weights." },
  { category: "Graph", name: "Floyd-Warshall Algorithm", path: "/algorithm/floyd-warshall", tagline: "All pairs shortest paths", description: "Finds shortest paths between all pairs of vertices." },
  { category: "Graph", name: "Kruskal’s Algorithm", path: "/algorithm/kruskal", tagline: "Minimum spanning tree", description: "Builds MST using edge sorting and union-find." },
  { category: "Graph", name: "Prim’s Algorithm", path: "/algorithm/prim", tagline: "Growing MST", description: "Builds MST by expanding one vertex at a time." },
  { category: "Graph", name: "Topological Sort", path: "/algorithm/topological-sort", tagline: "Order of dependency", description: "Orders directed acyclic graph nodes based on dependencies." },

  // Others
  { category: "Other", name: "KMP Algorithm", path: "/algorithm/kmp", tagline: "Pattern matching", description: "Efficient substring search using prefix function." },
  { category: "Other", name: "Dynamic Programming", path: "/algorithm/dp", tagline: "Optimize with subproblems", description: "Breaks problems into overlapping subproblems for optimization." },
  { category: "Other", name: "Greedy Algorithm", path: "/algorithm/greedy", tagline: "Local optimum for global gain", description: "Makes the best local choice at each step for global optimization." },
  { category: "Other", name: "Backtracking", path: "/algorithm/backtracking", tagline: "Smart recursion", description: "Tries all possibilities and backtracks when a dead end is reached." },
  { category: "Other", name: "Divide and Conquer", path: "/algorithm/divide-and-conquer", tagline: "Split, solve, combine", description: "Breaks problem into smaller ones, solves them, and merges results." },
];
  
  
export default function AlgorithmPage() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  // Filtered Results
  const filteredAlgorithms = useMemo(() => {
    return algorithms.filter(
      (algo) =>
        (category === "All" || algo.category === category) &&
        algo.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [category, search]);

  const categories = ["All", "Sorting", "Searching", "Tree", "Graph", "Other"];

  return (
    <div className="min-h-screen bg-gray-950 text-white px-8 py-16">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <div className="flex justify-center mb-4">
          <Brain size={44} className="text-green-400" />
        </div>
        <h1 className="text-5xl font-extrabold text-green-400 tracking-tight mb-4">
          Algorithm Visualizer Hub ⚙️
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg">
          Explore, understand, and visualize algorithms from every domain — Sorting, Searching, Graphs, and more.
        </p>
      </motion.div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row items-center justify-between mb-10 gap-4">
        {/* Category Filter */}
        <div className="flex flex-wrap gap-3 justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-semibold border ${
                category === cat
                  ? "bg-green-400 text-black border-green-400"
                  : "border-gray-600 text-gray-300 hover:border-green-400 hover:text-green-300"
              } transition-all`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="flex items-center bg-gray-800 rounded-full px-4 py-2 w-full sm:w-80">
          <Search size={18} className="text-gray-400 mr-2" />
          <input
            type="text"
            placeholder="Search algorithm..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent focus:outline-none w-full text-sm text-gray-200"
          />
        </div>
      </div>

      {/* Algorithm Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredAlgorithms.length > 0 ? (
          filteredAlgorithms.map((algo, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -8, scale: 1.03 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="relative bg-linear-to-r from-teal-200 to-lime-200 rounded-3xl p-6 shadow-2xl text-gray-900 hover:shadow-green-400/30 transition-all"
            >
              <div className="flex items-center gap-3 mb-3">
                <Code2 className="text-gray-900" size={22} />
                <h2 className="text-2xl font-bold">{algo.name}</h2>
              </div>
              <p className="text-sm font-medium text-gray-800 italic mb-2">
                {algo.tagline}
              </p>
              <p className="text-gray-800 text-sm leading-relaxed mb-6">
                {algo.description}
              </p>
              <Link
                href={algo.path}
                className="flex items-center gap-1 text-sm font-semibold text-gray-900 hover:text-gray-800 transition"
              >
                Explore Simulation
                <ChevronRight size={16} />
              </Link>
            </motion.div>
          ))
        ) : (
          <p className="text-center text-gray-500 col-span-full mt-10 text-lg">
            No algorithms found.
          </p>
        )}
      </div>
    </div>
  );
}
