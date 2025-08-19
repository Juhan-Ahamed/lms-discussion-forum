"use client";

import React from "react";
import Link from "next/link";
import {
  MessageSquare,
  ChevronUp,
  ChevronDown,
  Pin,
  Lock,
  CheckCircle,
  Clock,
  User,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { formatDate, formatNumber } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { Thread } from "@/types/thread";

interface ThreadCardProps {
  thread: Thread;
  onVote?: (threadId: string, type: "up" | "down") => void;
}

export function ThreadCard({ thread, onVote }: ThreadCardProps) {
  const voteScore = thread.votes.up - thread.votes.down;

  const handleVote = (type: "up" | "down", e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onVote?.(thread.id, type);
  };

  return (
    <Card
      className={cn(
        "transition-shadow hover:shadow-md",
        thread.isPinned && "border-primary/50 bg-primary/5",
      )}
    >
      <CardContent className="p-4 sm:p-6">
        <div className="flex gap-4">
          {/* Vote Section */}
          <div className="flex min-w-[50px] flex-col items-center space-y-1">
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0 hover:bg-green-100"
              onClick={(e) => handleVote("up", e)}
            >
              <ChevronUp className="h-4 w-4" />
            </Button>
            <span
              className={cn(
                "text-sm font-medium",
                voteScore > 0
                  ? "text-green-600"
                  : voteScore < 0
                    ? "text-red-600"
                    : "text-muted-foreground",
              )}
            >
              {formatNumber(voteScore)}
            </span>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0 hover:bg-red-100"
              onClick={(e) => handleVote("down", e)}
            >
              <ChevronDown className="h-4 w-4" />
            </Button>
          </div>

          {/* Main Content */}
          <div className="min-w-0 flex-1">
            <div className="mb-2 flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                {thread.isPinned && <Pin className="text-primary h-4 w-4" />}
                {thread.isLocked && (
                  <Lock className="text-muted-foreground h-4 w-4" />
                )}
                {thread.hasAcceptedAnswer && (
                  <CheckCircle className="h-4 w-4 text-green-600" />
                )}
              </div>
            </div>

            <h3 className="hover:text-primary line-clamp-2 text-lg font-semibold transition-colors">
              <Link href={`/threads/${thread.id}`}>{thread.title}</Link>
            </h3>

            <p className="text-muted-foreground mt-2 line-clamp-2">
              {thread.body}
            </p>

            {/* Tags */}
            {thread.tags.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1">
                {thread.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            )}

            {/* Meta Information */}
            <div className="text-muted-foreground mt-4 flex flex-col justify-between gap-5 text-sm sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  <User className="h-3 w-3" />
                  <span>{thread.author.name}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  <span>{formatDate(thread.createdAt)}</span>
                </div>
              </div>

              <div className="flex flex-col-reverse gap-4 sm:flex-row sm:items-center">
                <div className="flex items-center gap-1">
                  <MessageSquare className="h-3 w-3" />
                  <span>{formatNumber(thread.replyCount)} replies</span>
                </div>
                {thread.lastActivityBy && (
                  <span>
                    Last active {formatDate(thread.lastActivity)} by{" "}
                    {thread.lastActivityBy.name}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
