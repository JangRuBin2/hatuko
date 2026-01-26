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

  const { id } = req.query;
  if (!id || typeof id !== "string") {
    return res.status(400).json({ error: "Invalid ID" });
  }

  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  return handleGet(req, res, session.user.id, id);
}

async function handleGet(
  req: NextApiRequest,
  res: NextApiResponse,
  userId: string,
  lessonId: string
) {
  try {
    const [lesson, progress] = await Promise.all([
      prisma.lesson.findUnique({
        where: {
          id: lessonId,
          isPublished: true,
        },
        include: {
          quizzes: {
            orderBy: { order: "asc" },
            select: {
              id: true,
              question: true,
              questionType: true,
              options: true,
              answer: true,
              points: true,
              order: true,
            },
          },
          vocabulary: {
            select: {
              id: true,
              word: true,
              reading: true,
              meaning: true,
              partOfSpeech: true,
              exampleSentence: true,
              exampleTranslation: true,
            },
          },
        },
      }),
      prisma.lessonProgress.findUnique({
        where: {
          userId_lessonId: {
            userId,
            lessonId,
          },
        },
      }),
    ]);

    if (!lesson) {
      return res.status(404).json({ error: "Lesson not found" });
    }

    // If no progress exists, create one with IN_PROGRESS status
    if (!progress) {
      await prisma.lessonProgress.create({
        data: {
          userId,
          lessonId,
          status: "IN_PROGRESS",
        },
      });
    } else if (progress.status === "NOT_STARTED") {
      await prisma.lessonProgress.update({
        where: { id: progress.id },
        data: { status: "IN_PROGRESS" },
      });
    }

    return res.status(200).json({
      lesson: {
        id: lesson.id,
        title: lesson.title,
        titleKo: lesson.titleKo,
        description: lesson.description,
        level: lesson.level,
        category: lesson.category,
        content: lesson.content,
        estimatedMinutes: lesson.estimatedMinutes,
        xpReward: lesson.xpReward,
        quizzes: lesson.quizzes,
        vocabulary: lesson.vocabulary,
      },
      progress: progress
        ? {
            status: progress.status,
            score: progress.score,
            completedAt: progress.completedAt,
          }
        : {
            status: "IN_PROGRESS",
            score: null,
            completedAt: null,
          },
    });
  } catch (error) {
    console.error("GET /api/lessons/[id] error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}
