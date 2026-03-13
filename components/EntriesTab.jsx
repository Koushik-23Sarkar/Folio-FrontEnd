"use client";

import { useState } from "react";

function moodClass(mood) {
  if (!mood) return "mood-neutral";
  const m = mood.toLowerCase();
  if (m.includes("happy")) return "mood-happy";
  if (m.includes("sad")) return "mood-sad";
  if (m.includes("anxi")) return "mood-anxious";
  if (m.includes("calm")) return "mood-calm";
  if (m.includes("angry") || m.includes("anger")) return "mood-angry";
  return "mood-neutral";
}

function SkeletonCard() {
  return (
    <div
      className="rounded-2xl border p-5 space-y-3"
      style={{ borderColor: "var(--border)", background: "white" }}
    >
      <div className="animate-shimmer h-4 rounded w-1/3" />
      <div className="animate-shimmer h-3 rounded w-full" />
      <div className="animate-shimmer h-3 rounded w-3/4" />
    </div>
  );
}

export default function EntriesTab({ journals, isLoading, onDelete, onAnalyze }) {
  const [expanded, setExpanded] = useState(null);
  const [search, setSearch] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(null);
  console.log("journals: ",journals);
  const filtered = journals.journals.filter((j) => {
    const q = search.toLowerCase();
    return (
      // j.title?.toLowerCase().includes(q) ||
      j.text?.toLowerCase().includes(q) ||
      j.ambience?.toLowerCase().includes(q)
    );
  });

  return (
    <div className="animate-fade-up space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-lora text-2xl font-medium" style={{ color: "var(--ink)" }}>
            Previous Entries
          </h2>
          <p className="text-sm mt-0.5" style={{ color: "var(--warm-gray)" }}>
            {journals.length} {journals.length === 1 ? "entry" : "entries"}
          </p>
        </div>
        {journals.length > 0 && (
          <div className="relative">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search…"
              className="pl-8 pr-3 py-1.5 text-sm rounded-full border outline-none"
              style={{
                background: "white",
                borderColor: "var(--border)",
                color: "var(--ink)",
                width: "160px",
              }}
              onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
              onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
            />
            <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-sm" style={{ color: "var(--warm-gray)" }}>
              🔎
            </span>
          </div>
        )}
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => <SkeletonCard key={i} />)}
        </div>
      ) : filtered.length === 0 ? (
        <div
          className="rounded-2xl border p-12 text-center"
          style={{ borderColor: "var(--border)", borderStyle: "dashed" }}
        >
          <p className="text-3xl mb-3">📭</p>
          <p className="font-lora italic" style={{ color: "var(--warm-gray)" }}>
            {search ? "No entries match your search" : "No entries yet — start writing!"}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((journal, i) => (
            <div
              key={journal._id}
              className="rounded-2xl border overflow-hidden transition-all hover:shadow-sm"
              style={{
                background: "white",
                borderColor: "var(--border)",
                boxShadow: "0 1px 8px var(--shadow)",
                animationDelay: `${i * 40}ms`,
              }}
            >
              {/* Card header */}
              <button
                className="w-full px-5 py-4 flex items-start justify-between gap-3 text-left"
                onClick={() => setExpanded(expanded === journal._id ? null : journal._id)}
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <h3
                      className="font-lora font-medium text-base truncate"
                      style={{ color: "var(--ink)" }}
                    >
                      {journal.text || "Untitled Entry"}
                    </h3>
                    {journal.mood && (
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full border font-medium ${moodClass(journal.mood)}`}
                      >
                        {journal.mood}
                      </span>
                    )}
                  </div>
                  <p className="text-xs" style={{ color: "var(--warm-gray)" }}>
                    {new Date(journal.createdAt).toLocaleDateString("en-US", {
                      weekday: "short",
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                  {expanded !== journal._id && (
                    <p
                      className="text-sm mt-1.5 line-clamp-2"
                      style={{ color: "var(--warm-gray)" }}
                    >
                      {journal.content}
                    </p>
                  )}
                </div>
                <span
                  className="text-sm shrink-0 mt-0.5 transition-transform duration-200"
                  style={{
                    color: "var(--warm-gray)",
                    transform: expanded === journal._id ? "rotate(180deg)" : "rotate(0deg)",
                    display: "inline-block",
                  }}
                >
                  ▾
                </span>
              </button>

              {/* Expanded content */}
              {expanded === journal._id && (
                <div
                  className="px-5 pb-5 border-t"
                  style={{ borderColor: "var(--border)" }}
                >
                  <p
                    className="text-sm leading-relaxed whitespace-pre-wrap pt-4"
                    style={{ color: "var(--ink)" }}
                  >
                    {journal.content}
                  </p>

                  {journal.tags?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {journal.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-2 py-0.5 rounded-full"
                          style={{
                            background: "var(--accent-muted)",
                            color: "var(--accent)",
                          }}
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="flex gap-2 mt-4">
                    <button
                      onClick={() => onAnalyze({ text: journal.text, journalId: journal._id })}
                      className="text-xs px-3 py-1.5 rounded-full border font-medium transition-all hover:shadow-sm"
                      style={{
                        background: "var(--accent-muted)",
                        borderColor: "var(--accent-light)",
                        color: "var(--accent)",
                      }}
                    >
                      ✨ Analyze
                    </button>

                    {confirmDelete === journal._id ? (
                      <div className="flex gap-2 items-center">
                        <span className="text-xs" style={{ color: "var(--warm-gray)" }}>Sure?</span>
                        <button
                          onClick={() => { onDelete(journal._id); setConfirmDelete(null); }}
                          className="text-xs px-3 py-1.5 rounded-full border font-medium"
                          style={{ background: "#fee2e2", borderColor: "#fca5a5", color: "#991b1b" }}
                        >
                          Delete
                        </button>
                        <button
                          onClick={() => setConfirmDelete(null)}
                          className="text-xs px-3 py-1.5 rounded-full border font-medium"
                          style={{ borderColor: "var(--border)", color: "var(--warm-gray)" }}
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => setConfirmDelete(journal._id)}
                        className="text-xs px-3 py-1.5 rounded-full border font-medium transition-all hover:shadow-sm"
                        style={{
                          borderColor: "var(--border)",
                          color: "var(--warm-gray)",
                          background: "white",
                        }}
                      >
                        🗑 Delete
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
