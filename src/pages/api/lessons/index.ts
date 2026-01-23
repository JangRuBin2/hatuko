import type { NextApiRequest, NextApiResponse } from "next";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";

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
    const level = req.query.level as string;
    const category = req.query.category as string;

    const whereClause: Record<string, unknown> = {
      isPublished: true,
    };

    if (level && ["BEGINNER", "ELEMENTARY", "INTERMEDIATE", "ADVANCED"].includes(level)) {
      whereClause.level = level;
    }

    if (category && ["HANGUL", "GRAMMAR", "VOCABULARY", "CONVERSATION", "CULTURE", "TOPIK"].includes(category)) {
      whereClause.category = category;
    }

    const [lessons, userProgress] = await Promise.all([
      prisma.lesson.findMany({
        where: whereClause,
        orderBy: [
          { level: "asc" },
          { order: "asc" },
        ],
        select: {
          id: true,
          title: true,
          titleKo: true,
          description: true,
          level: true,
          category: true,
          order: true,
          estimatedMinutes: true,
          xpReward: true,
        },
      }),
      prisma.lessonProgress.findMany({
        where: { userId },
        select: {
          lessonId: true,
          status: true,
          score: true,
        },
      }),
    ]);

    // Create a map of user progress
    const progressMap = new Map(
      userProgress.map((p) => [p.lessonId, { status: p.status, score: p.score }])
    );

    // Define the lesson with progress type
    type LessonWithProgress = (typeof lessons)[number] & {
      progress: { status: string; score: number | null };
    };

    // Group lessons by level
    const lessonsByLevel = lessons.reduce<Record<string, LessonWithProgress[]>>(
      (acc, lesson) => {
        if (!acc[lesson.level]) {
          acc[lesson.level] = [];
        }
        acc[lesson.level].push({
          ...lesson,
          progress: progressMap.get(lesson.id) || { status: "NOT_STARTED", score: null },
        });
        return acc;
      },
      {}
    );

    return res.status(200).json({
      lessons: lessonsByLevel,
      userProgress: userProgress.map((p) => ({
        lessonId: p.lessonId,
        status: p.status,
      })),
    });
  } catch (error) {
    console.error("GET /api/lessons error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}
