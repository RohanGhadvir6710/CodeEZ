"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Cpu, Terminal } from "lucide-react";

export default function Home() {
  const { data: session } = useSession();
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const router = useRouter();

  useEffect(() => {
    if (typeof window !== "undefined") {
      setDimensions({ width: window.innerWidth, height: window.innerHeight });
    }
  }, []);

  // Handle protected navigation
  const handleProtectedClick = (path) => {
    if (!session) {
      toast.warning(" Please login or register first!", {
        position: "top-center",
        autoClose: 2500,
        theme: "dark",
      });
      return;
    }
    router.push(path);
  };

  const floatingTexts = [
    "QuickSort()", "MergeSort()", "BubbleSort()", "Binary Search", "Dijkstra’s",
    "DFS", "BFS", "Heap Sort", "Prim’s", "Kruskal’s", "AVL Tree", "Red-Black Tree",
    "Graph Traversal", "Dynamic Programming", "Backtracking", "Recursion",
    "C++", "Python", "Java", "JavaScript", "React", "Node.js", "TypeScript", "Rust", "Go"
  ];

  return (
    <div className="relative h-[90vh] w-full overflow-hidden flex items-center justify-center text-white bg-linear-to-br from-gray-950 via-[#041e16] to-[#0d2f26]">
      {/*  Animated code background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-25"
      >
        <source
          src="https://assets.mixkit.co/videos/preview/mixkit-programming-code-on-a-screen-1920-large.mp4"
          type="video/mp4"
        />
      </video>

      {/* 🌫 Dark gradient overlay */}
      <div className="absolute inset-0 bg-linear-to-b from-black/40 to-black/90 pointer-events-none "></div>

      {/*  Floating texts (algorithms + languages) */}
      {dimensions.width > 0 &&
        floatingTexts.map((text, i) => (
          <motion.span
            key={i}
            className="absolute text-lime-400 text-sm md:text-base font-semibold opacity-70 select-none"
            initial={{
              x: Math.random() * dimensions.width,
              y: Math.random() * dimensions.height,
              opacity: 0,
            }}
            animate={{
              x: Math.random() * dimensions.width,
              y: Math.random() * dimensions.height,
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 10 + Math.random() * 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {text}
          </motion.span>
        ))}

      {/*Main content */}
      <div className="relative z-10 text-center px-6 max-w-4xl">
        {/* Glow blob */}
        <motion.div
          className="absolute inset-0 -z-10 blur-3xl bg-lime-400/10 rounded-full w-120 h-120 left-1/2 -translate-x-1/2"
          animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 8, repeat: Infinity }}
        />

        {/*  Headline */}
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-7xl font-extrabold mb-4 leading-tight"
        >
          The{" "}
          <span className="text-lime-400 drop-shadow-[0_0_25px_rgba(163,230,53,0.6)]">
            Algorithmic Universe
          </span>{" "}
          Awaits You
        </motion.h1>

        {/*  Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto"
        >
          Visualize, understand, and master algorithms with{" "}
          <span className="font-semibold text-lime-400">CodeEZ</span>.  
          The next generation coding playground for your logical mind.
        </motion.p>

        {/*  Buttons */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button
            onClick={() => handleProtectedClick("/algorithms")}
            className="bg-lime-500 hover:bg-lime-600 text-black text-lg font-semibold px-8 py-6 rounded-2xl shadow-lg shadow-lime-400/30 transition-transform hover:scale-105 flex items-center gap-2"
          >
            <Cpu size={18} /> Explore Algorithms
          </Button>

          <Button
            onClick={() => handleProtectedClick("/editor")}
            className="bg-transparent border border-lime-400 text-lime-400 hover:bg-lime-400 hover:text-black text-lg font-semibold px-8 py-6 rounded-2xl transition-transform hover:scale-105 flex items-center gap-2"
          >
            <Terminal size={18} /> Code Editor
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
