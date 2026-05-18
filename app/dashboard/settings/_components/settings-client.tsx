"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import axios from "axios";
import { AlertTriangleIcon, ChevronLeftIcon } from "lucide-react";
import { User } from "next-auth";
import { signOut } from "next-auth/react";
import Link from "next/link";
import { toast } from "sonner";

export function SettingsClient({ user }: { user: User }) {
  const handleLogout = () => {
    signOut({ callbackUrl: "/" });
  };

  const handleDeleteAccount = async () => {
    const toastId = toast.loading("Deleting account...");

    try {
      await axios.delete(`/api/user`);
      toast.success("Account deleted", { id: toastId });
      handleLogout();
    } catch {
      toast.error("Failed to delete account", { id: toastId });
    }
  };

  return (
    <div className="flex flex-col gap-10">
      <div>
        <Link href="/dashboard">
          <Button variant="link" className="p-0 text-muted-foreground">
            <ChevronLeftIcon /> Back to dashboard
          </Button>
        </Link>
      </div>

      <Card className="p-0 gap-0">
        <CardContent className="flex flex-row items-center gap-6 p-6">
          <Avatar className="size-20">
            <AvatarImage src={user?.image || ""} />
            <AvatarFallback>
              {user?.name?.slice(0, 1).toUpperCase()}
            </AvatarFallback>
          </Avatar>

          <div className="grid gap-2">
            <p className="font-semibold">{user?.name}</p>
            <p className="text-sm text-muted-foreground">{user?.email}</p>
          </div>
        </CardContent>
      </Card>

      <Card className="p-0 gap-0">
        <CardHeader className="p-6 border-b">
          <CardTitle>Account Info</CardTitle>
        </CardHeader>

        <CardContent className="p-0">
          <div className="flex flex-col md:flex-row md:items-center gap-4 p-6">
            <div className="flex-1 grid gap-2">
              <p className="font-semibold">Name</p>
              <p className="text-sm text-muted-foreground">
                Managed by your OAuth provider
              </p>
            </div>
            <div>
              <span className="text-muted-foreground">{user?.name}</span>
            </div>
          </div>

          <Separator />

          <div className="flex flex-col md:flex-row md:items-center gap-4 p-6">
            <div className="flex-1 grid gap-2">
              <p className="font-semibold">Email</p>
              <p className="text-sm text-muted-foreground">
                Used for notification and login
              </p>
            </div>
            <div>
              <span className="text-muted-foreground">{user?.email}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="p-0 gap-0">
        <CardHeader className="p-6 border-b">
          <CardTitle>Session</CardTitle>
        </CardHeader>

        <CardContent className="p-0">
          <div className="flex flex-col md:flex-row md:items-center gap-4 p-6">
            <div className="flex-1 grid gap-2">
              <p className="font-semibold">Logout</p>
              <p className="text-sm text-muted-foreground">
                Sign out from your current session
              </p>
            </div>
            <div>
              <Button variant="outline" onClick={handleLogout}>
                Logout
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="p-0 gap-0">
        <CardHeader className="p-6 border-b">
          <CardTitle className="flex items-center gap-2 text-destructive">
            <AlertTriangleIcon className="size-5" />
            Danger Zone
          </CardTitle>
        </CardHeader>

        <CardContent className="p-0">
          <div className="flex flex-col md:flex-row md:items-center gap-4 p-6">
            <div className="flex-1 grid gap-2">
              <p className="font-semibold">Delete Account</p>
              <p className="text-sm text-muted-foreground">
                Permanently delete your account, all projects and all feedbacks
                data. This action cannot be undone.
              </p>
            </div>
            <div>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button size="sm" variant="destructive">
                    Delete Account
                  </Button>
                </AlertDialogTrigger>

                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Delete Account</AlertDialogTitle>
                    <AlertDialogDescription>
                      This will permanently delete your account, all projects
                      and all feedbacks data. This action cannot be undone.
                    </AlertDialogDescription>
                  </AlertDialogHeader>

                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction
                      variant="destructive"
                      onClick={handleDeleteAccount}
                    >
                      Delete Account
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
