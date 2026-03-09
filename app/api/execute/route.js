import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { language, code } = await req.json();

    const response = await fetch("https://emkc.org/api/v2/piston/execute", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        language: language === "cpp" ? "c++" : language,
        version: "*",
        files: [{ content: code }],
      }),
    });

    const result = await response.json();
    const output = result.run?.output || "⚠️ No output received";

    return NextResponse.json({ output });
  } catch (err) {
    return NextResponse.json({ output: "Error: " + err.message });
  }
}
