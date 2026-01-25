import type { NextApiRequest, NextApiResponse } from "next";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { fetchYouTubeTrending, TrendingVideo } from "@/lib/crawler/youtube";

const VALID_CATEGORIES = ["KPOP", "DRAMA", "VARIETY", "NEWS", "MEME", "SLANG", "FOOD", "CULTURE", "SPORTS", "OTHER"];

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

  try {
    const { category } = req.query;

    // Fetch from YouTube API
    let videos = await fetchYouTubeTrending(25);

    // Filter by category if specified
    if (category && VALID_CATEGORIES.includes(category as string)) {
      videos = videos.filter(v => v.category === category);
    }

    return res.status(200).json({
      videos,
      total: videos.length,
    });
  } catch (error) {
    console.error("GET /api/trending error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}
