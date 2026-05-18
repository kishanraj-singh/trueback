import { cn } from "@/lib/utils";
import { Card } from "../ui/card";
import { CopyButton } from "../shared/copy-button";

export function CodeCard({
  children,
  className,
}: {
  children?: string;
  className?: string;
}) {
  return (
    <Card
      className={cn(
        "w-full gap-0 p-4 rounded-lg bg-muted overflow-auto relative",
        className,
      )}
    >
      <div className="absolute right-2 top-2">
        <CopyButton text={children || ""} />
      </div>
      <pre className="whitespace-pre-wrap wrap-break-word">
        <code>{children}</code>
      </pre>
    </Card>
  );
}
