"use client";

import { Logo } from "@/components/shared/logo";
import { Button } from "@/components/ui/button";
import { ArrowLeftIcon } from "lucide-react";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useState } from "react";
import { FaGithub } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";

export function LoginClient() {
  const [isLoading, setIsLoading] = useState<string | null>(null);

  const handleLogin = (provider: string) => {
    setIsLoading(provider);
    signIn(provider, { callbackUrl: "/dashboard" });
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center relative px-[5%]">
      <div className="flex flex-col justify-center items-center gap-6">
        <Logo size="lg" variant="full" />
        <p className="text-sm text-muted-foreground">
          Sign in to your account to continue to Trueback
        </p>
        <div className="w-full flex flex-col gap-3">
          <Button
            size="lg"
            variant="outline"
            className="w-full md:w-100"
            onClick={() => handleLogin("github")}
            loading={isLoading === "github"}
          >
            <FaGithub /> Continue with github
          </Button>

          <Button
            size="lg"
            variant="outline"
            className="w-full md:w-100"
            onClick={() => handleLogin("google")}
            loading={isLoading === "google"}
          >
            <FcGoogle />
            Continue with Google
          </Button>
        </div>
        <p className="text-sm text-muted-foreground text-center">
          By continuing you agree to our{" "}
          <Link href="/legal" className="text-primary">
            Terms & Privacy Policy
          </Link>
        </p>
        <Link href="/" className="text-muted-foreground">
          <Button variant="ghost">
            <ArrowLeftIcon />
            Back to home
          </Button>
        </Link>
      </div>
    </div>
  );
}
