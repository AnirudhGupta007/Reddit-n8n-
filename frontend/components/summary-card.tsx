"use client";

import ReactMarkdown from "react-markdown";

interface SummaryCardProps {
  summary: string | null;
  keyword: string | null;
  postCount?: number;
  commentCount?: number;
  isLoading: boolean;
  error: string | null;
}

export default function SummaryCard({
  summary,
  keyword,
  postCount,
  commentCount,
  isLoading,
  error,
}: SummaryCardProps) {
  if (error) {
    return (
      <div className="bg-red-900/30 border border-red-800 rounded-xl p-6">
        <p className="text-red-300 font-medium">Something went wrong</p>
        <p className="text-red-400 text-sm mt-1">{error}</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 space-y-4">
        <div className="flex items-center gap-3 text-gray-400">
          <svg className="animate-spin h-5 w-5 text-orange-500" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <span>Scraping Reddit and generating AI summary...</span>
        </div>
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="h-4 bg-gray-800 rounded animate-pulse"
              style={{ width: `${85 - i * 10}%` }}
            />
          ))}
        </div>
      </div>
    );
  }

  if (!summary) return null;

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-800 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">
            Results for{" "}
            <span className="text-orange-400">&ldquo;{keyword}&rdquo;</span>
          </h2>
          <p className="text-gray-500 text-sm mt-0.5">
            Analyzed {postCount} posts and {commentCount} comments
          </p>
        </div>
        <button
          onClick={() => navigator.clipboard.writeText(summary)}
          className="text-gray-500 hover:text-white transition-colors p-2 rounded-lg hover:bg-gray-800"
          title="Copy to clipboard"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
            <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
          </svg>
        </button>
      </div>
      <div className="px-6 py-5 prose prose-invert prose-orange max-w-none prose-headings:text-gray-100 prose-p:text-gray-300 prose-li:text-gray-300 prose-strong:text-white prose-a:text-orange-400">
        <ReactMarkdown>{summary}</ReactMarkdown>
      </div>
    </div>
  );
}
