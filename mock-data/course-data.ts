import { Course } from "@/types/course";
import { mockUsers } from "@/mock-data/user-data";

export const mockCourses: Course[] = [
  {
    id: "cs101",
    name: "Introduction to Computer Science",
    code: "CS 101",
    instructor: mockUsers[1],
  },
  {
    id: "math201",
    name: "Advanced Mathematics",
    code: "MATH 201",
    instructor: mockUsers[1],
  },
];
