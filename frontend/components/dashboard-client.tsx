"use client";

import { useState } from "react";
import { signOut } from "next-auth/react";
import SearchForm from "./search-form";
import SummaryCard from "./summary-card";

interface SummaryResult {
  summary: string;
  keyword: string;
  postCount: number;
  commentCount: number;
}

export default function DashboardClient() {
  const [result, setResult] = useState<SummaryResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSearch(keyword: string) {
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ keyword }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setResult({
        summary: data.summary,
        keyword: data.keyword || keyword,
        postCount: data.postCount || 0,
        commentCount: data.commentCount || 0,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch summary");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen">
      <header className="border-b border-gray-800">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold">
            <span className="text-orange-500">Reddit</span> Summarizer
          </h1>
          <button
            onClick={() => signOut()}
            className="text-gray-500 hover:text-white text-sm transition-colors"
          >
            Sign out
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8 space-y-6">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold mb-2">
            Search & Summarize Reddit
          </h2>
          <p className="text-gray-400">
            Enter a keyword to scrape top Reddit posts and comments, then get an
            AI-powered summary.
          </p>
        </div>

        <SearchForm onSearch={handleSearch} isLoading={isLoading} />

        <SummaryCard
          summary={result?.summary || null}
          keyword={result?.keyword || null}
          postCount={result?.postCount}
          commentCount={result?.commentCount}
          isLoading={isLoading}
          error={error}
        />
      </main>
    </div>
  );
}
