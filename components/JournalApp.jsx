"use client";

import { useState } from "react";
import {
  useCurrentUser,
  useJournals,
  usePublishJournal,
  useDeleteJournal,
  useAnalyzeJournal,
  useInsights,
  useLogin,
  useLogout,
} from "@/lib/queries";
import AuthPage from "./AuthPage";
import WriteTab from "./WriteTab";
import EntriesTab from "./EntriesTab";
import AnalyzeTab from "./AnalyzeTab";
import InsightsTab from "./InsightsTab";

const TABS = [
  { id: "write",    label: "Write",    icon: "✍️" },
  { id: "entries",  label: "Entries",  icon: "📖" },
  { id: "analyze",  label: "Analyze",  icon: "🔍" },
  { id: "insights", label: "Insights", icon: "✨" },
];

export default function JournalApp() {
  const [activeTab, setActiveTab] = useState("write");
  const [analyzeResult, setAnalyzeResult] = useState(null);

  const { data: userRes, isLoading: userLoading } = useCurrentUser();
  const user = userRes?.data;

  const { data: journalsRes, isLoading: journalsLoading } = useJournals();
  console.log("journalRes: ", journalsRes);
  const journals = journalsRes?.data || [];

  const publish = usePublishJournal();
  const deleteJournal = useDeleteJournal();
  const analyze = useAnalyzeJournal();
  const logout = useLogout();

  const { data: insightsRes, isLoading: insightsLoading } = useInsights(user?._id);
  console.log("insightRes: ", insightsRes);
  const insights = insightsRes;

  if (userLoading) return <LoadingScreen />;
  if (!user) return <AuthPage />;

  const handleAnalyze = async (entry) => {
    console.log(entry);
    try {
      setActiveTab("analyze");
      const result = await analyze.mutateAsync(entry);
      setAnalyzeResult(result?.data);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="min-h-screen" style={{ background: "var(--paper)" }}>
      {/* ── Header ── */}
      <header
        className="sticky top-0 z-50 border-b"
        style={{
          background: "rgba(250,247,242,0.92)",
          backdropFilter: "blur(12px)",
          borderColor: "var(--border)",
        }}
      >
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <span className="text-2xl">📓</span>
            <span
              className="font-lora text-xl font-semibold"
              style={{ color: "var(--ink)" }}
            >
              Folio
            </span>
          </div>

          {/* User */}
          <div className="flex items-center gap-3">
            <span
              className="text-sm hidden sm:block"
              style={{ color: "var(--warm-gray)" }}
            >
              {user.username || user.email}
            </span>
            <button
              onClick={() => logout.mutate()}
              className="text-xs px-3 py-1.5 rounded-full border transition-all hover:shadow-sm"
              style={{
                borderColor: "var(--border)",
                color: "var(--warm-gray)",
                background: "var(--cream)",
              }}
            >
              Sign out
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="max-w-4xl mx-auto px-4">
          <nav className="flex gap-1">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-4 py-2.5 text-sm font-medium transition-all ${
                  activeTab === tab.id ? "tab-active" : ""
                }`}
                style={{
                  color:
                    activeTab === tab.id ? "var(--accent)" : "var(--warm-gray)",
                }}
              >
                <span className="mr-1.5">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* ── Body ── */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        {activeTab === "write" && (
          <WriteTab
            onPublish={(data) => publish.mutate(data)}
            onAnalyze={handleAnalyze}
            isPublishing={publish.isPending}
            publishError={publish.error}
            publishSuccess={publish.isSuccess}
          />
        )}
        {activeTab === "entries" && (
          <EntriesTab
            journals={journals}
            isLoading={journalsLoading}
            onDelete={(id) => deleteJournal.mutate(id)}
            onAnalyze={handleAnalyze}
          />
        )}
        {activeTab === "analyze" && (
          <AnalyzeTab
            result={analyzeResult}
            isLoading={analyze.isPending}
            onAnalyze={handleAnalyze}
          />
        )}
        {activeTab === "insights" && (
          <InsightsTab
            insights={insights}
            isLoading={insightsLoading}
          />
        )}
      </main>
    </div>
  );
}

function LoadingScreen() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center gap-4"
      style={{ background: "var(--paper)" }}
    >
      <div
        className="w-8 h-8 rounded-full border-2 border-t-transparent"
        style={{
          borderColor: "var(--accent)",
          borderTopColor: "transparent",
          animation: "spin 0.8s linear infinite",
        }}
      />
      <p className="font-lora italic" style={{ color: "var(--warm-gray)" }}>
        Opening your journal…
      </p>
    </div>
  );
}
