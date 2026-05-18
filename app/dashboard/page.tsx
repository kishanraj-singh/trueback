import { prisma } from "@/lib/prisma";
import { DashboardClient } from "./_components/dashboard-client";
import { auth } from "@/lib/auth";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default async function Dashboard() {
  const session = await auth();

  const projects = await prisma.project.findMany({
    where: { userId: session?.user?.id },
    include: {
      _count: { select: { feedbacks: { where: { isRead: false } } } },
    },
  });

  return <DashboardClient projects={projects} />;
}
