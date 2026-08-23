import { v2 as cloudinary } from "cloudinary";
import { Short } from "../models/Short.js";
import { Category } from "../models/Category.js";

const uploadToCloudinary = (buffer, resourceType, folder) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        resource_type: resourceType,
        folder,
      },
      (error, result) => {
        if (error) {
          reject(error);
        } else {
          resolve(result);
        }
      },
    );

    stream.end(buffer);
  });
};

const deleteFromCloudinary = async (publicId, resourceType) => {
  if (!publicId) return;

  await cloudinary.uploader.destroy(publicId, {
    resource_type: resourceType,
  });
};

// ─── CREATE SHORT ───────────────────────────────────────────

export const createShort = async (req, res) => {
  try {
    const { title, description, category } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        message: "Title and description are required.",
      });
    }

    if (!category) {
      return res.status(400).json({
        message: "Category is required.",
      });
    }

    const categoryExists = await Category.exists({
      _id: category,
    });

    if (!categoryExists) {
      return res.status(400).json({
        message: "Invalid category.",
      });
    }

    if (!req.files?.video?.[0]) {
      return res.status(400).json({
        message: "Video file is required.",
      });
    }

    if (!req.files?.thumbnail?.[0]) {
      return res.status(400).json({
        message: "Thumbnail file is required.",
      });
    }

    const videoFile = req.files.video[0];
    const thumbnailFile = req.files.thumbnail[0];

    const videoUpload = await uploadToCloudinary(
      videoFile.buffer,
      "video",
      "youtube/shorts",
    );

    let thumbnailUpload;

    try {
      thumbnailUpload = await uploadToCloudinary(
        thumbnailFile.buffer,
        "image",
        "youtube/short-thumbnails",
      );
    } catch (error) {
      await deleteFromCloudinary(videoUpload.public_id, "video");
      throw error;
    }

    const short = await Short.create({
      title: title.trim(),
      description: description.trim(),

      videoUrl: videoUpload.secure_url,
      videoPublicId: videoUpload.public_id,

      thumbnailUrl: thumbnailUpload.secure_url,
      thumbnailPublicId: thumbnailUpload.public_id,

      owner: req.user._id,
      category,

      views: 0,
    });

    res.status(201).json({
      message: "Short uploaded successfully.",
      short,
    });
  } catch (err) {
    console.error("Create short error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid category.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to upload short.",
    });
  }
};

// ─── GET ALL SHORTS ─────────────────────────────────────────

export const getShorts = async (req, res) => {
  try {
    const shorts = await Short.find()
      .populate("owner", "name imageUrl profilePic")
      .populate("category", "name slug description")
      .sort({ createdAt: -1 });

    res.status(200).json(shorts);
  } catch (err) {
    console.error("Get shorts error:", err);

    res.status(500).json({
      message: err.message || "Failed to fetch shorts.",
    });
  }
};

// ─── GET SINGLE SHORT ──────────────────────────────────────

export const getShort = async (req, res) => {
  try {
    const short = await Short.findById(req.params.id)
      .populate("owner", "name imageUrl profilePic")
      .populate("category", "name slug description");

    if (!short) {
      return res.status(404).json({
        message: "Short not found.",
      });
    }

    res.status(200).json(short);
  } catch (err) {
    console.error("Get short error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid short ID.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to fetch short.",
    });
  }
};

// ─── UPDATE SHORT ──────────────────────────────────────────

export const updateShort = async (req, res) => {
  try {
    const short = await Short.findById(req.params.id);

    if (!short) {
      return res.status(404).json({
        message: "Short not found.",
      });
    }

    if (short.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to update this short.",
      });
    }

    const { title, description, category } = req.body;

    if (title !== undefined) {
      if (!title.trim()) {
        return res.status(400).json({
          message: "Title cannot be empty.",
        });
      }

      short.title = title.trim();
    }

    if (description !== undefined) {
      if (!description.trim()) {
        return res.status(400).json({
          message: "Description cannot be empty.",
        });
      }

      short.description = description.trim();
    }

    if (category !== undefined) {
      const categoryExists = await Category.exists({
        _id: category,
      });

      if (!categoryExists) {
        return res.status(400).json({
          message: "Invalid category.",
        });
      }

      short.category = category;
    }

    const newVideoFile = req.files?.video?.[0];
    const newThumbnailFile = req.files?.thumbnail?.[0];

    let oldVideoPublicId;
    let oldThumbnailPublicId;

    if (newVideoFile) {
      const videoUpload = await uploadToCloudinary(
        newVideoFile.buffer,
        "video",
        "youtube/shorts",
      );

      oldVideoPublicId = short.videoPublicId;

      short.videoUrl = videoUpload.secure_url;
      short.videoPublicId = videoUpload.public_id;
    }

    if (newThumbnailFile) {
      const thumbnailUpload = await uploadToCloudinary(
        newThumbnailFile.buffer,
        "image",
        "youtube/short-thumbnails",
      );

      oldThumbnailPublicId = short.thumbnailPublicId;

      short.thumbnailUrl = thumbnailUpload.secure_url;
      short.thumbnailPublicId = thumbnailUpload.public_id;
    }

    await short.save();

    if (oldVideoPublicId) {
      await deleteFromCloudinary(oldVideoPublicId, "video");
    }

    if (oldThumbnailPublicId) {
      await deleteFromCloudinary(oldThumbnailPublicId, "image");
    }

    res.status(200).json({
      message: "Short updated successfully.",
      short,
    });
  } catch (err) {
    console.error("Update short error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid short ID or category.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to update short.",
    });
  }
};

// ─── DELETE SHORT ──────────────────────────────────────────

export const deleteShort = async (req, res) => {
  try {
    const short = await Short.findById(req.params.id);

    if (!short) {
      return res.status(404).json({
        message: "Short not found.",
      });
    }

    if (short.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to delete this short.",
      });
    }

    await deleteFromCloudinary(short.videoPublicId, "video");
    await deleteFromCloudinary(short.thumbnailPublicId, "image");

    await Short.findByIdAndDelete(short._id);

    res.status(200).json({
      message: "Short deleted successfully.",
    });
  } catch (err) {
    console.error("Delete short error:", err);

    if (err.name === "CastError") {
      return res.status(400).json({
        message: "Invalid short ID.",
      });
    }

    res.status(500).json({
      message: err.message || "Failed to delete short.",
    });
  }
};
