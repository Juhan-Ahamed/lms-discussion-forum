import { MessageSquare } from "lucide-react";
import { formatNumber } from "@/lib/utils";
import { ReplyItem } from "./ReplyItem";
import { Reply as ReplyType } from "@/types/reply";
import { User as UserType } from "@/types/user";
import { Thread } from "@/types/thread";

interface RepliesListProps {
  replies: ReplyType[];
  currentUser: UserType;
  thread: Thread;
  onReplyVote: (replyId: string, type: "up" | "down") => void;
  onAcceptAnswer: (replyId: string) => void;
}

export function RepliesList({
  replies,
  currentUser,
  thread,
  onReplyVote,
  onAcceptAnswer,
}: RepliesListProps) {
  if (replies.length === 0) {
    return (
      <div className="py-8 text-center">
        <MessageSquare className="text-muted-foreground mx-auto mb-4 h-12 w-12" />
        <h3 className="mb-2 text-lg font-semibold">No replies yet</h3>
        <p className="text-muted-foreground">
          Be the first to reply to this thread!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">
        {formatNumber(replies.length)}{" "}
        {replies.length === 1 ? "Reply" : "Replies"}
      </h2>

      {replies.map((reply) => (
        <ReplyItem
          key={reply.id}
          reply={reply}
          currentUser={currentUser}
          onReply={() => {}}
          onVote={onReplyVote}
          onAccept={
            currentUser.role === "instructor" ||
            currentUser.id === thread.author.id
              ? onAcceptAnswer
              : undefined
          }
        />
      ))}
    </div>
  );
}
