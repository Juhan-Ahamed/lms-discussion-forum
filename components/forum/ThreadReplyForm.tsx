import { MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ReplyForm } from "./ReplyForm";
import { Thread } from "@/types/thread";
import { Reply as ReplyType } from "@/types/reply";

interface ThreadReplyFormProps {
  thread: Thread;
  showReplyForm: boolean;
  onShowReplyForm: (show: boolean) => void;
  onReplySubmit: (reply: ReplyType) => void;
}

export function ThreadReplyForm({
  thread,
  showReplyForm,
  onShowReplyForm,
  onReplySubmit,
}: ThreadReplyFormProps) {
  if (thread.isLocked) return null;

  return (
    <Card className="mb-6">
      <CardContent className="pt-6">
        {!showReplyForm ? (
          <Button onClick={() => onShowReplyForm(true)} className="w-full">
            <MessageSquare className="mr-2 h-4 w-4" />
            Write a Reply
          </Button>
        ) : (
          <ReplyForm
            threadId={thread.id}
            onReplySubmit={onReplySubmit}
            onCancel={() => onShowReplyForm(false)}
            placeholder="Share your thoughts or answer the question..."
          />
        )}
      </CardContent>
    </Card>
  );
}
