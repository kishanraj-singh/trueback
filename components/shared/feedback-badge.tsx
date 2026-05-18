import {
  BugIcon,
  HeartIcon,
  LightbulbIcon,
  MessageCircleIcon,
} from "lucide-react";
import { Badge } from "../ui/badge";
import { cn } from "@/lib/utils";
import { FeedbackType } from "@prisma/client";

export function FeedbackBadge({ type }: { type: FeedbackType }) {
  const c = config[type] ?? config["GENERAL"];

  return (
    <Badge className={cn("rounded-sm", c.class)}>
      {c.icon}
      {c.label}
    </Badge>
  );
}

const config = {
  BUG: {
    label: "Bug",
    icon: <BugIcon />,
    class: "text-destructive bg-destructive/10",
  },
  PRAISE: {
    label: "Praise",
    icon: <HeartIcon />,
    class: "text-green-500 bg-green-500/10",
  },
  SUGGESTION: {
    label: "Suggestion",
    icon: <LightbulbIcon />,
    class: "text-yellow-500 bg-yellow-500/10",
  },
  GENERAL: {
    label: "General",
    icon: <MessageCircleIcon />,
    class: "text-blue-500 bg-blue-500/10",
  },
} as const;
