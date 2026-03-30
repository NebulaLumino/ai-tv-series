"use client";

import { useState } from "react";

const APP_NAME = "TV Series Bible Generator";
const APP_DESC =
  "Generate a complete series bible with character guides, season arcs, and episode structure. Enter your show premise.";

const ACCENT_H = 180; // cyan

export default function TvSeriesPage() {
  const [premise, setPremise] = useState("");
  const [format, setFormat] = useState("");
  const [additional, setAdditional] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const accentStyle = { color: `hsl(${ACCENT_H}, 70%, 45%)` };
  const accentGlowStyle = {
    boxShadow: `0 0 20px hsl(${ACCENT_H}, 70%, 45% / 0.3)`,
  };

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    if (!premise.trim() || !format.trim()) {
      setError("Please fill in premise and format fields.");
      return;
    }
    setError("");
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ premise, format, additional }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setOutput(data.output);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-gray-100 flex flex-col">
      <header className="border-b border-gray-800 px-6 py-5">
        <div className="max-w-5xl mx-auto flex items-center gap-3">
          <div
            className="w-2 h-8 rounded-full flex-shrink-0"
            style={{ backgroundColor: `hsl(${ACCENT_H}, 70%, 45%)` }}
          />
          <div>
            <h1 className="text-xl font-bold" style={accentStyle}>
              {APP_NAME}
            </h1>
            <p className="text-xs text-gray-500 mt-0.5">{APP_DESC}</p>
          </div>
        </div>
      </header>

      <div className="flex-1 max-w-5xl mx-auto w-full px-6 py-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section>
          <form
            onSubmit={handleGenerate}
            className="rounded-xl border border-gray-800 bg-gray-900/60 p-6 flex flex-col gap-5"
            style={accentGlowStyle}
          >
            <div>
              <label className="block text-sm font-semibold mb-2" style={accentStyle}>
                Show Premise
              </label>
              <textarea
                placeholder="Describe the core concept and hook of your TV show..."
                value={premise}
                onChange={(e) => setPremise(e.target.value)}
                rows={5}
                className="w-full bg-gray-950 border border-gray-700 rounded-lg px-4 py-3 text-sm text-gray-100 placeholder-gray-600 focus:outline-none focus:border-gray-500 transition-colors resize-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2" style={accentStyle}>
                Format
              </label>
              <select
                value={format}
                onChange={(e) => setFormat(e.target.value)}
                className="w-full bg-gray-950 border border-gray-700 rounded-lg px-4 py-3 text-sm text-gray-100 focus:outline-none focus:border-gray-500 transition-colors"
              >
                <option value="">Select format...</option>
                <option value="Half-Hour Comedy">Half-Hour Comedy</option>
                <option value="Hour-Long Drama">Hour-Long Drama</option>
                <option value="Hour-Long Limited Series">Hour-Long Limited Series</option>
                <option value="Half-Hour Dramedy">Half-Hour Dramedy</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2" style={accentStyle}>
                Additional Notes
              </label>
              <textarea
                placeholder="Target network/platform, specific themes, style references..."
                value={additional}
                onChange={(e) => setAdditional(e.target.value)}
                rows={3}
                className="w-full bg-gray-950 border border-gray-700 rounded-lg px-4 py-3 text-sm text-gray-100 placeholder-gray-600 focus:outline-none focus:border-gray-500 transition-colors resize-none"
              />
            </div>

            {error && (
              <p className="text-red-400 text-sm bg-red-950/30 border border-red-900 rounded-lg px-4 py-2">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-6 rounded-lg font-bold text-sm transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ backgroundColor: `hsl(${ACCENT_H}, 70%, 45%)`, color: "#1a1a1a" }}
            >
              {loading ? "Writing Series Bible..." : "Generate Series Bible"}
            </button>
          </form>
        </section>

        <section>
          <div className="rounded-xl border bg-gray-900/40 p-6 min-h-96 flex flex-col">
            <h2 className="text-sm font-bold mb-4 flex items-center gap-2" style={accentStyle}>
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: `hsl(${ACCENT_H}, 70%, 45%)` }} />
              Generated Series Bible
            </h2>
            <div className="flex-1">
              {output ? (
                <pre
                  className="whitespace-pre-wrap text-sm font-mono text-gray-300"
                  style={{ fontFamily: "ui-monospace, monospace" }}
                >
                  {output}
                </pre>
              ) : (
                <div className="h-full flex items-center justify-center">
                  <p className="text-gray-600 text-sm text-center">
                    Your series bible will appear here
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
