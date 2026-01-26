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
    return res.status(400).json({ error: "Invalid ticket ID" });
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
  ticketId: string
) {
  try {
    const ticket = await prisma.supportTicket.findFirst({
      where: {
        id: ticketId,
        userId,
      },
    });

    if (!ticket) {
      return res.status(404).json({ error: "Ticket not found" });
    }

    return res.status(200).json({ ticket });
  } catch (error) {
    console.error("GET /api/support/[id] error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}

async function handlePut(
  req: NextApiRequest,
  res: NextApiResponse,
  userId: string,
  ticketId: string
) {
  try {
    const ticket = await prisma.supportTicket.findFirst({
      where: {
        id: ticketId,
        userId,
      },
    });

    if (!ticket) {
      return res.status(404).json({ error: "Ticket not found" });
    }

    const { status } = req.body;

    // Users can only close their tickets
    if (status && status !== "CLOSED") {
      return res.status(400).json({ error: "You can only close your tickets" });
    }

    const updatedTicket = await prisma.supportTicket.update({
      where: { id: ticketId },
      data: { status: "CLOSED" },
    });

    return res.status(200).json({ ticket: updatedTicket });
  } catch (error) {
    console.error("PUT /api/support/[id] error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}

async function handleDelete(
  req: NextApiRequest,
  res: NextApiResponse,
  userId: string,
  ticketId: string
) {
  try {
    const ticket = await prisma.supportTicket.findFirst({
      where: {
        id: ticketId,
        userId,
      },
    });

    if (!ticket) {
      return res.status(404).json({ error: "Ticket not found" });
    }

    // Only allow deleting OPEN tickets
    if (ticket.status !== "OPEN") {
      return res.status(400).json({ error: "Can only delete open tickets" });
    }

    await prisma.supportTicket.delete({
      where: { id: ticketId },
    });

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error("DELETE /api/support/[id] error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}
