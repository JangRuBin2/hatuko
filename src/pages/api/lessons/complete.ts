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

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  return handlePost(req, res, session.user.id);
}

async function handlePost(
  req: NextApiRequest,
  res: NextApiResponse,
  userId: string
) {
  try {
    const { lessonId, score, answers } = req.body;

    if (!lessonId) {
      return res.status(400).json({ error: "Lesson ID is required" });
    }

    // Get the lesson to verify it exists and get XP reward
    const lesson = await prisma.lesson.findUnique({
      where: { id: lessonId },
      include: {
        quizzes: true,
      },
    });

    if (!lesson) {
      return res.status(404).json({ error: "Lesson not found" });
    }

    // Calculate score if answers provided
    let finalScore = score;
    if (answers && lesson.quizzes.length > 0) {
      const correctAnswers = answers.filter((answer: { quizId: string; answer: string }) => {
        const quiz = lesson.quizzes.find((q) => q.id === answer.quizId);
        return quiz && quiz.answer === answer.answer;
      });
      finalScore = Math.round((correctAnswers.length / lesson.quizzes.length) * 100);
    }

    // Update or create lesson progress
    const progress = await prisma.lessonProgress.upsert({
      where: {
        userId_lessonId: {
          userId,
          lessonId,
        },
      },
      update: {
        status: "COMPLETED",
        score: finalScore,
        completedAt: new Date(),
      },
      create: {
        userId,
        lessonId,
        status: "COMPLETED",
        score: finalScore,
        completedAt: new Date(),
      },
    });

    // Update user profile stats
    await prisma.userProfile.update({
      where: { userId },
      data: {
        totalStudyMinutes: { increment: lesson.estimatedMinutes },
        lastStudyDate: new Date(),
      },
    });

    // Add vocabulary from lesson to user's vocabulary
    const lessonVocabulary = await prisma.vocabulary.findMany({
      where: { lessonId },
    });

    for (const vocab of lessonVocabulary) {
      await prisma.userVocabulary.upsert({
        where: {
          userId_vocabularyId: {
            userId,
            vocabularyId: vocab.id,
          },
        },
        update: {},
        create: {
          userId,
          vocabularyId: vocab.id,
          status: "NEW",
        },
      });
    }

    return res.status(200).json({
      success: true,
      xpEarned: lesson.xpReward,
      progress: {
        status: progress.status,
        score: progress.score,
        completedAt: progress.completedAt,
      },
    });
  } catch (error) {
    console.error("POST /api/lessons/complete error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}
