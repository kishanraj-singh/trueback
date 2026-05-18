"use client";

import { CheckIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Project } from "@prisma/client";
import { CodeCard } from "@/components/shared/code-card";
import { Separator } from "@/components/ui/separator";

export function SetupTab({ project }: { project: Project }) {
  return (
    <div>
      <Card className="p-0 gap-0">
        <CardHeader className="p-6 border-b">
          <CardTitle>Integration Guide</CardTitle>
        </CardHeader>

        <CardContent className="p-0">
          <div className="flex flex-col md:flex-row gap-4 p-6">
            <div className="size-8 flex justify-center items-center rounded-full border">
              <CheckIcon className="size-4" />
            </div>
            <div className="flex-1 grid gap-2">
              <p className="font-semibold">Create project</p>
              <p className="text-sm text-muted-foreground">
                Project created API key is ready.
              </p>
            </div>
          </div>

          <Separator />

          <div className="flex flex-col md:flex-row gap-4 p-6">
            <div className="size-8 flex justify-center items-center rounded-full border">
              <span>2</span>
            </div>
            <div className="flex-1 grid gap-2">
              <p className="font-semibold">Install SDK</p>
              <p className="text-sm text-muted-foreground">
                Run your project directly.
              </p>
              <CodeCard className="my-3">npm install trueback-sdk</CodeCard>
            </div>
          </div>

          <Separator />

          <div className="flex flex-col md:flex-row gap-4 p-6">
            <div className="size-8 flex justify-center items-center rounded-full border">
              <span>3</span>
            </div>
            <div className="flex-1 grid gap-2">
              <p className="font-semibold">Initialize</p>
              <p className="text-sm text-muted-foreground">
                Add to your entry file.
              </p>
              <CodeCard className="my-3">{`import Truback from "trueback-sdk"; 
                
const { open } = new Trueback({
    apiKey: "${project.apiKey}",
})`}</CodeCard>
            </div>
          </div>

          <Separator />

          <div className="flex flex-col md:flex-row gap-4 p-6">
            <div className="size-8 flex justify-center items-center rounded-full border">
              <span>4</span>
            </div>
            <div className="flex-1 grid gap-2">
              <p className="font-semibold">Open Modal</p>
              <p className="text-sm text-muted-foreground">
                Use onClick to open feedback modal.
              </p>
              <CodeCard className="my-3">{`<button onClick={open}> Feedback </button>`}</CodeCard>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
