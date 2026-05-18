import { Feedback } from "@prisma/client";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { parseDevice } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import axios from "axios";
import { mutate } from "swr";
import { ClockIcon, FileIcon, MonitorSmartphoneIcon } from "lucide-react";
import { FeedbackBadge } from "@/components/shared/feedback-badge";

interface Props {
  feedback: Feedback;
  children: React.ReactNode;
}

export function FeedbackViewDialog({ feedback, children }: Props) {
  const handleDeleteFeedback = async () => {
    const toastId = toast.loading("Deleting feedback...");
    try {
      await axios.delete(`/api/feedbacks/${feedback.id}`);

      mutate(`/api/projects/${feedback.projectId}`);
      toast.success("Feedback deleted", { id: toastId });
    } catch {
      toast.error("Failed to delete feedback", { id: toastId });
    }
  };

  return (
    <Dialog>
      <DialogTrigger className="cursor-pointer" asChild>
        {children}
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle className="sr-only">Feedback</DialogTitle>
          <FeedbackBadge type={feedback.type} />
        </DialogHeader>

        <div className="flex flex-col gap-4">
          <p>&ldquo;{feedback.message}&rdquo;</p>

          <div className="grid gap-4 my-6">
            <div className="grid grid-cols-2">
              <p className="flex items-center gap-1 text-sm text-muted-foreground">
                <FileIcon className="size-4" />
                Page
              </p>
              <p className="text-muted-foreground truncate">
                {feedback.pageUrl ? new URL(feedback.pageUrl).pathname : "-"}
              </p>
            </div>

            <div className="grid grid-cols-2">
              <p className="flex items-center gap-1 text-sm text-muted-foreground">
                <MonitorSmartphoneIcon className="size-4" />
                Device
              </p>
              <p className="text-muted-foreground">
                {parseDevice(feedback.userAgent)}
              </p>
            </div>

            <div className="grid grid-cols-2">
              <p className="flex items-center gap-1 text-sm text-muted-foreground">
                <ClockIcon className="size-4" />
                Time
              </p>
              <p className="text-muted-foreground">
                {feedback.createdAt.toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        <DialogFooter>
          <DialogClose asChild>
            <Button variant="destructive" onClick={handleDeleteFeedback}>
              Delete
            </Button>
          </DialogClose>

          <DialogClose asChild>
            <Button variant="outline">Close</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
