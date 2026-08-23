import { Video } from "../models/Video.js";
import { Short } from "../models/Short.js";

// ─── SEARCH VIDEOS AND SHORTS ──────────────────────────────

export const searchContent = async (req, res) => {
  try {
    const { q } = req.query;

    if (!q || !q.trim()) {
      return res.status(400).json({
        message: "Search query is required.",
      });
    }

    const searchQuery = q.trim();

    const searchRegex = new RegExp(searchQuery, "i");

    const [videos, shorts] = await Promise.all([
      Video.find({
        $or: [{ title: searchRegex }, { description: searchRegex }],
      })
        .populate("owner", "name imageUrl profilePic")
        .sort({ createdAt: -1 }),

      Short.find({
        $or: [{ title: searchRegex }, { description: searchRegex }],
      })
        .populate("owner", "name imageUrl profilePic")
        .sort({ createdAt: -1 }),
    ]);

    res.status(200).json({
      query: searchQuery,
      videos,
      shorts,
      total: videos.length + shorts.length,
    });
  } catch (err) {
    console.error("Search content error:", err);

    res.status(500).json({
      message: err.message || "Failed to search content.",
    });
  }
};
