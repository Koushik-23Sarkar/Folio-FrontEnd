// const { text, ambience, emotion } = req.body;
"use client";

import { useState } from "react";

const MOODS = ["forest", "ocean", "mountain", "other"];
const AMBIENCE = ["😊 Happy", "😔 Sad", "😰 Anxious", "😌 Calm", "😤 Angry", "😐 Neutral"];
const WORD_GOAL = 200;

export default function WriteTab({ onPublish, onAnalyze, isPublishing, publishError, publishSuccess }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [mood, setMood] = useState("");
  const [tags, setTags] = useState("");
  const [published, setPublished] = useState(false);

  const wordCount = content.trim().split(/\s+/).filter(Boolean).length;
  const progress = Math.min((wordCount / WORD_GOAL) * 100, 100);

  const handlePublish = () => {
    if (!content.trim()) return;
    onPublish({
      // title: title || "Untitled Entry",
      text: content,
      ambience: mood.split(" ")[1]?.toLowerCase() || "",
      // mood: mood.split(" ")[1]?.toLowerCase() || "",
      // tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
    });
    setTitle("");
    setContent("");
    setMood("");
    setTags("");
    setPublished(true);
    setTimeout(() => setPublished(false), 3000);
  };

  const handleAnalyze = () => {
    if (!content.trim()) return;
    onAnalyze({ title, content, mood });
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
        {/* Title */}
        {/* <div className="px-6 pt-5 pb-0">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Give this entry a title…"
            className="w-full text-lg font-lora font-medium outline-none placeholder:italic"
            style={{ color: "var(--ink)", background: "transparent" }}
          />
        </div> */}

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

      {/* Tags */}
      {/* <div className="flex items-center gap-3">
        <span className="text-sm" style={{ color: "var(--warm-gray)" }}>Tags:</span>
        <input
          type="text"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          placeholder="gratitude, reflection, work…"
          className="flex-1 text-sm px-3 py-1.5 rounded-full border outline-none"
          style={{
            background: "white",
            borderColor: "var(--border)",
            color: "var(--ink)",
          }}
          onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
          onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
        />
      </div> */}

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
        {/* <button
          onClick={handleAnalyze}
          disabled={!content.trim()}
          className="flex-1 py-3 rounded-xl text-sm font-semibold transition-all hover:opacity-90 active:scale-[0.98] disabled:opacity-50 border"
          style={{
            background: "var(--accent-muted)",
            borderColor: "var(--accent-light)",
            color: "var(--accent)",
          }}
        >
          ✨ Analyze Entry
        </button> */}
      </div>

      {publishError && (
        <p className="text-sm text-red-600 bg-red-50 px-4 py-2 rounded-lg">
          {publishError.message}
        </p>
      )}
    </div>
  );
}
