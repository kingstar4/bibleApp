"use client";

import type React from "react";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Search, Loader2 } from "lucide-react";

interface SearchBarProps {
  onSearch: (query: string) => void;
  isLoading: boolean;
}

export function SearchBar({ onSearch, isLoading }: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query);
    }
  };

  return (
    <Card className="p-6 backdrop-blur-sm bg-card/80 border-sidebar-border shadow-lg hover:shadow-xl transition-shadow duration-300">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div
          className={`flex gap-2 transition-all duration-300 ${isFocused ? "scale-105" : "scale-100"}`}
          style={{ transformOrigin: "left" }}
        >
          <div className="flex-1 relative">
            <Input
              type="text"
              placeholder="Search for a topic, phrase, or story..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              className="py-1.5 pr-10 transition-all duration-200 border-primary/20 focus:border-primary"
              disabled={isLoading}
            />
            <Search
              className={`absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-all duration-300 ${isFocused ? "text-primary" : ""}`}
              size={18}
            />
          </div>
          <Button
            type="submit"
            disabled={isLoading || !query.trim()}
            className="gap-2 min-w-24 transition-all duration-200 hover:shadow-lg"
          >
            {isLoading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                <span className="hidden sm:inline">Searching</span>
              </>
            ) : (
              "Search"
            )}
          </Button>
        </div>

        {isLoading && (
          <div className="flex items-center justify-center py-12 animate-in fade-in duration-300">
            <div className="text-center space-y-4">
              <div className="inline-block">
                <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium text-foreground">
                  Finding verses...
                </p>
                <p className="text-xs text-muted-foreground">
                  Searching scripture database
                </p>
              </div>
            </div>
          </div>
        )}
      </form>
    </Card>
  );
}
