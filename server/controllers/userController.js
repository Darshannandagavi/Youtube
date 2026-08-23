import User, {
  getProfileFieldDefinitions,
  getProfileStatus,
} from "../models/User.js";

import { v2 as cloudinary } from "cloudinary";

const publicUser = (user) => ({
  ...user.toObject(),
  password: undefined,
  ...getProfileStatus(user),
});

export const logout = async (req, res) => {
  res.status(200).json({ message: "Signed out successfully." });
};

export const getMe = async (req, res) => {
  try {
    res.status(200).json(publicUser(req.user));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const profileFields = getProfileFieldDefinitions();
    const updates = {};

    profileFields.forEach((field) => {
      if (Object.prototype.hasOwnProperty.call(req.body, field.name)) {
        updates[field.name] = req.body[field.name];
      }
    });

    if (Object.keys(updates).length === 0 && profileFields.length > 0) {
      return res
        .status(400)
        .json({ message: "No profile fields were provided." });
    }

    const candidate = new Map(
      profileFields.map((field) => [
        field.name,
        Object.prototype.hasOwnProperty.call(updates, field.name)
          ? updates[field.name]
          : req.user.get(field.name),
      ]),
    );

    const missing = profileFields
      .filter((field) => {
        const value = candidate.get(field.name);
        return (
          value === undefined ||
          value === null ||
          (typeof value === "string" && value.trim() === "")
        );
      })
      .map((field) => field.label);

    if (missing.length) {
      return res.status(400).json({
        message: `Please complete: ${missing.join(", ")}`,
      });
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      { $set: updates },
      { new: true, runValidators: true },
    );

    res.status(200).json({
      message: "Profile updated successfully.",
      user: publicUser(updatedUser),
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const uploadProfilePic = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded." });
    }

    if (req.user.profilePicPublicId) {
      await cloudinary.uploader.destroy(req.user.profilePicPublicId);
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      {
        profilePic: req.file.path,
        profilePicPublicId: req.file.filename,
      },
      { new: true },
    );

    res.status(200).json({
      message: "Profile picture updated.",
      user: publicUser(updatedUser),
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const uploadBannerImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "No banner image uploaded.",
      });
    }

    // Delete previous banner from Cloudinary
    if (req.user.bannerImagePublicId) {
      await cloudinary.uploader.destroy(req.user.bannerImagePublicId);
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      {
        bannerImage: req.file.path,
        bannerImagePublicId: req.file.filename,
      },
      {
        new: true,
      },
    );

    res.status(200).json({
      message: "Channel banner updated.",
      user: publicUser(updatedUser),
    });
  } catch (err) {
    console.error("Banner upload error:", err);

    res.status(500).json({
      message: err.message || "Failed to upload channel banner.",
    });
  }
};