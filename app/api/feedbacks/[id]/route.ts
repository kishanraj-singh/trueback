import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  const feedback = await prisma.feedback.findFirst({
    where: { id, project: { userId: session.user.id } },
  });
  if (!feedback) {
    return NextResponse.json({ message: "Not Found" }, { status: 404 });
  }

  await prisma.feedback.delete({
    where: { id },
  });

  return NextResponse.json(
    { message: "Feedback deleted successfully" },
    { status: 200 },
  );
}
