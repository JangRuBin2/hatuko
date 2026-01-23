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
    case "GET":
      return handleGet(req, res, session.user.id, id);
    case "PUT":
      return handlePut(req, res, session.user.id, id);
    case "DELETE":
      return handleDelete(req, res, session.user.id, id);
    default:
      return res.status(405).json({ error: "Method not allowed" });
  }
}

async function handleGet(
  req: NextApiRequest,
  res: NextApiResponse,
  userId: string,
  deckId: string
) {
  try {
    const deck = await prisma.flashcardDeck.findFirst({
      where: {
        id: deckId,
        OR: [
          { userId },
          { isPublic: true },
        ],
      },
      include: {
        cards: {
          orderBy: { nextReview: "asc" },
          select: {
            id: true,
            front: true,
            back: true,
            hint: true,
            easeFactor: true,
            interval: true,
            repetitions: true,
            nextReview: true,
          },
        },
      },
    });

    if (!deck) {
      return res.status(404).json({ error: "Deck not found" });
    }

    return res.status(200).json({
      deck: {
        id: deck.id,
        name: deck.name,
        description: deck.description,
        isPublic: deck.isPublic,
        cards: deck.cards,
        createdAt: deck.createdAt,
      },
    });
  } catch (error) {
    console.error("GET /api/flashcards/decks/[id] error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}

async function handlePut(
  req: NextApiRequest,
  res: NextApiResponse,
  userId: string,
  deckId: string
) {
  try {
    // Verify ownership
    const existing = await prisma.flashcardDeck.findFirst({
      where: {
        id: deckId,
        userId,
      },
    });

    if (!existing) {
      return res.status(404).json({ error: "Deck not found" });
    }

    const { name, description, isPublic } = req.body;

    const updated = await prisma.flashcardDeck.update({
      where: { id: deckId },
      data: {
        ...(name && { name }),
        ...(description !== undefined && { description }),
        ...(isPublic !== undefined && { isPublic }),
      },
    });

    return res.status(200).json({
      success: true,
      deck: {
        id: updated.id,
        name: updated.name,
        description: updated.description,
        isPublic: updated.isPublic,
      },
    });
  } catch (error) {
    console.error("PUT /api/flashcards/decks/[id] error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}

async function handleDelete(
  req: NextApiRequest,
  res: NextApiResponse,
  userId: string,
  deckId: string
) {
  try {
    // Verify ownership
    const existing = await prisma.flashcardDeck.findFirst({
      where: {
        id: deckId,
        userId,
      },
    });

    if (!existing) {
      return res.status(404).json({ error: "Deck not found" });
    }

    await prisma.flashcardDeck.delete({
      where: { id: deckId },
    });

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error("DELETE /api/flashcards/decks/[id] error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}
