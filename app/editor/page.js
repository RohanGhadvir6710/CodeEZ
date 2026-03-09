import CodeEditor from "@/components/CodeEditor";
import CodeVisualizer from "@/components/CodeVisualizer";
import Visualizer from "@/components/Visualizer";

export default function Home() {
  return (
    <main className="p-8">
      <CodeEditor />
      <div className="mt-10">
        <CodeVisualizer />
      </div>
    </main>
  );
}
