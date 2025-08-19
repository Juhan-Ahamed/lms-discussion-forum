import ThreadDetail from "@/components/forum/ThreadDetail";

interface ThreadPageProps {
  params: Promise<{
    threadId: string;
  }>;
}

const ThreadDetails = async ({ params }: ThreadPageProps) => {
  const { threadId } = await params;
  return <ThreadDetail threadId={threadId} />;
};

export default ThreadDetails;
