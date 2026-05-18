import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function PATCH(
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

  await prisma.feedback.updateMany({
    where: { projectId: id, isRead: false },
    data: { isRead: true },
  });

  return NextResponse.json(
    { message: "Read all successfully" },
    { status: 200 },
  );
}
