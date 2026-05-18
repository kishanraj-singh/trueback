"use client";

import { useState } from "react";
import { Button } from "../ui/button";
import { CheckIcon, CopyIcon } from "lucide-react";

export function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <Button size="icon-sm" variant="ghost" onClick={handleCopy}>
      {copied ? <CheckIcon /> : <CopyIcon />}
    </Button>
  );
}
