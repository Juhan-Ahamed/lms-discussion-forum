import { useState } from "react";
import {
  ChevronUp,
  ChevronDown,
  CheckCircle,
  Edit,
  Trash2,
  Reply,
  User,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ReplyForm } from "./ReplyForm";
import { formatDate, formatNumber, cn } from "@/lib/utils";
import { Reply as ReplyType } from "@/types/reply";
import { User as UserType } from "@/types/user";

interface ReplyItemProps {
  reply: ReplyType;
  level?: number;
  currentUser?: UserType;
  onReply: (parentId: string) => void;
  onVote: (replyId: string, type: "up" | "down") => void;
  onAccept?: (replyId: string) => void;
}

export function ReplyItem({
  reply,
  level = 0,
  currentUser,
  onReply,
  onVote,
  onAccept,
}: ReplyItemProps) {
  const [showReplyForm, setShowReplyForm] = useState(false);
  const voteScore = reply.votes.up - reply.votes.down;
  const isAuthor = currentUser?.id === reply.author.id;
  const maxLevel = 2; // Maximum nesting level

  const handleVote = (type: "up" | "down") => {
    onVote(reply.id, type);
  };

  const handleReplySubmit = (newReply: ReplyType) => {
    setShowReplyForm(false);
    console.log(newReply);
    // The parent component will handle adding the reply
  };

  return (
    <div
      className={cn(
        "border-l-2 border-gray-200 pl-4",
        level > 0 && "ml-4",
        reply.isAccepted && "border-l-green-500 bg-green-50/50",
      )}
    >
      <div className="mb-4 flex gap-3">
        <div className="flex flex-col items-center space-y-1">
          <Button
            variant="ghost"
            size="sm"
            className="h-6 w-6 p-0 hover:bg-green-100"
            onClick={() => handleVote("up")}
          >
            <ChevronUp className="h-3 w-3" />
          </Button>
          <span
            className={cn(
              "text-xs font-medium",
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
            className="h-6 w-6 p-0 hover:bg-red-100"
            onClick={() => handleVote("down")}
          >
            <ChevronDown className="h-3 w-3" />
          </Button>
        </div>

        {/* Reply Content */}
        <div className="flex-1">
          <div className="mb-2 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 text-sm">
                <User className="h-3 w-3" />
                <span className="font-medium">{reply.author.name}</span>
                {reply.author.role === "instructor" && (
                  <Badge variant="secondary" className="text-xs">
                    Instructor
                  </Badge>
                )}
              </div>
              <div className="text-muted-foreground flex items-center gap-1 text-xs">
                <Clock className="h-3 w-3" />
                <span>{formatDate(reply.createdAt)}</span>
              </div>
              {reply.isAccepted && (
                <div className="flex items-center gap-1 text-green-600">
                  <CheckCircle className="h-3 w-3" />
                  <span className="text-xs font-medium">Accepted Answer</span>
                </div>
              )}
            </div>

            <div className="flex items-center gap-1">
              {onAccept && !reply.isAccepted && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-green-600 hover:text-green-700"
                  onClick={() => onAccept(reply.id)}
                >
                  <CheckCircle className="h-3 w-3" />
                </Button>
              )}
              {isAuthor && (
                <>
                  <Button variant="ghost" size="sm">
                    <Edit className="h-3 w-3" />
                  </Button>
                  <Button variant="ghost" size="sm" className="text-red-600">
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </>
              )}
            </div>
          </div>

          <div className="prose prose-sm mb-3 max-w-none">
            <p className="text-sm leading-relaxed">{reply.body}</p>
          </div>

          <div className="text-muted-foreground flex items-center gap-2 text-xs">
            {level < maxLevel && (
              <Button
                variant="ghost"
                size="sm"
                className="h-6 px-2 text-xs"
                onClick={() => setShowReplyForm(!showReplyForm)}
              >
                <Reply className="mr-1 h-3 w-3" />
                Reply
              </Button>
            )}
          </div>

          {/* Reply Form */}
          {showReplyForm && (
            <div className="mt-3 rounded bg-gray-50 p-3">
              <ReplyForm
                threadId={reply.threadId}
                parentId={reply.id}
                onReplySubmit={handleReplySubmit}
                onCancel={() => setShowReplyForm(false)}
                placeholder="Write your reply..."
              />
            </div>
          )}

          {/* Nested Replies */}
          {reply.replies && reply.replies.length > 0 && (
            <div className="mt-4 space-y-4">
              {reply.replies.map((nestedReply) => (
                <ReplyItem
                  key={nestedReply.id}
                  reply={nestedReply}
                  level={level + 1}
                  currentUser={currentUser}
                  onReply={onReply}
                  onVote={onVote}
                  onAccept={onAccept}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
