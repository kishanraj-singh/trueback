"use client";

import { AlertTriangleIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { toast } from "sonner";
import axios from "axios";
import { useRouter } from "next/navigation";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { mutate } from "swr";
import { CopyButton } from "@/components/shared/copy-button";
import { Project } from "@prisma/client";
import { Separator } from "@/components/ui/separator";

export function SettingsTab({ project }: { project: Project }) {
  const router = useRouter();

  const handleDeleteProject = async () => {
    const toastId = toast.loading("Deleting project...");

    try {
      await axios.delete(`/api/projects/${project.id}`);

      toast.success("Project deleted", { id: toastId });
      router.push("/dashboard");
    } catch {
      toast.error("Failed to delete project", { id: toastId });
    }
  };

  const handleDeleteAllFeedbacks = async () => {
    const toastId = toast.loading("Deleting feedbacks...");

    try {
      await axios.delete(`/api/projects/${project.id}/feedbacks`);

      toast.success("Feedbacks deleted", { id: toastId });
      mutate(`/api/projects/${project.id}`);
    } catch {
      toast.error("Failed to delete feedbacks", { id: toastId });
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <Card className="p-0 gap-0">
        <CardHeader className="p-6 border-b">
          <CardTitle>Project Details</CardTitle>
        </CardHeader>

        <CardContent className="p-0">
          <div className="flex flex-col md:flex-row md:items-center gap-4 p-6">
            <div className="flex-1 grid gap-2">
              <p className="font-semibold">Project Name</p>
              <p className="text-sm text-muted-foreground">
                Display name for your project, used in the dashboard.
              </p>
            </div>
            <div>
              <InputGroup>
                <InputGroupAddon align="inline-end">
                  <InputGroupButton asChild>
                    <CopyButton text={project.name} />
                  </InputGroupButton>
                </InputGroupAddon>
                <InputGroupInput defaultValue={project.name} readOnly />
              </InputGroup>
            </div>
          </div>

          <Separator />

          <div className="flex flex-col md:flex-row md:items-center gap-4 p-6">
            <div className="flex-1 grid gap-2">
              <p className="font-semibold">Project ApiKey</p>
              <p className="text-sm text-muted-foreground">
                Your project API key, used to send feedbacks from your app.
              </p>
            </div>
            <div>
              <InputGroup>
                <InputGroupAddon align="inline-end">
                  <InputGroupButton asChild>
                    <CopyButton text={project.apiKey} />
                  </InputGroupButton>
                </InputGroupAddon>
                <InputGroupInput defaultValue={project.apiKey} readOnly />
              </InputGroup>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="p-0 gap-0">
        <CardHeader className="p-6 border-b">
          <CardTitle className="flex items-center gap-2 text-destructive">
            <AlertTriangleIcon className="size-5" />
            Danger Zone
          </CardTitle>
        </CardHeader>

        <CardContent className="p-0">
          <div className="flex flex-col md:flex-row md:items-center gap-4 p-6">
            <div className="flex-1 grid gap-2">
              <p className="font-semibold">Delete all feedback</p>
              <p className="text-sm text-muted-foreground">
                Permanently removes all feedbacks entries.
              </p>
            </div>
            <div>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button size="sm" variant="destructive">
                    Clear feebacks
                  </Button>
                </AlertDialogTrigger>

                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Delete All Feedback</AlertDialogTitle>
                    <AlertDialogDescription>
                      This will permanently delete all feedback for this
                      project. Cannot be undone.
                    </AlertDialogDescription>
                  </AlertDialogHeader>

                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction
                      variant="destructive"
                      onClick={handleDeleteAllFeedbacks}
                    >
                      Clear Feedbacks
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </div>

          <Separator />

          <div className="flex flex-col md:flex-row md:items-center gap-4 p-6">
            <div className="flex-1 grid gap-2">
              <p className="font-semibold">Delete project</p>
              <p className="text-sm text-muted-foreground">
                This Action will delete your project and all feedbacks data.
              </p>
            </div>
            <div>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button size="sm" variant="destructive">
                    Delete project
                  </Button>
                </AlertDialogTrigger>

                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Delete Project</AlertDialogTitle>
                    <AlertDialogDescription>
                      Permanently delete &ldquo;{project.name}&rdquo; and all
                      its feedback? This cannot be undone.
                    </AlertDialogDescription>
                  </AlertDialogHeader>

                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction
                      variant="destructive"
                      onClick={handleDeleteProject}
                    >
                      Delete Project
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
