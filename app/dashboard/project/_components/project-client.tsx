"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FeedbacksTab } from "./feedbacks-tab";
import { SetupTab } from "./setup-tab";
import { SettingsTab } from "./settings-tab";
import { fetcher } from "@/lib/utils";
import { ProjectWithFeedbacks } from "@/types";
import useSWR from "swr";
import {
  ChevronLeftIcon,
  Code2Icon,
  MessageSquareIcon,
  SettingsIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useEffect } from "react";
import axios from "axios";

export function ProjectClient({
  project: initialProject,
}: {
  project: ProjectWithFeedbacks;
}) {
  const { data: project = initialProject } = useSWR<ProjectWithFeedbacks>(
    `/api/projects/${initialProject.id}`,
    fetcher,
  );

  useEffect(() => {
    axios.patch(`/api/projects/${project.id}/read-all`);
  }, [project]);

  return (
    <div className="w-full flex flex-col gap-10">
      <div>
        <Link href="/dashboard">
          <Button variant="link" className="p-0 text-muted-foreground">
            <ChevronLeftIcon /> Back to dashboard
          </Button>
        </Link>
      </div>

      <Tabs defaultValue="feedbacks" className="w-full space-y-10">
        <TabsList variant="line" className="gap-4">
          <TabsTrigger value="feedbacks">
            <MessageSquareIcon />
            Feedbacks
          </TabsTrigger>
          <TabsTrigger value="setup">
            <Code2Icon />
            Setup
          </TabsTrigger>
          <TabsTrigger value="settings">
            <SettingsIcon />
            Settings
          </TabsTrigger>
        </TabsList>

        <TabsContent value="feedbacks">
          <FeedbacksTab project={project} />
        </TabsContent>

        <TabsContent value="setup">
          <SetupTab project={project} />
        </TabsContent>

        <TabsContent value="settings">
          <SettingsTab project={project} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
