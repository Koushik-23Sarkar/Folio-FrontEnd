"use client";

import { useState } from "react";

export default function AnalyzeTab({ result, isLoading, onAnalyze }) {
  const [content, setContent] = useState("");

  const handleAnalyze = () => {
    if (!content.trim()) return;
    onAnalyze({ content });
  };

  return (
    <div className="animate-fade-up space-y-6">
      {!result && !isLoading && (
      <div>
        <h2 className="font-lora text-2xl font-medium" style={{ color: "var(--ink)" }}>
          Analyze Entry
        </h2>
        <p className="text-sm mt-0.5" style={{ color: "var(--warm-gray)" }}>
          1. Go to the Entries tab.<br/>
          2. Browse your saved journal entries.<br/>
          3. Click on any entry you want to analyze.
        </p>
      </div>
      )}

      {/* Input area */}
      {/* {!result && !isLoading && (
        <div
          className="rounded-2xl border overflow-hidden"
          style={{ background: "white", borderColor: "var(--border)" }}
        >
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Paste a journal entry or write something here…"
            rows={8}
            className="w-full p-5 outline-none resize-none text-sm leading-relaxed"
            style={{ color: "var(--ink)", background: "transparent" }}
          />
          <div
            className="px-5 py-3 border-t flex justify-end"
            style={{ borderColor: "var(--border)", background: "var(--paper)" }}
          >
            <button
              onClick={handleAnalyze}
              disabled={!content.trim()}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold transition-all hover:opacity-90 disabled:opacity-40"
              style={{ background: "var(--accent)", color: "white" }}
            >
              ✨ Run Analysis
            </button>
          </div>
        </div>
      )} */}

      {/* Loading state */}
      {isLoading && (
        <div
          className="rounded-2xl border p-12 flex flex-col items-center gap-4"
          style={{ background: "white", borderColor: "var(--border)" }}
        >
          <div
            className="w-10 h-10 rounded-full border-2 border-t-transparent"
            style={{
              borderColor: "var(--accent)",
              borderTopColor: "transparent",
              animation: "spin 0.8s linear infinite",
            }}
          />
          <p className="font-lora italic text-sm" style={{ color: "var(--warm-gray)" }}>
            Reading between the lines…
          </p>
        </div>
      )}

      {/* Results */}
      {result && !isLoading && (
        <div className="space-y-4">
          {/* Sentiment */}
          {result.sentiment && (
            <ResultCard
              emoji="💭"
              title="Sentiment"
              content={result.sentiment}
              highlight
            />
          )}

          {/* Emotions */}
          {result.emotions?.length > 0 && (
            <div
              className="rounded-2xl border p-5"
              style={{ background: "white", borderColor: "var(--border)" }}
            >
              <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--warm-gray)" }}>
                🎭 Emotions Detected
              </p>
              <div className="flex flex-wrap gap-2">
                {result.emotions.map((e, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 rounded-full text-sm font-medium"
                    style={{ background: "var(--accent-muted)", color: "var(--accent)" }}
                  >
                    {e}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Themes */}
          {result.themes?.length > 0 && (
            <div
              className="rounded-2xl border p-5"
              style={{ background: "white", borderColor: "var(--border)" }}
            >
              <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--warm-gray)" }}>
                🧵 Key Themes
              </p>
              <div className="flex flex-wrap gap-2">
                {result.themes.map((t, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 rounded-full text-sm border font-medium"
                    style={{
                      background: "var(--cream)",
                      borderColor: "var(--border)",
                      color: "var(--ink)",
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Summary */}
          {result.summary && (
            <ResultCard emoji="📝" title="Summary" content={result.summary} />
          )}

          {/* Recommendations */}
          {result.recommendations?.length > 0 && (
            <div
              className="rounded-2xl border p-5"
              style={{ background: "white", borderColor: "var(--border)" }}
            >
              <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--warm-gray)" }}>
                💡 Suggestions
              </p>
              <ul className="space-y-2">
                {result.recommendations.map((r, i) => (
                  <li key={i} className="flex gap-2 text-sm" style={{ color: "var(--ink)" }}>
                    <span style={{ color: "var(--accent)" }}>→</span>
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Raw fallback */}
          {!result.sentiment && !result.summary && (
            <div
              className="rounded-2xl border p-5"
              style={{ background: "white", borderColor: "var(--border)" }}
            >
              <pre className="text-sm whitespace-pre-wrap" style={{ color: "var(--ink)" }}>
                {JSON.stringify(result, null, 2)}
              </pre>
            </div>
          )}

          <button
            onClick={() => window.location.reload()}
            className="text-sm px-4 py-2 rounded-full border"
            style={{ borderColor: "var(--border)", color: "var(--warm-gray)" }}
          >
            ← Analyze another entry
          </button>
        </div>
      )}
    </div>
  );
}

function ResultCard({ emoji, title, content, highlight }) {
  return (
    <div
      className="rounded-2xl border p-5"
      style={{
        background: highlight ? "var(--accent-muted)" : "white",
        borderColor: highlight ? "var(--accent-light)" : "var(--border)",
      }}
    >
      <p
        className="text-xs font-semibold uppercase tracking-wider mb-2"
        style={{ color: highlight ? "var(--accent)" : "var(--warm-gray)" }}
      >
        {emoji} {title}
      </p>
      <p className="text-sm leading-relaxed" style={{ color: "var(--ink)" }}>
        {content}
      </p>
    </div>
  );
}
