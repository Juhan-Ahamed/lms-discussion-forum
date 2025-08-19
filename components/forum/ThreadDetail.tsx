"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reply as ReplyType } from "@/types/reply";
import { User as UserType } from "@/types/user";
import { Thread } from "@/types/thread";
import { getReplies, getThread } from "@/mock-data/mock-api";
import { ThreadContent } from "./ThreadContent";
import { ThreadReplyForm } from "./ThreadReplyForm";
import { RepliesList } from "./RepliesList";
import { Skeleton } from "@/components/ui/skeleton";

interface ThreadDetailProps {
  threadId: string;
}

const ThreadDetail = ({ threadId }: ThreadDetailProps) => {
  const [thread, setThread] = useState<Thread | null>(null);
  const [replies, setReplies] = useState<ReplyType[]>([]);
  const [loading, setLoading] = useState(false);
  const [showReplyForm, setShowReplyForm] = useState(false);

  // Mock current user
  const currentUser: UserType = {
    id: "current-user",
    name: "Current User",
    email: "user@example.com",
    role: "student",
    joinedAt: new Date(),
  };

  useEffect(() => {
    const loadThreadData = async () => {
      try {
        setLoading(true);
        const threadData = await getThread(threadId);
        const repliesData = await getReplies(threadId);

        setThread(threadData);
        setReplies(repliesData);
      } catch (error) {
        toast.error("Failed to load thread. Please try again.");
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadThreadData();
  }, [threadId]);

  const handleVote = (type: "up" | "down") => {
    if (!thread) return;

    setThread((prev) => {
      if (!prev) return prev;
      const newVotes = { ...prev.votes };
      if (type === "up") {
        newVotes.up += 1;
      } else {
        newVotes.down += 1;
      }
      return { ...prev, votes: newVotes };
    });

    toast.success(`Your ${type}vote has been recorded.`);
  };

  const handleReplyVote = (replyId: string, type: "up" | "down") => {
    setReplies((prev) =>
      prev.map((reply) => {
        if (reply.id === replyId) {
          const newVotes = { ...reply.votes };
          if (type === "up") {
            newVotes.up += 1;
          } else {
            newVotes.down += 1;
          }
          return { ...reply, votes: newVotes };
        }
        return reply;
      }),
    );

    toast.success(`Your ${type}vote has been recorded.`);
  };

  const handleReplySubmit = (newReply: ReplyType) => {
    setReplies((prev) => [...prev, newReply]);
    setShowReplyForm(false);

    if (thread) {
      setThread((prev) =>
        prev
          ? {
              ...prev,
              replyCount: prev.replyCount + 1,
              lastActivity: new Date(),
              lastActivityBy: currentUser,
            }
          : prev,
      );
    }
  };

  const handleAcceptAnswer = (replyId: string) => {
    setReplies((prev) =>
      prev.map((reply) => ({
        ...reply,
        isAccepted: reply.id === replyId,
      })),
    );

    setThread((prev) => (prev ? { ...prev, hasAcceptedAnswer: true } : prev));

    toast.success("This reply has been marked as the accepted answer.");
  };

  const handlePin = () => {
    setThread((prev) => (prev ? { ...prev, isPinned: !prev.isPinned } : prev));
    toast.success(
      `Thread has been ${thread?.isPinned ? "unpinned" : "pinned"}.`,
    );
  };

  const handleLock = () => {
    setThread((prev) => (prev ? { ...prev, isLocked: !prev.isLocked } : prev));
    toast.success(
      `Thread has been ${thread?.isLocked ? "unlocked" : "locked"}.`,
    );
  };

  if (loading) {
    return (
      <div className="container mx-auto max-w-4xl px-4 py-6">
        <div className="space-y-4">
          <Skeleton className="h-60" />
          <Skeleton className="h-24" />
          <Skeleton className="h-40" />
        </div>
      </div>
    );
  }

  if (!thread) return;

  return (
    <div className="container mx-auto max-w-4xl px-4 py-6">
      <div className="mb-6 flex items-center gap-4">
        <Button variant="ghost" size="sm" asChild>
          <Link href={`/courses/${thread.courseId}/forum`}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Forum
          </Link>
        </Button>
      </div>

      <ThreadContent
        thread={thread}
        currentUser={currentUser}
        onVote={handleVote}
        onPin={handlePin}
        onLock={handleLock}
      />

      <ThreadReplyForm
        thread={thread}
        showReplyForm={showReplyForm}
        onShowReplyForm={setShowReplyForm}
        onReplySubmit={handleReplySubmit}
      />

      <RepliesList
        replies={replies}
        currentUser={currentUser}
        thread={thread}
        onReplyVote={handleReplyVote}
        onAcceptAnswer={handleAcceptAnswer}
      />
    </div>
  );
};

export default ThreadDetail;
