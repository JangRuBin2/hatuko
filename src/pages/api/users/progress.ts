import type { NextApiRequest, NextApiResponse } from "next";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { startOfDay, subDays, format } from "date-fns";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const session = await getServerSession(req, res, authOptions);
  if (!session?.user?.id) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  return handleGet(req, res, session.user.id);
}

async function handleGet(
  req: NextApiRequest,
  res: NextApiResponse,
  userId: string
) {
  try {
    const today = startOfDay(new Date());

    // Get user profile for daily goal
    const profile = await prisma.userProfile.findUnique({
      where: { userId },
    });

    const dailyGoal = profile?.dailyGoal ?? 10;

    // Count words learned today
    const todayWordsLearned = await prisma.userVocabulary.count({
      where: {
        userId,
        createdAt: {
          gte: today,
        },
      },
    });

    // Get weekly progress (last 7 days)
    const weeklyProgress = [];
    for (let i = 6; i >= 0; i--) {
      const date = subDays(today, i);
      const nextDate = subDays(today, i - 1);

      const count = await prisma.userVocabulary.count({
        where: {
          userId,
          createdAt: {
            gte: date,
            lt: i === 0 ? undefined : nextDate,
          },
        },
      });

      weeklyProgress.push({
        date: format(date, "yyyy-MM-dd"),
        words: count,
      });
    }

    // Get recent activity
    const recentLessons = await prisma.lessonProgress.findMany({
      where: {
        userId,
        status: "COMPLETED",
      },
      include: {
        lesson: {
          select: {
            title: true,
          },
        },
      },
      orderBy: {
        completedAt: "desc",
      },
      take: 5,
    });

    const recentStudySessions = await prisma.studySession.findMany({
      where: { userId },
      include: {
        deck: {
          select: {
            name: true,
          },
        },
      },
      orderBy: {
        completedAt: "desc",
      },
      take: 5,
    });

    // Get current lesson in progress
    const currentLesson = await prisma.lessonProgress.findFirst({
      where: {
        userId,
        status: "IN_PROGRESS",
      },
      include: {
        lesson: true,
      },
      orderBy: {
        updatedAt: "desc",
      },
    });

    // Format recent activity
    const recentActivity = [
      ...recentLessons.map((lp) => ({
        type: "lesson_completed" as const,
        title: `Completed ${lp.lesson.title}`,
        timestamp: lp.completedAt,
      })),
      ...recentStudySessions.map((ss) => ({
        type: "flashcard_study" as const,
        title: `Studied ${ss.cardsStudied} cards from ${ss.deck.name}`,
        timestamp: ss.completedAt,
      })),
    ]
      .sort((a, b) => {
        const dateA = a.timestamp ? new Date(a.timestamp).getTime() : 0;
        const dateB = b.timestamp ? new Date(b.timestamp).getTime() : 0;
        return dateB - dateA;
      })
      .slice(0, 10);

    return res.status(200).json({
      todayWordsLearned,
      todayGoal: dailyGoal,
      weeklyProgress,
      recentActivity,
      currentLesson: currentLesson
        ? {
            id: currentLesson.lesson.id,
            title: currentLesson.lesson.title,
            titleKo: currentLesson.lesson.titleKo,
            progress: currentLesson.score ?? 0,
          }
        : null,
    });
  } catch (error) {
    console.error("GET /api/users/progress error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}
