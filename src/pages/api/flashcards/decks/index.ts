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
    const decks = await prisma.flashcardDeck.findMany({
      where: { userId },
      include: {
        _count: {
          select: { cards: true },
        },
        studySessions: {
          orderBy: { completedAt: "desc" },
          take: 1,
          select: {
            completedAt: true,
            correctCount: true,
            cardsStudied: true,
          },
        },
        cards: {
          select: {
            repetitions: true,
          },
        },
      },
      orderBy: { updatedAt: "desc" },
    });

    return res.status(200).json({
      decks: decks.map((deck) => {
        const masteredCards = deck.cards.filter((c) => c.repetitions >= 3).length;
        const progress = deck._count.cards > 0
          ? Math.round((masteredCards / deck._count.cards) * 100)
          : 0;

        return {
          id: deck.id,
          name: deck.name,
          description: deck.description,
          isPublic: deck.isPublic,
          cardCount: deck._count.cards,
          lastStudied: deck.studySessions[0]?.completedAt || null,
          progress,
          createdAt: deck.createdAt,
          updatedAt: deck.updatedAt,
        };
      }),
    });
  } catch (error) {
    console.error("GET /api/flashcards/decks error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}

async function handlePost(
  req: NextApiRequest,
  res: NextApiResponse,
  userId: string
) {
  try {
    const { name, description } = req.body;

    if (!name) {
      return res.status(400).json({ error: "Name is required" });
    }

    const deck = await prisma.flashcardDeck.create({
      data: {
        userId,
        name,
        description,
      },
    });

    return res.status(201).json({
      success: true,
      deck: {
        id: deck.id,
        name: deck.name,
        description: deck.description,
        isPublic: deck.isPublic,
        cardCount: 0,
        createdAt: deck.createdAt,
      },
    });
  } catch (error) {
    console.error("POST /api/flashcards/decks error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}
