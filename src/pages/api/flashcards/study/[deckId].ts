import type { NextApiRequest, NextApiResponse } from "next";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { addDays } from "date-fns";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const session = await getServerSession(req, res, authOptions);
  if (!session?.user?.id) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  const { deckId } = req.query;
  if (!deckId || typeof deckId !== "string") {
    return res.status(400).json({ error: "Invalid deck ID" });
  }

  switch (req.method) {
    case "GET":
      return handleGet(req, res, session.user.id, deckId);
    case "POST":
      return handlePost(req, res, session.user.id, deckId);
    default:
      return res.status(405).json({ error: "Method not allowed" });
  }
}

// GET: Fetch cards for study session
async function handleGet(
  req: NextApiRequest,
  res: NextApiResponse,
  userId: string,
  deckId: string
) {
  try {
    // Verify deck access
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
            interval: true,
            easeFactor: true,
            repetitions: true,
          },
        },
      },
    });

    if (!deck) {
      return res.status(404).json({ error: "Deck not found" });
    }

    // Filter cards due for review (nextReview <= now or never reviewed)
    const now = new Date();
    const cardsForStudy = deck.cards.filter((card) => {
      // All cards are included for study - frontend can filter if needed
      return true;
    });

    return res.status(200).json({
      deckName: deck.name,
      cards: cardsForStudy.map((card) => ({
        id: card.id,
        front: card.front,
        back: card.back,
        hint: card.hint,
        currentInterval: card.interval,
        currentEaseFactor: card.easeFactor,
        repetitions: card.repetitions,
      })),
      total: cardsForStudy.length,
    });
  } catch (error) {
    console.error("GET /api/flashcards/study/[deckId] error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}

// SM-2 Algorithm implementation
function calculateNextReview(
  quality: number, // 0=Again, 1=Hard, 2=Good, 3=Easy
  easeFactor: number,
  interval: number,
  repetitions: number
) {
  let newEF = easeFactor;
  let newInterval = interval;
  let newReps = repetitions;

  if (quality < 2) {
    // Again or Hard: reset
    newInterval = 1;
    newReps = 0;
  } else {
    // Good or Easy
    if (repetitions === 0) {
      newInterval = 1;
    } else if (repetitions === 1) {
      newInterval = 6;
    } else {
      newInterval = Math.round(interval * easeFactor);
    }
    newReps += 1;
  }

  // Adjust ease factor
  newEF = easeFactor + (0.1 - (3 - quality) * (0.08 + (3 - quality) * 0.02));
  if (newEF < 1.3) newEF = 1.3;

  return {
    easeFactor: newEF,
    interval: newInterval,
    repetitions: newReps,
    nextReview: addDays(new Date(), newInterval),
  };
}

async function handlePost(
  req: NextApiRequest,
  res: NextApiResponse,
  userId: string,
  deckId: string
) {
  try {
    const { results, duration } = req.body;

    if (!results || !Array.isArray(results)) {
      return res.status(400).json({ error: "Results are required" });
    }

    // Verify deck access
    const deck = await prisma.flashcardDeck.findFirst({
      where: {
        id: deckId,
        OR: [
          { userId },
          { isPublic: true },
        ],
      },
    });

    if (!deck) {
      return res.status(404).json({ error: "Deck not found" });
    }

    // Rating mapping: AGAIN=0, HARD=1, GOOD=2, EASY=3
    const ratingMap: Record<string, number> = {
      AGAIN: 0,
      HARD: 1,
      GOOD: 2,
      EASY: 3,
    };

    let correctCount = 0;
    const updatedCards = [];

    // Update each card based on rating
    for (const result of results) {
      const { cardId, rating } = result;
      const quality = ratingMap[rating] ?? 2;

      if (quality >= 2) correctCount++;

      const card = await prisma.flashcard.findUnique({
        where: { id: cardId },
      });

      if (card) {
        const newValues = calculateNextReview(
          quality,
          card.easeFactor,
          card.interval,
          card.repetitions
        );

        const updated = await prisma.flashcard.update({
          where: { id: cardId },
          data: {
            easeFactor: newValues.easeFactor,
            interval: newValues.interval,
            repetitions: newValues.repetitions,
            nextReview: newValues.nextReview,
          },
        });

        updatedCards.push({
          id: updated.id,
          nextReview: updated.nextReview,
          interval: updated.interval,
        });
      }
    }

    // Create study session record
    const session = await prisma.studySession.create({
      data: {
        userId,
        deckId,
        cardsStudied: results.length,
        correctCount,
        incorrectCount: results.length - correctCount,
        studyDuration: duration || 0,
      },
    });

    // Update user profile
    await prisma.userProfile.update({
      where: { userId },
      data: {
        totalStudyMinutes: { increment: Math.ceil((duration || 0) / 60) },
        lastStudyDate: new Date(),
      },
    });

    return res.status(200).json({
      success: true,
      session: {
        id: session.id,
        cardsStudied: session.cardsStudied,
        correctCount: session.correctCount,
        incorrectCount: session.incorrectCount,
        studyDuration: session.studyDuration,
        accuracy: Math.round((correctCount / results.length) * 100),
      },
      updatedCards,
    });
  } catch (error) {
    console.error("POST /api/flashcards/study/[deckId] error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}
