import { prisma } from "@/lib/prisma";
import { ratelimit } from "@/lib/redis";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for") ?? "anonymous";

  const { success } = await ratelimit.limit(ip);
  if (!success) {
    return NextResponse.json({ message: "Too many requests" }, { status: 429 });
  }

  const { apiKey, pageUrl, userAgent, message, type } = await request.json();

  if (!apiKey || !message?.trim()) {
    return NextResponse.json(
      { message: "apiKey and message are required" },
      { status: 400 },
    );
  }

  const project = await prisma.project.findUnique({
    where: { apiKey },
  });
  if (!project) {
    return NextResponse.json({ message: "Invalid API key" }, { status: 401 });
  }

  await prisma.feedback.create({
    data: {
      projectId: project.id,
      message: message.trim(),
      type: type?.toUpperCase(),
      pageUrl: pageUrl ?? null,
      userAgent: userAgent ?? null,
    },
  });

  return NextResponse.json(
    { message: "Feedback saved successfully" },
    { status: 201 },
  );
}
