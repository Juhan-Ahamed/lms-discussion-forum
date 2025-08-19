import { Skeleton } from "@/components/ui/skeleton";

const Loading = () => {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-6">
      <div className="space-y-4">
        <Skeleton className="h-60" />
        <Skeleton className="h-24" />
        <Skeleton className="h-40" />
      </div>
    </div>
  );
};
export default Loading;
