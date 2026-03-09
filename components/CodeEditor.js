"use client";
import { motion } from "framer-motion";
import { useState, useRef } from "react";
import Editor from "@monaco-editor/react";
import * as d3 from "d3";
import { Play, Code2, Terminal, Wand2 } from "lucide-react";

// 1. Add step marker before each executable line
function instrumentCode(code) {
  const lines = code.split("\n");
  return lines
    .map((line, i) => {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("//") || trimmed.startsWith("/*"))
        return line;
      return `await __step__(${i + 1});\n${line}`;
    })
    .join("\n");
}

//  2. Execute instrumented JavaScript code step-by-step
async function runWithSteps(code, onStep, onLog, onError) {
  const oldLog = console.log;

  console.log = (...args) => {
    onLog(args.join(" "));
    oldLog(...args);
  };

  window.__step__ = async (line) => {
    onStep(line);
    await new Promise((res) => setTimeout(res, 700));
  };

  try {
    const asyncCode = `(async () => {\n${code}\n})();`;
    const fn = new Function(asyncCode);
    await fn();
  } catch (err) {
    onError(err.message);
  }

  console.log = oldLog;
}

export default function CodeEditor() {
  const [language, setLanguage] = useState("javascript");
  const [code, setCode] = useState("// Write your code here...");
  const [output, setOutput] = useState("");
  const [currentLine, setCurrentLine] = useState(0);
  const editorRef = useRef(null);
  const decorationsRef = useRef([]);
  const svgRef = useRef();

  const templates = {
    javascript: `// JavaScript Async/Await Example
async function simulateTask(taskName, delay) {
  console.log(" Starting " + taskName + "...");
  await new Promise(res => setTimeout(res, delay));
  console.log(" Finished " + taskName);
}

async function main() {
  console.log("Starting program...");
  await simulateTask("Loading user data", 1000);
  await simulateTask("Processing data", 1000);
  console.log(" All tasks complete!");
}

main();`,

    python: `# Python Example
def greet(name):
    print(f" Hello, {name}!")

def add(a, b):
    return a + b

print(" Starting Program...")
greet("Rohan")
result = add(10, 20)
print(" Sum:", result)
print(" Program Finished!")`,

    cpp: `#include <iostream>
using namespace std;

void greet(string name) {
    cout << " Hello, " << name << "!" << endl;
}

int add(int a, int b) {
    return a + b;
}

int main() {
    cout << " Starting Program..." << endl;
    greet("Rohan");
    int result = add(10, 20);
    cout << " Sum: " << result << endl;
    cout << " Program Finished!" << endl;
    return 0;
}`,

    java: `class Main {
  static void greet(String name) {
    System.out.println(" Hello, " + name + "!");
  }

  static int add(int a, int b) {
    return a + b;
  }

  public static void main(String[] args) {
    System.out.println(" Starting Program...");
    greet("Rohan");
    int result = add(10, 20);
    System.out.println(" Sum: " + result);
    System.out.println(" Program Finished!");
  }
}`,
  };

  const handleLanguageChange = (e) => {
    const lang = e.target.value;
    setLanguage(lang);
    setCode(templates[lang]);
    setOutput("");
  };

  //  Backend run (using Piston)
  const handleRun = async () => {
    setOutput("Running...");
    try {
      const res = await fetch("/api/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ language, code }),
      });
      const data = await res.json();
      setOutput(data.output || " No output received");
    } catch (err) {
      setOutput("Error: " + err.message);
    }
  };

  // 🪄 JavaScript step-by-step simulation
  const handleSimulate = async () => {
    if (language !== "javascript") {
      setOutput(" Step-by-step simulation works only for JavaScript right now.");
      return;
    }

    setOutput("Starting simulation...\n");

    const editor = editorRef.current;
    const monaco = window.monaco;

    // Highlight line
    const highlightLine = (line) => {
      decorationsRef.current = editor.deltaDecorations(decorationsRef.current, [
        {
          range: new monaco.Range(line, 1, line, 1),
          options: { isWholeLine: true, className: "highlight-line" },
        },
      ]);
    };

    // Animate a D3 circle for each step
    const animateStep = (line) => {
      const svg = d3.select(svgRef.current);
      const circle = svg
        .append("circle")
        .attr("cx", 40 + Math.random() * 300)
        .attr("cy", 30 + Math.random() * 100)
        .attr("r", 0)
        .attr("fill", "#22c55e");
      circle.transition().duration(500).attr("r", 8).style("opacity", 0.8);
      circle.transition().delay(700).duration(300).style("opacity", 0).remove();
    };

    const instrumented = instrumentCode(code);

    await runWithSteps(
      instrumented,
      (line) => {
        setCurrentLine(line);
        highlightLine(line);
        animateStep(line);
      },
      (log) => setOutput((prev) => prev + "\n" + log),
      (err) => setOutput((prev) => prev + "\n❌ Error: " + err)
    );

    setOutput((prev) => prev + "\n Simulation complete!");
  };

  return (
    <div className="relative min-h-screen text-white py-16 px-6 overflow-hidden">
      <div className="absolute inset-0 -z-10 [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)]" />

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl font-bold flex justify-center items-center gap-3">
          <Code2 className="w-9 h-9 text-purple-400" />
          <span>Coding Simulation Playground</span>
        </h1>
        <p className="text-gray-300 text-sm mt-3">
          Write, run, and visualize your code in real-time ⚡
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="max-w-6xl mx-auto bg-white/10 backdrop-blur-lg border border-white/20 p-6 rounded-2xl shadow-xl"
      >
        <div className="flex justify-between items-center mb-5">
          <select
            className="bg-black/50 border border-gray-700 px-3 py-2 rounded-md text-sm"
            value={language}
            onChange={handleLanguageChange}
          >
            <option value="javascript">JavaScript</option>
            <option value="python">Python</option>
            <option value="cpp">C++</option>
            <option value="java">Java</option>
          </select>

          <div className="flex gap-3">
            <button
              onClick={handleRun}
              className="flex items-center gap-2 px-6 py-2 bg-linear-to-r from-purple-500 to-indigo-500 hover:from-indigo-600 hover:to-purple-600 rounded-lg text-sm font-semibold shadow-md transition"
            >
              <Play className="w-4 h-4" /> Run
            </button>

            <button
              onClick={handleSimulate}
              className="flex items-center gap-2 px-6 py-2 bg-linear-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 rounded-lg text-sm font-semibold shadow-md transition"
            >
              <Wand2 className="w-4 h-4" /> Simulate
            </button>
          </div>
        </div>

        <Editor
          height="400px"
          theme="vs-dark"
          language={language === "cpp" ? "cpp" : language}
          value={code}
          onChange={(value) => setCode(value || "")}
          onMount={(editor) => (editorRef.current = editor)}
        />

        <svg ref={svgRef} width="100%" height="140" className="mt-5"></svg>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-6 bg-black/40 p-4 rounded-lg border border-gray-700"
        >
          <div className="flex items-center gap-2 mb-2">
            <Terminal className="w-5 h-5 text-green-400" />
            <h2 className="text-lg font-semibold">Output:</h2>
          </div>
          <pre className="text-green-400 whitespace-pre-wrap text-sm">{output}</pre>
        </motion.div>
      </motion.div>
    </div>
  );
}
