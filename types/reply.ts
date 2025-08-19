import { User } from "@/types/user";

export interface Reply {
  id: string;
  threadId: string;
  body: string;
  author: User;
  createdAt: Date;
  updatedAt: Date;
  parentId?: string;
  isAccepted: boolean;
  votes: {
    up: number;
    down: number;
  };
  mentions: string[];
  replies?: Reply[];
}
