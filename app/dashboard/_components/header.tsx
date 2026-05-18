"use client";

import { Logo } from "@/components/shared/logo";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { trueback } from "@/lib/trueback";
import { SettingsIcon } from "lucide-react";
import { useSession } from "next-auth/react";
import Link from "next/link";

export function Header() {
  const { data: session } = useSession();

  return (
    <header className="w-full h-18 flex justify-between items-center backdrop-blur-3xl px-[5%] md:px-8 border-b fixed top-0 left-0 z-10">
      <Logo variant="full" />

      <div className="flex items-center gap-3">
        <Button variant="outline" onClick={trueback.open}>
          Feedback
        </Button>

        <Link href="/dashboard/settings">
          <Button size="icon" variant="ghost" className="text-muted-foreground">
            <SettingsIcon className="size-5" />
          </Button>
        </Link>

        <Avatar>
          <AvatarImage src={session?.user?.image || ""} />
          <AvatarFallback>
            {session?.user?.name?.slice(0, 1).toUpperCase()}
          </AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
