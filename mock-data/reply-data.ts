import { Reply } from "@/types/reply";
import { mockUsers } from "@/mock-data/user-data";

export const mockReplies: Reply[] = [
  {
    id: "r1",
    threadId: "1",
    body: "Big O notation describes the upper bound of algorithm complexity. For example, O(n) means linear time - as input size doubles, execution time roughly doubles too.",
    author: mockUsers[1],
    createdAt: new Date("2025-01-15T11:00:00Z"),
    updatedAt: new Date("2025-01-15T11:00:00Z"),
    isAccepted: true,
    votes: { up: 12, down: 0 },
    mentions: [],
    replies: [
      {
        id: "r2",
        threadId: "1",
        parentId: "r1",
        body: "Thanks @Sarah! That makes much more sense now. Could you provide an example of O(n²) complexity?",
        author: mockUsers[0],
        createdAt: new Date("2025-01-15T11:30:00Z"),
        updatedAt: new Date("2025-01-15T11:30:00Z"),
        isAccepted: false,
        votes: { up: 3, down: 0 },
        mentions: ["Sarah"],
      },
      {
        id: "r3",
        threadId: "1",
        parentId: "r1",
        body: "O(n²) would be nested loops - like comparing every element with every other element in an array. Bubble sort is a classic example.",
        author: mockUsers[1],
        createdAt: new Date("2025-01-16T14:30:00Z"),
        updatedAt: new Date("2025-01-16T14:30:00Z"),
        isAccepted: false,
        votes: { up: 8, down: 0 },
        mentions: [],
      },
    ],
  },
];
