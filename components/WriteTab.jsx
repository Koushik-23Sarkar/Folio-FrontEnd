// const { text, ambience, emotion } = req.body;
"use client";

import { useState } from "react";

const MOODS = ["forest", "ocean", "mountain", "other"];
const WORD_GOAL = 200;

export default function WriteTab({ onPublish, onAnalyze, isPublishing, publishError, publishSuccess }) {
  const [content, setContent] = useState("");
  const [mood, setMood] = useState("");
  const [published, setPublished] = useState(false);

  const wordCount = content.trim().split(/\s+/).filter(Boolean).length;
  const progress = Math.min((wordCount / WORD_GOAL) * 100, 100);

  const handlePublish = () => {
    if (!content.trim()) return;
    onPublish({
      text: content,
      ambience: mood.split(" ")[1]?.toLowerCase() || "",
    });
    setContent("");
    setMood("");
    setPublished(true);
    setTimeout(() => setPublished(false), 3000);
  };

  return (
    <div className="animate-fade-up space-y-6">
      {/* Hero prompt */}
      <div>
        <h2 className="font-lora text-2xl font-medium mb-1" style={{ color: "var(--ink)" }}>
          {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
        </h2>
        <p className="text-sm italic" style={{ color: "var(--warm-gray)" }}>
          What's on your mind today?
        </p>
      </div>

      {/* Write card */}
      <div
        className="rounded-2xl border overflow-hidden"
        style={{
          background: "white",
          borderColor: "var(--border)",
          boxShadow: "0 2px 16px var(--shadow)",
        }}
      >

        <div className="px-6 py-2">
          <div className="h-px" style={{ background: "var(--border)" }} />
        </div>

        {/* Content */}
        <div className="px-6 pb-4 journal-lines">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Begin writing your thoughts here…"
            rows={12}
            className="w-full outline-none resize-none text-sm leading-7 bg-transparent"
            style={{ color: "var(--ink)" }}
          />
        </div>

        {/* Footer bar */}
        <div
          className="px-6 py-4 border-t flex flex-col justify-between sm:flex-row sm:items-center gap-3"
          style={{ borderColor: "var(--border)", background: "var(--paper)" }}
        >
          {/* Mood & ambience picker */}
          <div className="flex flex-col">
            <div className="flex flex-wrap gap-1.5 flex-1">
              {MOODS.map((m) => (
                <button
                  key={m}
                  onClick={() => setMood(mood === m ? "" : m)}
                  className="px-2.5 py-1 rounded-full text-xs border transition-all"
                  style={
                    mood === m
                      ? { background: "var(--accent)", color: "white", borderColor: "var(--accent)" }
                      : { background: "white", color: "var(--warm-gray)", borderColor: "var(--border)" }
                  }
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          {/* Word count */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="text-right">
              <p className="text-xs" style={{ color: "var(--warm-gray)" }}>
                {wordCount} / {WORD_GOAL} words
              </p>
              <div
                className="w-24 h-1.5 rounded-full mt-1 overflow-hidden"
                style={{ background: "var(--cream)" }}
              >
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${progress}%`,
                    background: progress >= 100 ? "var(--sage)" : "var(--accent)",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={handlePublish}
          disabled={isPublishing || !content.trim()}
          className="flex-1 py-3 rounded-xl text-sm font-semibold transition-all hover:opacity-90 active:scale-[0.98] disabled:opacity-50"
          style={{
            background: "var(--ink)",
            color: "var(--paper)",
          }}
        >
          {isPublishing ? "Saving…" : published ? "✓ Saved!" : "Save Entry"}
        </button>
      </div>

      {publishError && (
        <p className="text-sm text-red-600 bg-red-50 px-4 py-2 rounded-lg">
          {publishError.message}
        </p>
      )}
    </div>
  );
}
