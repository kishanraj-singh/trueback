"use client";

import { Card } from "@/components/ui/card";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { fetcher, timeAgo } from "@/lib/utils";
import { FolderCodeIcon } from "lucide-react";
import useSWR from "swr";
import { CreateProjectDialog } from "./create-project.dialog";
import Link from "next/link";
import { ProjectWithUnreadCount } from "@/types";

export function DashboardClient({
  projects: initialProjects,
}: {
  projects: ProjectWithUnreadCount[];
}) {
  const { data: projects = initialProjects } = useSWR<ProjectWithUnreadCount[]>(
    "/api/projects",
    fetcher,
  );

  return (
    <div className="w-full flex flex-col gap-10 py-5 mx-auto">
      <div className="w-full flex justify-between items-center">
        <div className="grid gap-1">
          <h1 className="text-xl font-semibold">Projects</h1>
          <p className="text-sm text-muted-foreground">
            Create a project and start collecting feedback via SDK
          </p>
        </div>

        <CreateProjectDialog />
      </div>

      {projects.length === 0 ? (
        <Empty className="border border-dashed p-10 bg-secondary/10">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <FolderCodeIcon className="size-5" />
            </EmptyMedia>
            <EmptyTitle>No Projects Yet</EmptyTitle>
            <EmptyDescription>
              Get started by creating your first project.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent className="flex-row justify-center gap-2">
            <CreateProjectDialog />
          </EmptyContent>
        </Empty>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <Link key={project.id} href={`/dashboard/project/${project.id}`}>
              <Card className="w-full h-30 p-6 hover:bg-secondary/25 relative">
                <div className="grid gap-2">
                  <p className="font-semibold">{project.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {timeAgo(project.createdAt)}
                  </p>
                </div>
                <div className="flex gap-3 absolute top-6 right-6">
                  {project._count.feedbacks !== 0 && (
                    <p className="text-sm font-semibold">
                      {project._count.feedbacks} New
                    </p>
                  )}
                </div>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
