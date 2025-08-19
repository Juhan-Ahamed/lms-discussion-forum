import ForumIndex from "@/components/forum/ForumIndex";

import { notFound } from "next/navigation";
import { getCourse } from "@/mock-data/mock-api";

interface ForumPageProps {
  params: Promise<{
    courseId: string;
  }>;
}

const ForumPage = async ({ params }: ForumPageProps) => {
  const { courseId } = await params;
  const course = await getCourse(courseId);
  if (!course) {
    notFound();
  }

  return <ForumIndex courseId={courseId} courseName={course.name} />;
};
export default ForumPage;
