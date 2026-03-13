const BASE_URL = process.env.NEXT_PUBLIC_API_URL //|| "http://localhost:8000/api";

// ─── Auth ────────────────────────────────────────────────────────────────────
export async function loginUser(credentials) {
  console.log("BASE_URL: ", BASE_URL);
  const res = await fetch(`${BASE_URL}/users/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(credentials),
  });

  console.log("res: ", res)
  if (!res.ok) throw new Error((await res.json()).message || "Login failed");
  return res.json();
}

export async function registerUser(data) {
  const res = await fetch(`${BASE_URL}/users/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error((await res.json()).message || "Register failed");
  return res.json();
}

export async function logoutUser() {
  const res = await fetch(`${BASE_URL}/users/logout`, {
    method: "POST",
    credentials: "include",
  });
  if (!res.ok) throw new Error("Logout failed");
  return res.json();
}

export async function getCurrentUser() {
  const res = await fetch(`${BASE_URL}/users/current-user`, {
    credentials: "include",
  });
  if (!res.ok) throw new Error("Not authenticated");
  return res.json();
}

// ─── Journals ────────────────────────────────────────────────────────────────
export async function getAllJournals() {
  const res = await fetch(`${BASE_URL}/journal`, {
    credentials: "include",
  });
  if (!res.ok) throw new Error("Failed to fetch journals");
  return res.json();
}

export async function getJournalById(journalId) {
  const res = await fetch(`${BASE_URL}/journal/${journalId}`, {
    credentials: "include",
  });
  if (!res.ok) throw new Error("Failed to fetch journal");
  return res.json();
}

export async function publishJournal(data) {
  const res = await fetch(`${BASE_URL}/journal`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error((await res.json()).message || "Failed to create journal");
  return res.json();
}

export async function updateJournal(journalId, data) {
  const res = await fetch(`${BASE_URL}/journal/${journalId}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to update journal");
  return res.json();
}

export async function deleteJournal(journalId) {
  const res = await fetch(`${BASE_URL}/journal/${journalId}`, {
    method: "DELETE",
    credentials: "include",
  });
  if (!res.ok) throw new Error("Failed to delete journal");
  return res.json();
}

export async function analyzeJournal(data) {
  const res = await fetch(`${BASE_URL}/journal/analyze`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to analyze journal");
  return res.json();
}

export async function getInsights(userId) {
  const res = await fetch(`${BASE_URL}/journal/insights/${userId}`, {
    credentials: "include",
  });
  if (!res.ok) throw new Error("Failed to fetch insights");
  return res.json();
}
