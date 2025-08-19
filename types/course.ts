import { User } from "@/types/user";

export interface Course {
  id: string;
  name: string;
  code: string;
  instructor: User;
}
