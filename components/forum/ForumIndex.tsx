"use client";

import { useState, useEffect, useMemo, useCallback, useRef } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SearchFilters } from "./SearchFilters";
import { ThreadCard } from "./ThreadCard";
import { getThreads } from "@/mock-data/mock-api";
import toast from "react-hot-toast";
import { Thread } from "@/types/thread";
import { Skeleton } from "@/components/ui/skeleton";

interface ForumIndexProps {
  courseId: string;
  courseName: string;
}

const THREADS_PER_PAGE = 10;

const ForumIndex = ({ courseId, courseName }: ForumIndexProps) => {
  const [threads, setThreads] = useState<Thread[]>([]);
  const [query, setQuery] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [status, setStatus] = useState("all");
  const [sort, setSort] = useState("newest");

  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  const observer = useRef<IntersectionObserver | null>(null);
  const lastThreadElementRef = useCallback(
    (node: HTMLDivElement) => {
      if (isLoading) return;
      if (observer.current) observer.current.disconnect();
      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          setPage((prevPage) => prevPage + 1);
        }
      });
      if (node) observer.current.observe(node);
    },
    [isLoading, hasMore],
  );

  // Get available tags from all threads
  const availableTags = useMemo(() => {
    const allTags = threads.flatMap((thread) => thread.tags);
    return [...new Set(allTags)].sort();
  }, [threads]);

  const loadThreads = useCallback(
    async (pageNum: number, reset = false) => {
      try {
        setIsLoading(true);
        const filters = {
          query: query.trim(),
          tags: selectedTags,
          status,
          sort,
          page: pageNum,
          limit: THREADS_PER_PAGE,
        };

        const data = await getThreads(courseId, filters);

        if (reset) {
          setThreads(data);
        } else {
          setThreads((prev) => [...prev, ...data]);
        }

        // Check if we have more data
        setHasMore(data.length === THREADS_PER_PAGE);
      } catch (error) {
        toast.error("Failed to load threads. Please try again.");
        console.error(error);
      } finally {
        setIsLoading(false);
        setIsInitialLoad(false);
      }
    },
    [courseId, query, selectedTags, status, sort],
  );

  useEffect(() => {
    setPage(1);
    setHasMore(true);
    loadThreads(1, true);
  }, [courseId, query, selectedTags, status, sort]);

  useEffect(() => {
    if (page > 1) {
      loadThreads(page, false);
    }
  }, [page, loadThreads]);

  const handleTagToggle = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    );
  };

  const handleVote = async (threadId: string, type: "up" | "down") => {
    // Optimistic update
    setThreads((prev) =>
      prev.map((thread) => {
        if (thread.id === threadId) {
          const newVotes = { ...thread.votes };
          if (type === "up") {
            newVotes.up += 1;
          } else {
            newVotes.down += 1;
          }
          return { ...thread, votes: newVotes };
        }
        return thread;
      }),
    );

    toast.success(`Your ${type}vote has been recorded.`);
  };

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">
            <Link href="/">Discussion Forum</Link>
          </h1>
          <p className="text-muted-foreground mt-1">{courseName}</p>
        </div>
        <Button asChild>
          <Link href={`/courses/${courseId}/forum/new`}>
            <Plus className="mr-2 h-4 w-4" />
            New Thread
          </Link>
        </Button>
      </div>

      {/* Search and Filters */}
      <div className="mb-6">
        <SearchFilters
          query={query}
          onQueryChange={setQuery}
          selectedTags={selectedTags}
          onTagToggle={handleTagToggle}
          status={status}
          onStatusChange={setStatus}
          sort={sort}
          onSortChange={setSort}
          availableTags={availableTags}
        />
      </div>

      {/* Threads List */}
      {threads.length === 0 ? (
        <div className="py-12 text-center">
          <h3 className="mb-2 text-lg font-semibold">No threads found</h3>
          <p className="text-muted-foreground mb-4">
            {query || selectedTags.length > 0 || status !== "all"
              ? "Try adjusting your filters or search terms."
              : "Be the first to start a discussion!"}
          </p>
          <Button asChild>
            <Link href={`/courses/${courseId}/forum/new`}>
              Create First Thread
            </Link>
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {threads.map((thread, index) => {
            if (threads.length === index + 1) {
              return (
                <div key={thread.id} ref={lastThreadElementRef}>
                  <ThreadCard thread={thread} onVote={handleVote} />
                </div>
              );
            } else {
              return (
                <ThreadCard
                  key={thread.id}
                  thread={thread}
                  onVote={handleVote}
                />
              );
            }
          })}

          {/* Loading indicator at the bottom */}
          {isLoading && (
            <div className="space-y-4">
              <Skeleton className="h-40" />
              <Skeleton className="h-40" />
              <Skeleton className="h-40" />
              <Skeleton className="h-40" />
            </div>
          )}

          {/* End of results indicator */}
          {!hasMore && threads.length > 0 && (
            <div className="py-6 text-center">
              <p className="text-muted-foreground text-sm">
                You&apos;ve reached the end of the threads
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ForumIndex;
