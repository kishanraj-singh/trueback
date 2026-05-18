import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { Metadata } from "next";
import { SettingsClient } from "./_components/settings-client";

export const metadata: Metadata = {
  title: "Settings",
};

export default async function Settings() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  return <SettingsClient user={session.user} />;
}
