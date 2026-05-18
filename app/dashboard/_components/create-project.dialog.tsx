"use client";

import axios from "axios";
import { PlusIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { Project } from "@prisma/client";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { mutate } from "swr";

export function CreateProjectDialog() {
  const router = useRouter();
  const [projectName, setProjectName] = useState("");

  const handleCreateProject = async () => {
    const toastId = toast.loading("Creating project...");

    try {
      const { data: project } = await axios.post<Project>("/api/projects", {
        name: projectName,
      });

      toast.success("Project created successfully", { id: toastId });
      mutate("/api/projects");
      router.push(`/dashboard/project/${project.id}`);
    } catch {
      toast.error("Failed to create project.", { id: toastId });
    } finally {
      setProjectName("");
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size="sm">
          <PlusIcon />
          New Project
        </Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>New Project</DialogTitle>
        </DialogHeader>

        <div className="grid w-full items-center gap-4 py-4">
          <Field>
            <FieldLabel>Project Name</FieldLabel>
            <Input
              placeholder="e.g., My Awesome Project"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
            />
          </Field>
        </div>

        <DialogFooter>
          <DialogClose asChild>
            <Button
              type="submit"
              className="w-full"
              onClick={handleCreateProject}
              disabled={!projectName.trim()}
            >
              Create Project
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
