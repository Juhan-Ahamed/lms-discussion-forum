import { User } from "@/types/user";

export const mockUsers: User[] = [
  {
    id: "1",
    name: "John Doe",
    email: "john@example.com",
    role: "student",
    joinedAt: new Date("2023-09-01"),
  },
  {
    id: "2",
    name: "Dr. Sarah Wilson",
    email: "sarah@example.com",
    role: "instructor",
    joinedAt: new Date("2023-08-15"),
  },
  {
    id: "3",
    name: "Alice Johnson",
    email: "alice@example.com",
    role: "student",
    joinedAt: new Date("2023-09-03"),
  },
  {
    id: "4",
    name: "Bob Smith",
    email: "bob@example.com",
    role: "student",
    joinedAt: new Date("2023-09-02"),
  },
];
