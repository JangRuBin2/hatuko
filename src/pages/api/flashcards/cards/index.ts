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
    const { deckId, front, back, hint, vocabularyId } = req.body;

    if (!deckId || !front || !back) {
      return res.status(400).json({ error: "Deck ID, front, and back are required" });
    }

    // Verify deck ownership
    const deck = await prisma.flashcardDeck.findFirst({
      where: {
        id: deckId,
        userId,
      },
    });

    if (!deck) {
      return res.status(404).json({ error: "Deck not found" });
    }

    const card = await prisma.flashcard.create({
      data: {
        deckId,
        front,
        back,
        hint,
        vocabularyId,
      },
    });

    return res.status(201).json({
      success: true,
      card: {
        id: card.id,
        front: card.front,
        back: card.back,
        hint: card.hint,
        createdAt: card.createdAt,
      },
    });
  } catch (error) {
    console.error("POST /api/flashcards/cards error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}
