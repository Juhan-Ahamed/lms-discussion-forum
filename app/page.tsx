import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageSquare, Users, BookOpen } from "lucide-react";
import { mockCourses } from "@/mock-data/course-data";

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold">LMS Discussion Forum</h1>
          <p className="text-muted-foreground text-xl">
            Connect, collaborate, and learn together
          </p>
        </div>

        {/* Stats */}
        <div className="mb-12 grid gap-6 md:grid-cols-3">
          <Card>
            <CardContent className="flex items-center p-6">
              <MessageSquare className="text-primary mr-3 h-8 w-8" />
              <div>
                <p className="text-2xl font-bold">1,234</p>
                <p className="text-muted-foreground text-sm">Total Threads</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center p-6">
              <Users className="text-primary mr-3 h-8 w-8" />
              <div>
                <p className="text-2xl font-bold">456</p>
                <p className="text-muted-foreground text-sm">Active Users</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center p-6">
              <BookOpen className="text-primary mr-3 h-8 w-8" />
              <div>
                <p className="text-2xl font-bold">12</p>
                <p className="text-muted-foreground text-sm">Courses</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Courses */}
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold">Available Courses</h2>

          <div className="grid gap-6 md:grid-cols-2">
            {mockCourses.map((course) => (
              <Card
                key={course.id}
                className="transition-shadow hover:shadow-md"
              >
                <CardHeader>
                  <CardTitle>{course.name}</CardTitle>
                  <p className="text-muted-foreground">{course.code}</p>
                </CardHeader>
                <CardContent>
                  <Button asChild className="w-full">
                    <Link href={`/courses/${course.id}/forum`}>View Forum</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Features */}
        <div className="mt-16">
          <h2 className="mb-8 text-center text-2xl font-semibold">Features</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="text-center">
              <div className="bg-primary/10 mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full p-3">
                <MessageSquare className="text-primary h-6 w-6" />
              </div>
              <h3 className="mb-2 font-semibold">Rich Discussions</h3>
              <p className="text-muted-foreground text-sm">
                Create and participate in threaded discussions with voting and
                moderation tools.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full p-3">
                <Users className="text-primary h-6 w-6" />
              </div>
              <h3 className="mb-2 font-semibold">User Mentions</h3>
              <p className="text-muted-foreground text-sm">
                Tag and notify other users with @mentions to keep conversations
                flowing.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full p-3">
                <BookOpen className="text-primary h-6 w-6" />
              </div>
              <h3 className="mb-2 font-semibold">Course Integration</h3>
              <p className="text-muted-foreground text-sm">
                Seamlessly integrated with your course materials and
                assignments.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
