"use client";

import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import JournalApp from "@/components/JournalApp";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { refetchOnWindowFocus: false },
  },
});

export default function Home() {
  return (
    <QueryClientProvider client={queryClient}>
      <JournalApp />
    </QueryClientProvider>
  );
}
