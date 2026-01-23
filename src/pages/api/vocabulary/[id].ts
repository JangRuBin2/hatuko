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

  switch (req.method) {
    case "PUT":
      return handlePut(req, res, session.user.id, id);
    case "DELETE":
      return handleDelete(req, res, session.user.id, id);
    default:
      return res.status(405).json({ error: "Method not allowed" });
  }
}

async function handlePut(
  req: NextApiRequest,
  res: NextApiResponse,
  userId: string,
  id: string
) {
  try {
    // Verify ownership
    const existing = await prisma.userVocabulary.findFirst({
      where: {
        id,
        userId,
      },
    });

    if (!existing) {
      return res.status(404).json({ error: "Vocabulary not found" });
    }

    const { note, isFavorite, status, mastery } = req.body;

    const updated = await prisma.userVocabulary.update({
      where: { id },
      data: {
        ...(note !== undefined && { note }),
        ...(isFavorite !== undefined && { isFavorite }),
        ...(status && { status }),
        ...(mastery !== undefined && { mastery }),
      },
      include: {
        vocabulary: true,
      },
    });

    return res.status(200).json({
      success: true,
      vocabulary: {
        id: updated.id,
        vocabularyId: updated.vocabularyId,
        word: updated.vocabulary.word,
        reading: updated.vocabulary.reading,
        meaning: updated.vocabulary.meaning,
        status: updated.status,
        mastery: updated.mastery,
        isFavorite: updated.isFavorite,
        note: updated.note,
      },
    });
  } catch (error) {
    console.error("PUT /api/vocabulary/[id] error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}

async function handleDelete(
  req: NextApiRequest,
  res: NextApiResponse,
  userId: string,
  id: string
) {
  try {
    // Verify ownership
    const existing = await prisma.userVocabulary.findFirst({
      where: {
        id,
        userId,
      },
    });

    if (!existing) {
      return res.status(404).json({ error: "Vocabulary not found" });
    }

    await prisma.userVocabulary.delete({
      where: { id },
    });

    // Update user profile stats
    await prisma.userProfile.update({
      where: { userId },
      data: {
        totalWordsLearned: { decrement: 1 },
      },
    });

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error("DELETE /api/vocabulary/[id] error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}
