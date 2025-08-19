"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send, Loader2, AtSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { createReplySchema, type CreateReplyInput } from "@/lib/validations";
import toast from "react-hot-toast";
import { Reply } from "@/types/reply";

interface ReplyFormProps {
  threadId: string;
  parentId?: string;
  onReplySubmit: (reply: Reply) => void;
  onCancel?: () => void;
  placeholder?: string;
}

export function ReplyForm({
  threadId,
  parentId,
  onReplySubmit,
  onCancel,
  placeholder = "Write your reply...",
}: ReplyFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  // const [showMentions, setShowMentions] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm<CreateReplyInput>({
    resolver: zodResolver(createReplySchema),
    defaultValues: {
      body: "",
      parentId,
    },
  });

  const bodyValue = watch("body");

  const onSubmit = async (data: CreateReplyInput) => {
    try {
      setIsSubmitting(true);

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 800));

      // Create mock reply
      const newReply = {
        id: `reply-${Date.now()}`,
        threadId,
        parentId: data.parentId,
        body: data.body,
        author: {
          id: "current-user",
          name: "Current User",
          email: "user@example.com",
          role: "student" as const,
          joinedAt: new Date(),
        },
        createdAt: new Date(),
        updatedAt: new Date(),
        isAccepted: false,
        votes: { up: 0, down: 0 },
        mentions: [],
      };

      onReplySubmit(newReply);
      reset();

      toast.success("Your reply has been posted successfully.");
    } catch (error) {
      toast.error("Failed to post reply. Please try again.");
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-2">
        <Textarea
          placeholder={placeholder}
          rows={4}
          {...register("body")}
          className={errors.body ? "border-red-500" : ""}
        />
        {errors.body && (
          <p className="text-sm text-red-500">{errors.body.message}</p>
        )}
        <div className="text-muted-foreground flex justify-between text-sm">
          <div className="flex items-center gap-2">
            <AtSign className="h-3 w-3" />
            <span>Use @ to mention users</span>
          </div>
          <span>{bodyValue?.length || 0} characters</span>
        </div>
      </div>

      <div className="flex justify-end gap-2">
        {onCancel && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
        )}
        <Button
          type="submit"
          size="sm"
          disabled={isSubmitting || !bodyValue?.trim()}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-3 w-3 animate-spin" />
              Posting...
            </>
          ) : (
            <>
              <Send className="mr-2 h-3 w-3" />
              Post Reply
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
