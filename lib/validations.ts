import { z } from "zod";

export const createThreadSchema = z.object({
  title: z
    .string()
    .min(5, "Title must be at least 5 characters")
    .max(200, "Title must be less than 200 characters"),
  body: z
    .string()
    .min(10, "Body must be at least 10 characters")
    .max(10000, "Body must be less than 10000 characters"),
  tags: z.array(z.string()).max(5, "Maximum 5 tags allowed"),
});

export const createReplySchema = z.object({
  body: z
    .string()
    .min(1, "Reply cannot be empty")
    .max(5000, "Reply must be less than 5000 characters"),
  parentId: z.string().optional(),
});

export const searchFiltersSchema = z.object({
  query: z.string().optional(),
  tags: z.array(z.string()).optional(),
  status: z.enum(["all", "pinned", "answered", "unanswered"]).default("all"),
  sort: z.enum(["newest", "oldest", "active", "top"]).default("newest"),
});

export type CreateThreadInput = z.infer<typeof createThreadSchema>;
export type CreateReplyInput = z.infer<typeof createReplySchema>;
export type SearchFiltersInput = z.infer<typeof searchFiltersSchema>;
