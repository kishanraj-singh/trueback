"use client";

import { DownloadIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Feedback, FeedbackType } from "@prisma/client";
import { cn, timeAgo } from "@/lib/utils";
import { ProjectWithFeedbacks } from "@/types";
import { FeedbackViewDialog } from "./feedback-view-dialog";
import { useMemo, useState } from "react";
import { FeedbackBadge } from "@/components/shared/feedback-badge";

const feedbackFilters = [
  "All",
  "Bug",
  "Praise",
  "Suggestion",
  "General",
] as const;

type FeedbackFilter = (typeof feedbackFilters)[number];

export function FeedbacksTab({ project }: { project: ProjectWithFeedbacks }) {
  const feedbacks = project.feedbacks;
  const [selectedFilter, setSelectedFilter] = useState<FeedbackFilter>("All");

  const filteredFeedbacks = useMemo(() => {
    if (selectedFilter === "All") {
      return feedbacks;
    }

    const selectedType = selectedFilter.toUpperCase() as FeedbackType;
    return feedbacks.filter((feedback) => feedback.type === selectedType);
  }, [feedbacks, selectedFilter]);

  const handleExport = () => {
    const rows = feedbacks.map(
      (f) =>
        `"${f.message}", "${f.type}", "${f.pageUrl || "-"}", ${new Date(f.createdAt).toLocaleString()}`,
    );

    const csv = `Message,Type,Page,Time\n${rows.join("\n")}`;

    const a = document.createElement("a");
    a.href = "data:text/csv," + encodeURIComponent(csv);
    a.download = `tb-feedback-${Date.now()}.csv`;
    a.click();
  };

  return (
    <div className="w-full">
      <Card className="w-full p-0 gap-0">
        <CardHeader className="p-6 border-b">
          <div className="flex items-center gap-2">
            {feedbackFilters.map((filterItem) => (
              <Button
                key={filterItem}
                size="sm"
                variant={filterItem === selectedFilter ? "secondary" : "ghost"}
                className={cn(
                  "min-w-15",
                  filterItem !== selectedFilter ? "text-muted-foreground" : "",
                )}
                onClick={() => setSelectedFilter(filterItem)}
              >
                {filterItem}
              </Button>
            ))}
          </div>

          <CardAction>
            <Button
              variant="outline"
              className="text-muted-foreground"
              onClick={handleExport}
            >
              <DownloadIcon /> Export
            </Button>
          </CardAction>
        </CardHeader>

        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Message</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Page</TableHead>
                  <TableHead>Time</TableHead>
                </TableRow>
              </TableHeader>

              {filteredFeedbacks?.length > 0 ? (
                <TableBody>
                  {filteredFeedbacks.map((feedback: Feedback) => (
                    <FeedbackViewDialog key={feedback.id} feedback={feedback}>
                      <TableRow>
                        <TableCell>
                          <span
                            className={cn(
                              "w-100 block truncate",
                              feedback.isRead
                                ? "text-muted-foreground"
                                : "text-foreground font-semibold",
                            )}
                          >
                            {feedback.message}
                          </span>
                        </TableCell>
                        <TableCell>
                          <FeedbackBadge type={feedback.type} />
                        </TableCell>
                        <TableCell>
                          <span className="max-w-50 block truncate text-muted-foreground">
                            {feedback.pageUrl
                              ? new URL(feedback.pageUrl).pathname
                              : "-"}
                          </span>
                        </TableCell>
                        <TableCell>
                          <span className="text-muted-foreground">
                            {timeAgo(feedback.createdAt)}
                          </span>
                        </TableCell>
                      </TableRow>
                    </FeedbackViewDialog>
                  ))}
                </TableBody>
              ) : (
                <TableBody>
                  <TableRow className="h-50">
                    <TableCell
                      colSpan={4}
                      className="text-center text-muted-foreground"
                    >
                      No feedback yet.
                    </TableCell>
                  </TableRow>
                </TableBody>
              )}
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
