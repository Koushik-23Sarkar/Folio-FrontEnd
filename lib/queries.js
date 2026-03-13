import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getAllJournals,
  getJournalById,
  publishJournal,
  updateJournal,
  deleteJournal,
  analyzeJournal,
  getInsights,
  getCurrentUser,
  loginUser,
  registerUser,
  logoutUser,
} from "./api";

// ─── Auth ─────────────────────────────────────────────────────────────────────
export function useCurrentUser() {
  return useQuery({
    queryKey: ["currentUser"],
    queryFn: getCurrentUser,
    retry: false,
    staleTime: 5 * 60 * 1000,
  });
}

export function useLogin() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: loginUser,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["currentUser"] }),
  });
}

export function useRegister() {
  return useMutation({ mutationFn: registerUser });
}

export function useLogout() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: logoutUser,
    onSuccess: () => qc.clear(),
  });
}

// ─── Journals ────────────────────────────────────────────────────────────────
export function useJournals() {
  return useQuery({
    queryKey: ["journals"],
    queryFn: getAllJournals,
  });
}

export function useJournal(journalId) {
  return useQuery({
    queryKey: ["journal", journalId],
    queryFn: () => getJournalById(journalId),
    enabled: !!journalId,
  });
}

export function usePublishJournal() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: publishJournal,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["journals"] }),
  });
}

export function useUpdateJournal() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ journalId, data }) => updateJournal(journalId, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["journals"] }),
  });
}

export function useDeleteJournal() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: deleteJournal,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["journals"] }),
  });
}

export function useAnalyzeJournal() {
  return useMutation({ mutationFn: analyzeJournal });
}

export function useInsights(userId) {
  return useQuery({
    queryKey: ["insights", userId],
    queryFn: () => getInsights(userId),
    enabled: !!userId,
  });
}
