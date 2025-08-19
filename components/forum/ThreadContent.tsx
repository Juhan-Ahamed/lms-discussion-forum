import {
  ChevronUp,
  ChevronDown,
  Pin,
  Lock,
  CheckCircle,
  Edit,
  Trash2,
  User,
  Clock,
  MessageSquare,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDate, formatNumber, cn } from "@/lib/utils";
import { Thread } from "@/types/thread";
import { User as UserType } from "@/types/user";

interface ThreadContentProps {
  thread: Thread;
  currentUser: UserType;
  onVote: (type: "up" | "down") => void;
  onPin: () => void;
  onLock: () => void;
}

export function ThreadContent({
  thread,
  currentUser,
  onVote,
  onPin,
  onLock,
}: ThreadContentProps) {
  const voteScore = thread.votes.up - thread.votes.down;

  return (
    <Card className="mb-6">
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="mb-2 flex items-center gap-2">
              {thread.isPinned && <Pin className="text-primary h-4 w-4" />}
              {thread.isLocked && (
                <Lock className="text-muted-foreground h-4 w-4" />
              )}
              {thread.hasAcceptedAnswer && (
                <CheckCircle className="h-4 w-4 text-green-600" />
              )}
            </div>

            <h1 className="mb-2 text-2xl font-bold">{thread.title}</h1>

            {thread.tags.length > 0 && (
              <div className="mb-4 flex flex-wrap gap-1">
                {thread.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
            )}

            <div className="text-muted-foreground flex items-center gap-4 text-sm">
              <div className="flex items-center gap-1">
                <User className="h-3 w-3" />
                <span>{thread.author.name}</span>
                {thread.author.role === "instructor" && (
                  <Badge variant="secondary" className="ml-1 text-xs">
                    Instructor
                  </Badge>
                )}
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                <span>{formatDate(thread.createdAt)}</span>
              </div>
              <div className="flex items-center gap-1">
                <MessageSquare className="h-3 w-3" />
                <span>{formatNumber(thread.replyCount)} replies</span>
              </div>
            </div>
          </div>

          {/* Vote Section */}
          <div className="flex flex-col items-center space-y-1">
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0 hover:bg-green-100"
              onClick={() => onVote("up")}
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
              onClick={() => onVote("down")}
            >
              <ChevronDown className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <div className="prose prose-sm mb-4 max-w-none">
          <p className="text-sm leading-relaxed whitespace-pre-wrap">
            {thread.body}
          </p>
        </div>

        {/* Thread Actions */}
        {(currentUser.role === "instructor" ||
          currentUser.id === thread.author.id) && (
          <div className="flex gap-2 border-t pt-4">
            {currentUser.role === "instructor" && (
              <>
                <Button variant="outline" size="sm" onClick={onPin}>
                  <Pin className="mr-2 h-3 w-3" />
                  {thread.isPinned ? "Unpin" : "Pin"}
                </Button>
                <Button variant="outline" size="sm" onClick={onLock}>
                  <Lock className="mr-2 h-3 w-3" />
                  {thread.isLocked ? "Unlock" : "Lock"}
                </Button>
              </>
            )}
            {currentUser.id === thread.author.id && (
              <>
                <Button variant="outline" size="sm">
                  <Edit className="mr-2 h-3 w-3" />
                  Edit
                </Button>
                <Button variant="outline" size="sm" className="text-red-600">
                  <Trash2 className="mr-2 h-3 w-3" />
                  Delete
                </Button>
              </>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
