import Playlist from "../models/Playlist.js";
import { Video } from "../models/Video.js";
import { Short } from "../models/Short.js";

// ─── CREATE PLAYLIST ────────────────────────────────────────

export const createPlaylist = async (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        message: "Playlist name is required.",
      });
    }

    const playlist = await Playlist.create({
      name: name.trim(),
      description: description?.trim() || "",
      owner: req.user._id,
    });

    const populatedPlaylist = await playlist.populate(
      "owner",
      "name imageUrl profilePic",
    );

    res.status(201).json({
      message: "Playlist created successfully.",
      playlist: populatedPlaylist,
    });
  } catch (err) {
    console.error("Create playlist error:", err);

    res.status(500).json({
      message: err.message || "Failed to create playlist.",
    });
  }
};

// ─── GET MY PLAYLISTS ───────────────────────────────────────

export const getMyPlaylists = async (req, res) => {
  try {
    const playlists = await Playlist.find({
      owner: req.user._id,
    })
      .populate("owner", "name imageUrl profilePic")
      .sort({ createdAt: -1 });

    res.status(200).json(playlists);
  } catch (err) {
    console.error("Get playlists error:", err);

    res.status(500).json({
      message: err.message || "Failed to fetch playlists.",
    });
  }
};

// ─── GET SINGLE PLAYLIST ────────────────────────────────────

export const getPlaylist = async (req, res) => {
  try {
    const playlist = await Playlist.findById(req.params.id)
      .populate("owner", "name imageUrl profilePic")
      .populate({
        path: "videos",
        populate: {
          path: "owner",
          select: "name imageUrl profilePic",
        },
      })
      .populate({
        path: "shorts",
        populate: {
          path: "owner",
          select: "name imageUrl profilePic",
        },
      });

    if (!playlist) {
      return res.status(404).json({
        message: "Playlist not found.",
      });
    }

    res.status(200).json(playlist);
  } catch (err) {
    console.error("Get playlist error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid playlist ID.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to fetch playlist.",
    });
  }
};

// ─── UPDATE PLAYLIST ────────────────────────────────────────

export const updatePlaylist = async (req, res) => {
  try {
    const { name, description } = req.body;

    const playlist = await Playlist.findById(req.params.id);

    if (!playlist) {
      return res.status(404).json({
        message: "Playlist not found.",
      });
    }

    if (playlist.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to update this playlist.",
      });
    }

    if (name !== undefined) {
      if (!name.trim()) {
        return res.status(400).json({
          message: "Playlist name cannot be empty.",
        });
      }

      playlist.name = name.trim();
    }

    if (description !== undefined) {
      playlist.description = description.trim();
    }

    await playlist.save();

    const populatedPlaylist = await playlist.populate(
      "owner",
      "name imageUrl profilePic",
    );

    res.status(200).json({
      message: "Playlist updated successfully.",
      playlist: populatedPlaylist,
    });
  } catch (err) {
    console.error("Update playlist error:", err);

    res.status(500).json({
      message: err.message || "Failed to update playlist.",
    });
  }
};

// ─── DELETE PLAYLIST ─────────────────────────────────────────

export const deletePlaylist = async (req, res) => {
  try {
    const playlist = await Playlist.findById(req.params.id);

    if (!playlist) {
      return res.status(404).json({
        message: "Playlist not found.",
      });
    }

    if (playlist.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to delete this playlist.",
      });
    }

    await Playlist.findByIdAndDelete(playlist._id);

    res.status(200).json({
      message: "Playlist deleted successfully.",
    });
  } catch (err) {
    console.error("Delete playlist error:", err);

    res.status(500).json({
      message: err.message || "Failed to delete playlist.",
    });
  }
};

// ─── ADD VIDEO TO PLAYLIST ──────────────────────────────────

export const addVideoToPlaylist = async (req, res) => {
  try {
    const { id, videoId } = req.params;

    const playlist = await Playlist.findById(id);

    if (!playlist) {
      return res.status(404).json({
        message: "Playlist not found.",
      });
    }

    if (playlist.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to modify this playlist.",
      });
    }

    const video = await Video.findById(videoId);

    if (!video) {
      return res.status(404).json({
        message: "Video not found.",
      });
    }

    if (playlist.videos.some((id) => id.toString() === videoId)) {
      return res.status(400).json({
        message: "Video is already in this playlist.",
      });
    }

    playlist.videos.push(videoId);

    await playlist.save();

    res.status(200).json({
      message: "Video added to playlist.",
      playlist,
    });
  } catch (err) {
    console.error("Add video to playlist error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid playlist or video ID.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to add video to playlist.",
    });
  }
};

// ─── REMOVE VIDEO FROM PLAYLIST ─────────────────────────────

export const removeVideoFromPlaylist = async (req, res) => {
  try {
    const { id, videoId } = req.params;

    const playlist = await Playlist.findById(id);

    if (!playlist) {
      return res.status(404).json({
        message: "Playlist not found.",
      });
    }

    if (playlist.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to modify this playlist.",
      });
    }

    const videoExists = playlist.videos.some(
      (video) => video.toString() === videoId,
    );

    if (!videoExists) {
      return res.status(404).json({
        message: "Video is not in this playlist.",
      });
    }

    playlist.videos = playlist.videos.filter(
      (video) => video.toString() !== videoId,
    );

    await playlist.save();

    res.status(200).json({
      message: "Video removed from playlist.",
      playlist,
    });
  } catch (err) {
    console.error("Remove video from playlist error:", err);

    res.status(500).json({
      message: err.message || "Failed to remove video from playlist.",
    });
  }
};

// ─── ADD SHORT TO PLAYLIST ─────────────────────────────────

export const addShortToPlaylist = async (req, res) => {
  try {
    const { id, shortId } = req.params;

    const playlist = await Playlist.findById(id);

    if (!playlist) {
      return res.status(404).json({
        message: "Playlist not found.",
      });
    }

    if (playlist.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to modify this playlist.",
      });
    }

    const short = await Short.findById(shortId);

    if (!short) {
      return res.status(404).json({
        message: "Short not found.",
      });
    }

    if (playlist.shorts.some((id) => id.toString() === shortId)) {
      return res.status(400).json({
        message: "Short is already in this playlist.",
      });
    }

    playlist.shorts.push(shortId);

    await playlist.save();

    res.status(200).json({
      message: "Short added to playlist.",
      playlist,
    });
  } catch (err) {
    console.error("Add short to playlist error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid playlist or short ID.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to add short to playlist.",
    });
  }
};

// ─── REMOVE SHORT FROM PLAYLIST ─────────────────────────────

export const removeShortFromPlaylist = async (req, res) => {
  try {
    const { id, shortId } = req.params;

    const playlist = await Playlist.findById(id);

    if (!playlist) {
      return res.status(404).json({
        message: "Playlist not found.",
      });
    }

    if (playlist.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to modify this playlist.",
      });
    }

    const shortExists = playlist.shorts.some(
      (short) => short.toString() === shortId,
    );

    if (!shortExists) {
      return res.status(404).json({
        message: "Short is not in this playlist.",
      });
    }

    playlist.shorts = playlist.shorts.filter(
      (short) => short.toString() !== shortId,
    );

    await playlist.save();

    res.status(200).json({
      message: "Short removed from playlist.",
      playlist,
    });
  } catch (err) {
    console.error("Remove short from playlist error:", err);

    res.status(500).json({
      message: err.message || "Failed to remove short from playlist.",
    });
  }
};
