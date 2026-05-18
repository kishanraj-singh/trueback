import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  const project = await prisma.project.findUnique({
    where: { id, userId: session.user.id },
  });
  if (!project) {
    return NextResponse.json({ message: "Not Found" }, { status: 404 });
  }

  const feedbacks = await prisma.feedback.findMany({
    where: {
      projectId: id,
    },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(feedbacks, { status: 200 });
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  const project = await prisma.project.findUnique({
    where: { id, userId: session.user.id },
  });
  if (!project) {
    return NextResponse.json({ message: "Not Found" }, { status: 404 });
  }

  await prisma.feedback.deleteMany({
    where: { projectId: id },
  });

  return NextResponse.json(
    { message: "Feedbacks deleted successfully" },
    { status: 200 },
  );
}
