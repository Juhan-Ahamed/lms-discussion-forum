import { Course } from "@/types/course";
import { Thread } from "@/types/thread";
import { Reply } from "@/types/reply";
import { mockCourses } from "@/mock-data/course-data";
import { mockThreads } from "@/mock-data/thread-data";
import { mockReplies } from "@/mock-data/reply-data";

export async function getThreads(
  courseId: string,
  filters: {
    query?: string;
    tags?: string[];
    status?: string;
    sort?: string;
    page?: number;
    limit?: number;
  } = {},
): Promise<Thread[]> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  const {
    query,
    tags = [],
    status = "all",
    sort = "newest",
    page = 1,
    limit = 10,
  } = filters;

  let filteredThreads = mockThreads.filter(
    (thread) => thread.courseId === courseId,
  );

  if (query && query.trim()) {
    const searchTerm = query.toLowerCase();
    filteredThreads = filteredThreads.filter(
      (thread) =>
        thread.title.toLowerCase().includes(searchTerm) ||
        thread.body.toLowerCase().includes(searchTerm) ||
        thread.author.name.toLowerCase().includes(searchTerm),
    );
  }

  if (tags.length > 0) {
    filteredThreads = filteredThreads.filter((thread) =>
      tags.every((tag) => thread.tags.includes(tag)),
    );
  }

  switch (status) {
    case "pinned":
      filteredThreads = filteredThreads.filter((thread) => thread.isPinned);
      break;
    case "answered":
      filteredThreads = filteredThreads.filter(
        (thread) => thread.hasAcceptedAnswer,
      );
      break;
    case "unanswered":
      filteredThreads = filteredThreads.filter(
        (thread) => !thread.hasAcceptedAnswer,
      );
      break;
    default:
      // "all" - no additional filtering
      break;
  }

  // Sort threads
  switch (sort) {
    case "oldest":
      filteredThreads.sort(
        (a, b) => a.createdAt.getTime() - b.createdAt.getTime(),
      );
      break;
    case "active":
      filteredThreads.sort(
        (a, b) => b.lastActivity.getTime() - a.lastActivity.getTime(),
      );
      break;
    case "top":
      filteredThreads.sort((a, b) => {
        const aScore = a.votes.up - a.votes.down;
        const bScore = b.votes.up - b.votes.down;
        return bScore - aScore;
      });
      break;
    default: // "newest"
      filteredThreads.sort(
        (a, b) => b.createdAt.getTime() - a.createdAt.getTime(),
      );
      break;
  }

  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedThreads = filteredThreads.slice(startIndex, endIndex);

  return paginatedThreads;
}

export async function getThread(threadId: string): Promise<Thread | null> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return mockThreads.find((thread) => thread.id === threadId) || null;
}

export async function getReplies(threadId: string): Promise<Reply[]> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return mockReplies.filter((reply) => reply.threadId === threadId);
}

export async function getCourse(courseId: string): Promise<Course | null> {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return mockCourses.find((course) => course.id === courseId) || null;
}
