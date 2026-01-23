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
  cardId: string
) {
  try {
    // Verify ownership through deck
    const card = await prisma.flashcard.findFirst({
      where: { id: cardId },
      include: {
        deck: {
          select: { userId: true },
        },
      },
    });

    if (!card || card.deck.userId !== userId) {
      return res.status(404).json({ error: "Card not found" });
    }

    const { front, back, hint } = req.body;

    const updated = await prisma.flashcard.update({
      where: { id: cardId },
      data: {
        ...(front && { front }),
        ...(back && { back }),
        ...(hint !== undefined && { hint }),
      },
    });

    return res.status(200).json({
      success: true,
      card: {
        id: updated.id,
        front: updated.front,
        back: updated.back,
        hint: updated.hint,
      },
    });
  } catch (error) {
    console.error("PUT /api/flashcards/cards/[id] error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}

async function handleDelete(
  req: NextApiRequest,
  res: NextApiResponse,
  userId: string,
  cardId: string
) {
  try {
    // Verify ownership through deck
    const card = await prisma.flashcard.findFirst({
      where: { id: cardId },
      include: {
        deck: {
          select: { userId: true },
        },
      },
    });

    if (!card || card.deck.userId !== userId) {
      return res.status(404).json({ error: "Card not found" });
    }

    await prisma.flashcard.delete({
      where: { id: cardId },
    });

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error("DELETE /api/flashcards/cards/[id] error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}
