"use client";

import { Logo } from "@/components/shared/logo";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { ArrowRightIcon } from "lucide-react";
import { useSession } from "next-auth/react";
import Link from "next/link";

export function Header() {
  const { data: session } = useSession();

  return (
    <header className="w-full h-18 flex items-center px-[5%] backdrop-blur-2xl fixed top-0 left-0 z-10">
      <div className="max-w-7xl w-full flex justify-between items-center mx-auto">
        <Logo variant="full" />

        <div className="hidden md:flex items-center gap-4">
          <Link href="#how-its-works">
            <Button variant="ghost" className="text-muted-foreground">
              How its works
            </Button>
          </Link>
          <Link href="#features">
            <Button variant="ghost" className="text-muted-foreground">
              Features
            </Button>
          </Link>
          <Link href="#benefits">
            <Button variant="ghost" className="text-muted-foreground">
              Benifits
            </Button>
          </Link>
        </div>

        {session?.user ? (
          <div className="flex gap-4">
            <Link href="/dashboard">
              <Button size="sm">Dashboard</Button>
            </Link>

            <Avatar>
              <AvatarImage src={session?.user?.image || ""} />
              <AvatarFallback>
                {session?.user?.name?.slice(0, 1).toUpperCase()}
              </AvatarFallback>
            </Avatar>
          </div>
        ) : (
          <Link href="/login">
            <Button size="sm">
              Get Started <ArrowRightIcon />
            </Button>
          </Link>
        )}
      </div>
    </header>
  );
}
