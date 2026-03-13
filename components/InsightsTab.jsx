"use client";

function SkeletonBlock({ h = "h-24" }) {
  return <div className={`animate-shimmer rounded-2xl ${h}`} />;
}

const ambienceEmoji = (ambience) => {
  if (!ambience) return "🌿";
  const a = ambience.toLowerCase();
  if (a.includes("forest")) return "🌲";
  if (a.includes("ocean") || a.includes("sea") || a.includes("beach")) return "🌊";
  if (a.includes("city") || a.includes("urban")) return "🏙️";
  if (a.includes("mountain")) return "⛰️";
  if (a.includes("rain")) return "🌧️";
  if (a.includes("cafe") || a.includes("coffee")) return "☕";
  if (a.includes("night")) return "🌙";
  if (a.includes("sunrise") || a.includes("morning")) return "🌅";
  return "🌿";
};

const emotionEmoji = (emotion) => {
  if (!emotion) return "💭";
  const e = emotion.toLowerCase();
  if (e.includes("happy") || e.includes("joy") || e.includes("happiness")) return "😊";
  if (e.includes("sad") || e.includes("grief")) return "😔";
  if (e.includes("calm") || e.includes("peace")) return "😌";
  if (e.includes("anxious") || e.includes("anxiety") || e.includes("worry")) return "😰";
  if (e.includes("angry") || e.includes("anger")) return "😤";
  if (e.includes("excited") || e.includes("excitement")) return "🤩";
  if (e.includes("grateful") || e.includes("gratitude")) return "🙏";
  if (e.includes("love")) return "❤️";
  return "💭";
};

export default function InsightsTab({ insights, isLoading }) {
    console.log("insights: ", insights);
  if (isLoading) {
    return (
      <div className="animate-fade-up space-y-4">
        <div>
          <h2 className="font-lora text-2xl font-medium" style={{ color: "var(--ink)" }}>
            Your Insights
          </h2>
          <p className="text-sm mt-0.5" style={{ color: "var(--warm-gray)" }}>
            Patterns from your journaling habit
          </p>
        </div>
        <SkeletonBlock h="h-28" />
        <div className="grid grid-cols-2 gap-3">
          <SkeletonBlock h="h-32" />
          <SkeletonBlock h="h-32" />
        </div>
        <SkeletonBlock h="h-40" />
      </div>
    );
  }

  if (!insights) {
    return (
      <div className="animate-fade-up space-y-5">
        <div>
          <h2 className="font-lora text-2xl font-medium" style={{ color: "var(--ink)" }}>
            Your Insights
          </h2>
        </div>
        <div
          className="rounded-2xl border p-12 text-center"
          style={{ borderColor: "var(--border)", borderStyle: "dashed" }}
        >
          <p className="text-3xl mb-3">🌱</p>
          <p className="font-lora italic" style={{ color: "var(--warm-gray)" }}>
            Write a few entries to unlock your insights
          </p>
        </div>
      </div>
    );
  }

  const {
    // New shape
    totalEntries,
    topEmotion,
    mostUsedAmbience,
    recentKeywords,
    // Legacy shape (kept for backwards compat)
    currentStreak,
    longestStreak,
    averageMood,
    dominantEmotions,
    commonThemes,
    moodTrend,
    weeklyActivity,
    growthAreas,
    summary,
  } = insights;

  return (
    <div className="animate-fade-up space-y-5">
      <div>
        <h2 className="font-lora text-2xl font-medium" style={{ color: "var(--ink)" }}>
          Your Insights
        </h2>
        <p className="text-sm mt-0.5" style={{ color: "var(--warm-gray)" }}>
          Patterns from your journaling habit
        </p>
      </div>

      {/* Summary (legacy) */}
      {summary && (
        <div
          className="rounded-2xl border p-5"
          style={{
            background: "var(--accent-muted)",
            borderColor: "var(--accent-light)",
          }}
        >
          <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "var(--accent)" }}>
            ✨ Overview
          </p>
          <p className="font-lora italic text-sm leading-relaxed" style={{ color: "var(--ink)" }}>
            "{summary}"
          </p>
        </div>
      )}

      {/* Stats row — shows totalEntries + streaks if available */}
      <div className={`grid gap-3 ${(currentStreak || longestStreak) ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-1"}`}>
        {totalEntries != null && (
          <StatCard label="Total Entries" value={totalEntries} emoji="📚" />
        )}
        {currentStreak != null && (
          <StatCard label="Current Streak" value={`${currentStreak}d`} emoji="🔥" />
        )}
        {longestStreak != null && (
          <StatCard label="Longest Streak" value={`${longestStreak}d`} emoji="🏆" />
        )}
      </div>

      {/* Top Emotion + Most Used Ambience (new shape) */}
      {(topEmotion || mostUsedAmbience) && (
        <div className="grid grid-cols-2 gap-3">
          {topEmotion && (
            <div
              className="rounded-2xl border p-4"
              style={{ background: "white", borderColor: "var(--border)" }}
            >
              <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: "var(--warm-gray)" }}>
                Top Emotion
              </p>
              <p className="text-2xl mt-2">{emotionEmoji(topEmotion)}</p>
              <p className="text-sm font-medium capitalize mt-1" style={{ color: "var(--ink)" }}>
                {topEmotion}
              </p>
            </div>
          )}
          {mostUsedAmbience && (
            <div
              className="rounded-2xl border p-4"
              style={{ background: "white", borderColor: "var(--border)" }}
            >
              <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: "var(--warm-gray)" }}>
                Fav. Ambience
              </p>
              <p className="text-2xl mt-2">{ambienceEmoji(mostUsedAmbience)}</p>
              <p className="text-sm font-medium capitalize mt-1" style={{ color: "var(--ink)" }}>
                {mostUsedAmbience}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Recent Keywords (new shape) */}
      {recentKeywords?.length > 0 && (
        <div
          className="rounded-2xl border p-5"
          style={{ background: "white", borderColor: "var(--border)" }}
        >
          <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--warm-gray)" }}>
            🔑 Recent Keywords
          </p>
          <div className="flex flex-wrap gap-2">
            {recentKeywords.map((kw, i) => (
              <span
                key={i}
                className="px-3 py-1.5 rounded-full text-sm border"
                style={{
                  background: "var(--cream)",
                  borderColor: "var(--border)",
                  color: "var(--ink)",
                }}
              >
                {kw}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Legacy: Mood & trend */}
      {(averageMood || moodTrend) && (
        <div className="grid grid-cols-2 gap-3">
          {averageMood && (
            <div
              className="rounded-2xl border p-4"
              style={{ background: "white", borderColor: "var(--border)" }}
            >
              <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: "var(--warm-gray)" }}>
                Average Mood
              </p>
              <p className="text-2xl">{moodEmoji(averageMood)}</p>
              <p className="text-sm font-medium capitalize mt-1" style={{ color: "var(--ink)" }}>
                {averageMood}
              </p>
            </div>
          )}
          {moodTrend && (
            <div
              className="rounded-2xl border p-4"
              style={{ background: "white", borderColor: "var(--border)" }}
            >
              <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: "var(--warm-gray)" }}>
                Mood Trend
              </p>
              <p className="text-2xl">{trendEmoji(moodTrend)}</p>
              <p className="text-sm font-medium capitalize mt-1" style={{ color: "var(--ink)" }}>
                {moodTrend}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Legacy: Dominant Emotions */}
      {dominantEmotions?.length > 0 && (
        <div
          className="rounded-2xl border p-5"
          style={{ background: "white", borderColor: "var(--border)" }}
        >
          <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--warm-gray)" }}>
            🎭 Dominant Emotions
          </p>
          <div className="flex flex-wrap gap-2">
            {dominantEmotions.map((e, i) => (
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

      {/* Legacy: Common Themes */}
      {commonThemes?.length > 0 && (
        <div
          className="rounded-2xl border p-5"
          style={{ background: "white", borderColor: "var(--border)" }}
        >
          <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--warm-gray)" }}>
            🧵 Common Themes
          </p>
          <div className="flex flex-wrap gap-2">
            {commonThemes.map((t, i) => (
              <span
                key={i}
                className="px-3 py-1.5 rounded-full text-sm border"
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

      {/* Legacy: Weekly activity */}
      {weeklyActivity && (
        <div
          className="rounded-2xl border p-5"
          style={{ background: "white", borderColor: "var(--border)" }}
        >
          <p className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: "var(--warm-gray)" }}>
            📅 Weekly Activity
          </p>
          <div className="flex gap-1.5 items-end h-16">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => {
              const count = weeklyActivity[day.toLowerCase()] || 0;
              const maxCount = Math.max(...Object.values(weeklyActivity), 1);
              const pct = (count / maxCount) * 100;
              return (
                <div key={day} className="flex-1 flex flex-col items-center gap-1">
                  <div
                    className="w-full rounded-t-sm transition-all duration-500"
                    style={{
                      height: `${Math.max(pct, 4)}%`,
                      background: count > 0 ? "var(--accent)" : "var(--cream)",
                      minHeight: "4px",
                    }}
                  />
                  <span className="text-xs" style={{ color: "var(--warm-gray)" }}>
                    {day[0]}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Legacy: Growth areas */}
      {growthAreas?.length > 0 && (
        <div
          className="rounded-2xl border p-5"
          style={{ background: "white", borderColor: "var(--border)" }}
        >
          <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--warm-gray)" }}>
            🌱 Growth Areas
          </p>
          <ul className="space-y-2">
            {growthAreas.map((g, i) => (
              <li key={i} className="flex gap-2 text-sm" style={{ color: "var(--ink)" }}>
                <span style={{ color: "var(--sage)" }}>→</span> {g}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function StatCard({ label, value, emoji }) {
  return (
    <div
      className="rounded-2xl border p-4"
      style={{ background: "white", borderColor: "var(--border)" }}
    >
      <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--warm-gray)" }}>
        {label}
      </p>
      <div className="flex items-end gap-2 mt-2">
        <span className="text-2xl font-lora font-semibold" style={{ color: "var(--ink)" }}>
          {value}
        </span>
        <span className="text-xl mb-0.5">{emoji}</span>
      </div>
    </div>
  );
}

function moodEmoji(mood) {
  if (!mood) return "😐";
  const m = mood.toLowerCase();
  if (m.includes("happy") || m.includes("joy")) return "😊";
  if (m.includes("sad")) return "😔";
  if (m.includes("calm")) return "😌";
  if (m.includes("anxi")) return "😰";
  if (m.includes("angry")) return "😤";
  return "😐";
}

function trendEmoji(trend) {
  if (!trend) return "📊";
  const t = trend.toLowerCase();
  if (t.includes("up") || t.includes("improv") || t.includes("better")) return "📈";
  if (t.includes("down") || t.includes("declin") || t.includes("worse")) return "📉";
  return "➡️";
}