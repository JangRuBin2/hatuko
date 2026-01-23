import type { NextApiRequest, NextApiResponse } from "next";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { findResponse } from "@/lib/tutorScripts";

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
    const { sessionId, scenario = "FREE_TALK", message } = req.body;

    let chatSession;

    // Get or create chat session
    if (sessionId) {
      chatSession = await prisma.chatSession.findFirst({
        where: {
          id: sessionId,
          userId,
        },
      });

      if (!chatSession) {
        return res.status(404).json({ error: "Session not found" });
      }
    } else {
      // Create new session
      chatSession = await prisma.chatSession.create({
        data: {
          userId,
          scenario: scenario as "FREE_TALK" | "RESTAURANT" | "SHOPPING" | "TRAVEL" | "HOSPITAL" | "WORK" | "SCHOOL" | "CUSTOM",
          title: `${scenario} Practice`,
        },
      });

      // Add system greeting as first message
      const greeting = findResponse(scenario, "start");
      await prisma.chatMessage.create({
        data: {
          sessionId: chatSession.id,
          role: "ASSISTANT",
          content: JSON.stringify(greeting),
        },
      });
    }

    // Save user message
    if (message) {
      await prisma.chatMessage.create({
        data: {
          sessionId: chatSession.id,
          role: "USER",
          content: message,
        },
      });
    }

    // Generate response (simulated for now)
    const response = findResponse(scenario, message || "start");

    // Save assistant response
    await prisma.chatMessage.create({
      data: {
        sessionId: chatSession.id,
        role: "ASSISTANT",
        content: JSON.stringify(response),
      },
    });

    // Update session
    await prisma.chatSession.update({
      where: { id: chatSession.id },
      data: { updatedAt: new Date() },
    });

    return res.status(200).json({
      sessionId: chatSession.id,
      reply: response,
    });
  } catch (error) {
    console.error("POST /api/tutor/chat error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}
