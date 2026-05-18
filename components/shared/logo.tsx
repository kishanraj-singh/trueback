import { cn } from "@/lib/utils";
import Link from "next/link";
import { Card } from "../ui/card";
import { MessageSquare } from "lucide-react";

interface Props {
  size?: "md" | "lg";
  variant?: "default" | "full";
}

export function Logo({ size = "md", variant = "default" }: Props) {
  return (
    <Link href="/" className="flex items-center gap-3">
      <Card
        className={cn("p-2 rounded-lg bg-input/30", size === "lg" && "p-3")}
      >
        <MessageSquare className={cn("size-4", size === "lg" && "size-5")} />
      </Card>
      {variant === "full" && (
        <span className={cn("font-bold", size === "lg" && "text-2xl")}>
          Trueback
        </span>
      )}
    </Link>
  );
}
