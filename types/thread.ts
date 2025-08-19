import { User } from "@/types/user";

export interface Thread {
  id: string;
  title: string;
  body: string;
  author: User;
  courseId: string;
  createdAt: Date;
  updatedAt: Date;
  tags: string[];
  isPinned: boolean;
  isLocked: boolean;
  hasAcceptedAnswer: boolean;
  votes: {
    up: number;
    down: number;
  };
  replyCount: number;
  lastActivity: Date;
  lastActivityBy?: User;
}
