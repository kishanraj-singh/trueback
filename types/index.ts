import { Prisma } from "@prisma/client";

export type ProjectWithFeedbacks = Prisma.ProjectGetPayload<{
  include: { feedbacks: true };
}>;

export type ProjectWithUnreadCount = Prisma.ProjectGetPayload<{
  include: { _count: { select: { feedbacks: { where: { isRead: false } } } } };
}>;
