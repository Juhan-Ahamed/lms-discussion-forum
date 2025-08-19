import { CreateThread } from "@/components/forum/CreateThread";
import { notFound } from "next/navigation";
import { getCourse } from "@/mock-data/mock-api";

interface NewThreadPageProps {
  params: Promise<{
    courseId: string;
  }>;
}

const NewThreadPage = async ({ params }: NewThreadPageProps) => {
  const { courseId } = await params;
  const course = await getCourse(courseId);

  if (!course) {
    notFound();
  }

  return <CreateThread courseId={courseId} courseName={course.name} />;
};
export default NewThreadPage;
