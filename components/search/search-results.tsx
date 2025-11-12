"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookmarkPlus, BookmarkCheck, Copy, Share2 } from "lucide-react";
import { useState } from "react";
import type { VerseResult } from "./types";

interface SearchResultsProps {
  results: VerseResult[];
  isLoading: boolean;
  onSaveVerse: (verse: VerseResult) => void;
  savedVerses: VerseResult[];
  error?: string | null;
}

export function SearchResults({
  results,
  isLoading,
  onSaveVerse,
  savedVerses,
  error,
}: SearchResultsProps) {
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const savedLookup = new Set(savedVerses.map((verse) => verse.fullResponse));

  if (isLoading) {
    return null;
  }

  if (error) {
    return (
      <Card className="p-6 border border-destructive/40 bg-destructive/5 text-destructive animate-in fade-in">
        <p className="font-semibold">Something went wrong.</p>
        <p className="text-sm opacity-80">{error}</p>
      </Card>
    );
  }

  if (results.length === 0) {
    return (
      <div className="text-center py-16 animate-in fade-in duration-500">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-4">
          <div className="text-3xl">📖</div>
        </div>
        <p className="text-lg text-muted-foreground">
          No results yet. Try searching for a topic!
        </p>
        <p className="text-sm text-muted-foreground mt-1">
          Search by book, chapter, or keyword
        </p>
      </div>
    );
  }

  const buildShareText = (verse: VerseResult) => {
    const content = verse.passage || verse.fullResponse;
    return verse.reference ? `${verse.reference} - ${content}` : content;
  };

  const handleCopy = (verse: VerseResult) => {
    const text = buildShareText(verse);
    navigator.clipboard.writeText(text);
    setCopiedId(verse.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleShare = (verse: VerseResult) => {
    const text = buildShareText(verse);
    if (navigator.share) {
      navigator.share({
        title: verse.reference ?? "Bible verse",
        text,
      });
    } else {
      navigator.clipboard.writeText(text);
      setCopiedId(verse.id);
    }
  };

  return (
    <div className="space-y-8">
      {results.map((verse, index) => {
        const isSaved = savedLookup.has(verse.fullResponse);

        return (
          <div
            key={verse.id}
            className="relative rounded-[28px] p-[1px] bg-[linear-gradient(120deg,#8b5cf6,#ec4899,#f97316,#22d3ee,#8b5cf6)] animated-gradient-border shadow-[0_10px_60px_rgba(15,23,42,0.35)] transition-transform duration-500 animate-in fade-in slide-in-from-bottom-4"
            style={{
              animationDelay: `${index * 120}ms`,
              animationFillMode: "both",
            }}
          >
            <Card className="relative rounded-[26px] bg-background/95 backdrop-blur-md border border-border/40 p-8 overflow-hidden">
              <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
              <div className="space-y-6 relative">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-primary/70">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    <span>Search Query</span>
                  </div>
                  <p className="text-sm md:text-base text-muted-foreground">
                    {verse.query}
                  </p>
                </div>

                {verse.reference && (
                  <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold shadow-inner">
                    {verse.reference}
                  </span>
                )}

                <p className="text-2xl md:text-3xl leading-relaxed font-serif text-foreground italic">
                  {verse.passage || verse.fullResponse}
                </p>

                {verse.commentary && (
                  <div className="rounded-2xl border border-border/60 bg-gradient-to-r from-muted/70 to-muted/40 p-4 shadow-inner">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {verse.commentary}
                    </p>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Button
                    size="sm"
                    variant={isSaved ? "default" : "outline"}
                    onClick={() => onSaveVerse(verse)}
                    className={`gap-2 transition-all duration-200 ${
                      isSaved
                        ? "bg-primary text-primary-foreground"
                        : "hover:bg-primary/5"
                    }`}
                    disabled={isSaved}
                  >
                    {isSaved ? (
                      <BookmarkCheck size={16} />
                    ) : (
                      <BookmarkPlus size={16} />
                    )}
                    {isSaved ? "Saved to collection" : "Save verse"}
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleCopy(verse)}
                    className="gap-2 transition-all duration-200 hover:bg-primary/5"
                  >
                    <Copy size={16} />
                    {copiedId === verse.id ? "Copied!" : "Copy"}
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleShare(verse)}
                    className="gap-2 transition-all duration-200 hover:bg-primary/5"
                  >
                    <Share2 size={16} />
                    Share
                  </Button>
                  {typeof verse.cached !== "undefined" && (
                    <span className="text-xs text-muted-foreground ml-auto">
                      {verse.cached ? "Served from cache" : "Fresh insight"}
                    </span>
                  )}
                </div>
              </div>
            </Card>
          </div>
        );
      })}
    </div>
  );
}
