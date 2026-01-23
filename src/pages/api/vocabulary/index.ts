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
    case "POST":
      return handlePost(req, res, session.user.id);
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
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;
    const status = req.query.status as string;
    const search = req.query.search as string;
    const skip = (page - 1) * limit;

    const whereClause: Record<string, unknown> = { userId };

    if (status && ["NEW", "LEARNING", "REVIEWING", "MASTERED"].includes(status)) {
      whereClause.status = status;
    }

    if (search) {
      whereClause.vocabulary = {
        OR: [
          { word: { contains: search, mode: "insensitive" } },
          { meaning: { contains: search, mode: "insensitive" } },
          { reading: { contains: search, mode: "insensitive" } },
        ],
      };
    }

    const [items, total] = await Promise.all([
      prisma.userVocabulary.findMany({
        where: whereClause,
        include: {
          vocabulary: true,
        },
        orderBy: [
          { isFavorite: "desc" },
          { createdAt: "desc" },
        ],
        skip,
        take: limit,
      }),
      prisma.userVocabulary.count({ where: whereClause }),
    ]);

    return res.status(200).json({
      items: items.map((item) => ({
        id: item.id,
        vocabularyId: item.vocabularyId,
        word: item.vocabulary.word,
        reading: item.vocabulary.reading,
        meaning: item.vocabulary.meaning,
        meaningKo: item.vocabulary.meaningKo,
        partOfSpeech: item.vocabulary.partOfSpeech,
        exampleSentence: item.vocabulary.exampleSentence,
        exampleTranslation: item.vocabulary.exampleTranslation,
        level: item.vocabulary.level,
        status: item.status,
        mastery: item.mastery,
        isFavorite: item.isFavorite,
        note: item.note,
        nextReviewAt: item.nextReviewAt,
        createdAt: item.createdAt,
      })),
      total,
      page,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    console.error("GET /api/vocabulary error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}

async function handlePost(
  req: NextApiRequest,
  res: NextApiResponse,
  userId: string
) {
  try {
    const {
      word,
      reading,
      meaning,
      meaningKo,
      partOfSpeech,
      exampleSentence,
      exampleTranslation,
      level = "BEGINNER",
    } = req.body;

    if (!word || !meaning) {
      return res.status(400).json({ error: "Word and meaning are required" });
    }

    // Create vocabulary entry
    const vocabulary = await prisma.vocabulary.create({
      data: {
        word,
        reading,
        meaning,
        meaningKo,
        partOfSpeech,
        exampleSentence,
        exampleTranslation,
        level,
      },
    });

    // Create user vocabulary relationship
    const userVocabulary = await prisma.userVocabulary.create({
      data: {
        userId,
        vocabularyId: vocabulary.id,
        status: "NEW",
        mastery: 0,
      },
      include: {
        vocabulary: true,
      },
    });

    // Update user profile stats
    await prisma.userProfile.update({
      where: { userId },
      data: {
        totalWordsLearned: { increment: 1 },
        lastStudyDate: new Date(),
      },
    });

    return res.status(201).json({
      success: true,
      vocabulary: {
        id: userVocabulary.id,
        vocabularyId: userVocabulary.vocabularyId,
        word: vocabulary.word,
        reading: vocabulary.reading,
        meaning: vocabulary.meaning,
        status: userVocabulary.status,
        mastery: userVocabulary.mastery,
        createdAt: userVocabulary.createdAt,
      },
    });
  } catch (error) {
    console.error("POST /api/vocabulary error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}
