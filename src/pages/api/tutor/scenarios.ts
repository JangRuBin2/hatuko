import type { NextApiRequest, NextApiResponse } from "next";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

const scenarios = [
  {
    id: "FREE_TALK",
    name: "Free Talk",
    nameKo: "자유 대화",
    description: "Practice general conversation in Korean",
    difficulty: "EASY" as const,
  },
  {
    id: "RESTAURANT",
    name: "Restaurant",
    nameKo: "식당",
    description: "Order food and interact at a Korean restaurant",
    difficulty: "EASY" as const,
  },
  {
    id: "SHOPPING",
    name: "Shopping",
    nameKo: "쇼핑",
    description: "Shop at stores and markets in Korea",
    difficulty: "MEDIUM" as const,
  },
  {
    id: "TRAVEL",
    name: "Travel",
    nameKo: "여행",
    description: "Ask for directions and travel tips",
    difficulty: "MEDIUM" as const,
  },
  {
    id: "HOSPITAL",
    name: "Hospital",
    nameKo: "병원",
    description: "Describe symptoms and visit a doctor",
    difficulty: "HARD" as const,
  },
  {
    id: "WORK",
    name: "Work",
    nameKo: "직장",
    description: "Professional workplace conversations",
    difficulty: "HARD" as const,
  },
  {
    id: "SCHOOL",
    name: "School",
    nameKo: "학교",
    description: "School and study-related conversations",
    difficulty: "MEDIUM" as const,
  },
  {
    id: "CUSTOM",
    name: "Custom",
    nameKo: "사용자 정의",
    description: "Custom conversation topics",
    difficulty: "MEDIUM" as const,
  },
];

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const session = await getServerSession(req, res, authOptions);
  if (!session?.user?.id) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  return res.status(200).json({ scenarios });
}
