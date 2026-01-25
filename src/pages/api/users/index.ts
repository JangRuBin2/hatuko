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

  switch (req.method) {
    case "GET":
      return handleGet(req, res, session.user.id);
    case "PUT":
      return handlePut(req, res, session.user.id);
    default:
      return res.status(405).json({ error: "Method not allowed" });
  }
}

async function handleGet(
  req: NextApiRequest,
  res: NextApiResponse,
  userId: string
) {
  try {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        profile: true,
      },
    });

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    return res.status(200).json({
      id: user.id,
      name: user.name,
      email: user.email,
      image: user.image,
      createdAt: user.createdAt,
      profile: user.profile
        ? {
            level: user.profile.level,
            dailyGoal: user.profile.dailyGoal,
            timezone: user.profile.timezone,
            totalWordsLearned: user.profile.totalWordsLearned,
            totalStudyMinutes: user.profile.totalStudyMinutes,
            currentStreak: user.profile.currentStreak,
            longestStreak: user.profile.longestStreak,
            lastStudyDate: user.profile.lastStudyDate,
            avatarConfig: user.profile.avatarConfig,
          }
        : null,
    });
  } catch (error) {
    console.error("GET /api/users error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}

async function handlePut(
  req: NextApiRequest,
  res: NextApiResponse,
  userId: string
) {
  try {
    const { level, dailyGoal, timezone, avatarConfig } = req.body;

    const profile = await prisma.userProfile.upsert({
      where: { userId },
      update: {
        ...(level && { level }),
        ...(dailyGoal && { dailyGoal }),
        ...(timezone && { timezone }),
        ...(avatarConfig !== undefined && { avatarConfig }),
      },
      create: {
        userId,
        ...(level && { level }),
        ...(dailyGoal && { dailyGoal }),
        ...(timezone && { timezone }),
        ...(avatarConfig && { avatarConfig }),
      },
    });

    return res.status(200).json({ success: true, profile });
  } catch (error) {
    console.error("PUT /api/users error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}
