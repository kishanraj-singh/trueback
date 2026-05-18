import { prisma } from "@/lib/prisma";
import { ProjectClient } from "../_components/project-client";
import { notFound } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const project = await prisma.project.findUnique({
    where: { id },
    select: { name: true },
  });

  return {
    title: project?.name ?? "Project",
  };
}

export default async function Project({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const project = await prisma.project.findUnique({
    where: { id },
    include: { feedbacks: { orderBy: { createdAt: "desc" } } },
  });
  if (!project) return notFound();

  return <ProjectClient project={project} />;
}
