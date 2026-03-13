"use client";

import { useState } from "react";
import { useLogin, useRegister } from "@/lib/queries";
import { useQueryClient } from "@tanstack/react-query";
import { loginUser } from "@/lib/api";

export default function AuthPage() {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [error, setError] = useState("");

  const login = useLogin();
  const register = useRegister();
  const qc = useQueryClient();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      if (mode === "login") {
        // await login.mutateAsync({ email: form.email, password: form.password });
        console.log("form", form);
        await loginUser({email: form.email, password: form.password });
      } else {
        await register.mutateAsync(form);
        // after register, switch to login
        setMode("login");
        setError("Account created! Please sign in.");
        return;
      }
      qc.invalidateQueries({ queryKey: ["currentUser"] });
    } catch (err) {
      setError(err.message || "Something went wrong");
    }
  };

  const isPending = login.isPending || register.isPending;

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{ background: "var(--paper)" }}
    >
      {/* Decorative blobs */}
      <div
        className="fixed top-0 right-0 w-96 h-96 rounded-full opacity-30 pointer-events-none"
        style={{
          background: "radial-gradient(circle, var(--accent-light), transparent 70%)",
          filter: "blur(60px)",
          transform: "translate(30%, -30%)",
        }}
      />
      <div
        className="fixed bottom-0 left-0 w-80 h-80 rounded-full opacity-20 pointer-events-none"
        style={{
          background: "radial-gradient(circle, var(--sage), transparent 70%)",
          filter: "blur(80px)",
          transform: "translate(-30%, 30%)",
        }}
      />

      <div
        className="w-full max-w-md animate-fade-up"
        style={{ animationDelay: "0ms" }}
      >
        {/* Header */}
        <div className="text-center mb-10">
          <div className="text-5xl mb-4">📓</div>
          <h1
            className="font-lora text-3xl font-semibold mb-2"
            style={{ color: "var(--ink)" }}
          >
            Folio
          </h1>
          <p className="text-sm" style={{ color: "var(--warm-gray)" }}>
            Your private space to write, reflect, and grow.
          </p>
        </div>

        {/* Card */}
        <div
          className="rounded-2xl border p-8 shadow-sm"
          style={{
            background: "white",
            borderColor: "var(--border)",
            boxShadow: "0 4px 24px var(--shadow)",
          }}
        >
          {/* Mode toggle */}
          <div
            className="flex rounded-xl p-1 mb-6"
            style={{ background: "var(--cream)" }}
          >
            {["login", "register"].map((m) => (
              <button
                key={m}
                onClick={() => { setMode(m); setError(""); }}
                className="flex-1 py-2 text-sm font-medium rounded-lg capitalize transition-all"
                style={
                  mode === m
                    ? { background: "white", color: "var(--ink)", boxShadow: "0 1px 4px var(--shadow)" }
                    : { color: "var(--warm-gray)" }
                }
              >
                {m === "login" ? "Sign In" : "Create Account"}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "register" && (
              <Field
                label="Username"
                type="text"
                value={form.username}
                onChange={(v) => setForm({ ...form, username: v })}
                placeholder="your_name"
                required
              />
            )}
            <Field
              label="Email"
              type="email"
              value={form.email}
              onChange={(v) => setForm({ ...form, email: v })}
              placeholder="you@example.com"
              required
            />
            <Field
              label="Password"
              type="password"
              value={form.password}
              onChange={(v) => setForm({ ...form, password: v })}
              placeholder="••••••••"
              required
            />

            {error && (
              <p
                className="text-sm px-3 py-2 rounded-lg"
                style={{
                  background: error.includes("created") ? "#d1fae5" : "#fee2e2",
                  color: error.includes("created") ? "#065f46" : "#991b1b",
                }}
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={isPending}
              className="w-full py-3 rounded-xl text-sm font-semibold transition-all hover:opacity-90 active:scale-[0.98] disabled:opacity-60 mt-2"
              style={{
                background: "var(--accent)",
                color: "white",
                boxShadow: "0 2px 8px rgba(193, 127, 62, 0.35)",
              }}
            >
              {isPending ? "Please wait…" : mode === "login" ? "Open My Journal" : "Create Account"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

function Field({ label, type, value, onChange, placeholder, required }) {
  return (
    <div>
      <label
        className="block text-xs font-medium mb-1.5 uppercase tracking-wide"
        style={{ color: "var(--warm-gray)" }}
      >
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition-all"
        style={{
          background: "var(--paper)",
          borderColor: "var(--border)",
          color: "var(--ink)",
        }}
        onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
        onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
      />
    </div>
  );
}
