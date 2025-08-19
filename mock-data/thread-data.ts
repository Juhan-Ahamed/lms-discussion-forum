import { Thread } from "@/types/thread";
import { mockUsers } from "@/mock-data/user-data";
import { generateId, getRandomDate } from "@/lib/utils";

const availableTags = [
  "algorithms",
  "complexity",
  "help",
  "assignment",
  "guidelines",
  "study-group",
  "midterm",
  "collaboration",
  "javascript",
  "python",
  "java",
  "data-structures",
  "debugging",
  "performance",
  "testing",
  "design-patterns",
  "databases",
  "sql",
  "web-development",
  "react",
  "nodejs",
  "api",
  "security",
  "deployment",
  "machine-learning",
  "ai",
  "statistics",
  "mathematics",
  "linear-algebra",
  "project",
  "homework",
  "lecture",
  "notes",
  "resources",
  "books",
  "tutorial",
];

const threadTemplates = [
  {
    titlePrefix: "Need help with",
    bodyTemplate:
      "I'm struggling with this concept and could use some guidance. Can someone help explain?",
  },
  {
    titlePrefix: "Question about",
    bodyTemplate:
      "I have a question regarding this topic. Any insights would be appreciated.",
  },
  {
    titlePrefix: "Discussion:",
    bodyTemplate:
      "Let's discuss this topic and share our thoughts and experiences.",
  },
  {
    titlePrefix: "Assignment help -",
    bodyTemplate:
      "Working on this assignment and running into some issues. Looking for guidance.",
  },
  {
    titlePrefix: "Clarification needed on",
    bodyTemplate:
      "The lecture material wasn't entirely clear to me. Could someone clarify?",
  },
  {
    titlePrefix: "Study materials for",
    bodyTemplate:
      "Does anyone have good study resources or materials for this topic?",
  },
  {
    titlePrefix: "Project idea:",
    bodyTemplate:
      "I'm working on a project related to this. Thought I'd share my progress and get feedback.",
  },
  {
    titlePrefix: "Bug in my code -",
    bodyTemplate:
      "I'm getting an error in my implementation. Can someone spot what's wrong?",
  },
];

const topics = [
  "Recursion",
  "Linked Lists",
  "Binary Trees",
  "Graph Algorithms",
  "Dynamic Programming",
  "Hash Tables",
  "Sorting Algorithms",
  "Binary Search",
  "Stack and Queue",
  "Heap Data Structure",
  "Object-Oriented Programming",
  "Design Patterns",
  "Database Normalization",
  "SQL Joins",
  "RESTful APIs",
  "Authentication",
  "Caching Strategies",
  "Load Balancing",
  "Microservices",
  "React Hooks",
  "State Management",
  "Component Lifecycle",
  "JavaScript Promises",
  "Async/Await",
  "Unit Testing",
  "Integration Testing",
  "Code Coverage",
  "Debugging Techniques",
  "Performance Optimization",
  "Git Workflows",
  "Code Reviews",
  "Agile Methodology",
  "System Design",
  "Scalability",
];

const getRandomUser = () =>
  mockUsers[Math.floor(Math.random() * mockUsers.length)];

const getRandomTags = (min: number = 1, max: number = 4): string[] => {
  const shuffled = availableTags.sort(() => 0.5 - Math.random());
  const count = Math.floor(Math.random() * (max - min + 1)) + min;
  return shuffled.slice(0, count);
};

export const mockThreads: Thread[] = [
  {
    id: generateId(),
    title: "Understanding Big O Notation - Need Help!",
    body: "I'm having trouble understanding the concept of Big O notation. Can someone explain it in simple terms with examples?",
    author: mockUsers[0],
    courseId: "cs101",
    createdAt: new Date("2025-01-15T10:00:00Z"),
    updatedAt: new Date("2025-01-15T10:00:00Z"),
    tags: ["algorithms", "complexity", "help"],
    isPinned: false,
    isLocked: false,
    hasAcceptedAnswer: true,
    votes: { up: 15, down: 2 },
    replyCount: 8,
    lastActivity: new Date("2025-01-16T14:30:00Z"),
    lastActivityBy: mockUsers[1],
  },
  {
    id: generateId(),
    title: "Assignment 3 - Submission Guidelines",
    body: "Please review the submission guidelines for Assignment 3. All submissions must include proper documentation and unit tests.",
    author: mockUsers[1],
    courseId: "cs101",
    createdAt: new Date("2025-01-14T09:00:00Z"),
    updatedAt: new Date("2025-01-14T09:00:00Z"),
    tags: ["assignment", "guidelines"],
    isPinned: true,
    isLocked: false,
    hasAcceptedAnswer: false,
    votes: { up: 25, down: 0 },
    replyCount: 12,
    lastActivity: new Date("2025-01-17T11:20:00Z"),
    lastActivityBy: mockUsers[2],
  },
  {
    id: generateId(),
    title: "Study Group for Midterm Exam",
    body: "Looking to form a study group for the upcoming midterm. We can meet weekly to review concepts and practice problems together.",
    author: mockUsers[2],
    courseId: "cs101",
    createdAt: new Date("2025-01-13T16:00:00Z"),
    updatedAt: new Date("2025-01-13T16:00:00Z"),
    tags: ["study-group", "midterm", "collaboration"],
    isPinned: false,
    isLocked: false,
    hasAcceptedAnswer: false,
    votes: { up: 8, down: 1 },
    replyCount: 5,
    lastActivity: new Date("2025-01-15T09:45:00Z"),
    lastActivityBy: mockUsers[3],
  },

  // Generate 47 more threads to reach 50 total
  ...Array.from({ length: 47 }, (_, index) => {
    const template =
      threadTemplates[Math.floor(Math.random() * threadTemplates.length)];
    const topic = topics[Math.floor(Math.random() * topics.length)];
    const author = getRandomUser();
    const createdAt = getRandomDate(
      new Date("2025-01-01T00:00:00Z"),
      new Date("2025-01-18T23:59:59Z"),
    );
    const lastActivity = getRandomDate(
      createdAt,
      new Date("2025-01-19T23:59:59Z"),
    );

    return {
      id: generateId(),
      title: `${template.titlePrefix} ${topic}`,
      body: `${template.bodyTemplate} This is related to ${topic.toLowerCase()} and I think it would be valuable for everyone in the class.`,
      author,
      courseId: "cs101",
      createdAt,
      updatedAt: createdAt,
      tags: getRandomTags(),
      isPinned: Math.random() < 0.1, // 10% chance of being pinned
      isLocked: Math.random() < 0.05, // 5% chance of being locked
      hasAcceptedAnswer: Math.random() < 0.3, // 30% chance of having accepted answer
      votes: {
        up: Math.floor(Math.random() * 30),
        down: Math.floor(Math.random() * 8),
      },
      replyCount: Math.floor(Math.random() * 20),
      lastActivity,
      lastActivityBy: getRandomUser(),
    };
  }),

  // Add some threads for different courses to test filtering
  ...Array.from({ length: 20 }, (_, index) => {
    const template =
      threadTemplates[Math.floor(Math.random() * threadTemplates.length)];
    const topic = topics[Math.floor(Math.random() * topics.length)];
    const author = getRandomUser();
    const createdAt = getRandomDate(
      new Date("2025-01-01T00:00:00Z"),
      new Date("2025-01-18T23:59:59Z"),
    );
    const lastActivity = getRandomDate(
      createdAt,
      new Date("2025-01-19T23:59:59Z"),
    );

    return {
      id: generateId(),
      title: `${template.titlePrefix} ${topic}`,
      body: `${template.bodyTemplate} This is an advanced topic that builds on previous concepts.`,
      author,
      courseId: "math201", // Different course
      createdAt,
      updatedAt: createdAt,
      tags: getRandomTags(),
      isPinned: Math.random() < 0.08,
      isLocked: Math.random() < 0.03,
      hasAcceptedAnswer: Math.random() < 0.4,
      votes: {
        up: Math.floor(Math.random() * 25),
        down: Math.floor(Math.random() * 5),
      },
      replyCount: Math.floor(Math.random() * 15),
      lastActivity,
      lastActivityBy: getRandomUser(),
    };
  }),
];
